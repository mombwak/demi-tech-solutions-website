/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveServerPort(): number {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--port' && args[i + 1]) {
      const parsed = Number(args[i + 1]);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    } else if (arg.startsWith('--port=')) {
      const parsed = Number(arg.split('=')[1]);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
  }
  if (process.env.NODE_ENV !== 'production') {
    return 3000;
  }
  return Number(process.env.PORT) || 3000;
}

const app = express();
const PORT = resolveServerPort();

const defaultJsonParser = express.json({ limit: '1mb' });
const supportTicketJsonParser = express.json({ limit: '4mb' });
app.use((req, res, next) => {
  if (req.path === '/api/support/tickets') {
    supportTicketJsonParser(req, res, next);
    return;
  }
  defaultJsonParser(req, res, next);
});

// Global security headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('X-XSS-Protection', '0');
  res.setHeader(
    'Content-Security-Policy-Report-Only',
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; connect-src 'self' https://wa.me https://api.safaricom.co.ke https://sandbox.safaricom.co.ke; frame-ancestors 'self';"
  );
  next();
});

// Lightweight in-memory IP rate limiter for public mutation, auth, and payment endpoints
interface RateLimitBucket {
  count: number;
  resetAt: number;
}
const rateLimitStore = new Map<string, RateLimitBucket>();

setInterval(() => {
  const now = Date.now();
  for (const [key, bucket] of rateLimitStore.entries()) {
    if (bucket.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }
}, 10 * 60 * 1000).unref?.();

function createRateLimiter(bucketName: string, maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: () => void): void => {
    const forwarded = req.headers['x-forwarded-for'];
    const rawIp =
      typeof forwarded === 'string' && forwarded.trim()
        ? forwarded.split(',')[0].trim()
        : req.ip || req.socket?.remoteAddress || 'unknown';
    const key = `${bucketName}:${rawIp}`;
    const now = Date.now();
    const existing = rateLimitStore.get(key);

    if (!existing || existing.resetAt <= now) {
      rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    if (existing.count >= maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        success: false,
        error: 'Too many requests. Please wait a moment before trying again.',
      });
      return;
    }

    existing.count += 1;
    next();
  };
}

app.use('/api/admin/login', createRateLimiter('admin_login', 15, 15 * 60 * 1000));
app.use('/api/admin/bootstrap-setup', createRateLimiter('admin_bootstrap', 10, 15 * 60 * 1000));
app.use('/api/mpesa/stkpush', createRateLimiter('mpesa_stkpush', 10, 10 * 60 * 1000));
app.use('/api/enquiry', createRateLimiter('enquiry', 20, 10 * 60 * 1000));
app.use('/api/consultations', createRateLimiter('consultations', 20, 10 * 60 * 1000));
app.use('/api/guide-orders', createRateLimiter('guide_orders', 20, 10 * 60 * 1000));
app.use('/api/support/tickets', createRateLimiter('support_tickets', 15, 10 * 60 * 1000));
app.use('/api/support/lookup', createRateLimiter('support_lookup', 30, 10 * 60 * 1000));
app.use('/api/support/feedback', createRateLimiter('support_feedback', 15, 10 * 60 * 1000));
app.use('/api/contractors', createRateLimiter('contractors', 15, 10 * 60 * 1000));
app.use('/api/partnerships', createRateLimiter('partnerships', 15, 10 * 60 * 1000));
app.use('/api/quotations', createRateLimiter('quotations', 20, 10 * 60 * 1000));

const IS_PROD = process.env.NODE_ENV === 'production';
const ALLOW_SIM = !IS_PROD || process.env.ALLOW_SIMULATION === 'true';

// In-memory transaction registry for STK Push requests
interface MpesaTransaction {
  checkoutRequestId: string;
  merchantRequestId: string;
  phoneNumber: string;
  amount: number;
  status: 'PENDING' | 'SUCCESS' | 'CANCELLED' | 'FAILED';
  resultCode?: number;
  resultDesc?: string;
  mpesaReceiptNumber?: string;
  transactionDate?: string;
  isSimulated?: boolean;
  createdAt: number;
  updatedAt: number;
}

const transactionStore = new Map<string, MpesaTransaction>();

// Clean up transactions older than 24 hours
setInterval(() => {
  const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
  for (const [key, tx] of transactionStore.entries()) {
    if (tx.createdAt < oneDayAgo) {
      transactionStore.delete(key);
    }
  }
}, 60 * 60 * 1000);

// Default Safaricom Daraja Sandbox test shortcode parameters
const DARAJA_SANDBOX_DEFAULTS = {
  shortcode: '174379',
  passkey: 'bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919',
  partyB: '174379',
  transactionType: 'CustomerPayBillOnline',
};

interface RuntimeDarajaConfig {
  environment: 'sandbox' | 'production';
  consumerKey: string;
  consumerSecret: string;
  shortcode: string;
  passkey: string;
  partyB: string;
  transactionType: string;
  simulatorMode: boolean;
}

const runtimeDarajaConfig: RuntimeDarajaConfig = {
  environment: ((process.env.MPESA_ENVIRONMENT || (IS_PROD ? 'production' : 'sandbox')).trim().toLowerCase() === 'production'
    ? 'production'
    : 'sandbox') as 'sandbox' | 'production',
  consumerKey: process.env.MPESA_CONSUMER_KEY?.trim() || '',
  consumerSecret: process.env.MPESA_CONSUMER_SECRET?.trim() || '',
  shortcode: process.env.MPESA_SHORTCODE?.trim() || DARAJA_SANDBOX_DEFAULTS.shortcode,
  passkey: process.env.MPESA_PASSKEY?.trim() || DARAJA_SANDBOX_DEFAULTS.passkey,
  partyB: process.env.MPESA_PARTY_B?.trim() || '5829259',
  transactionType: process.env.MPESA_TRANSACTION_TYPE?.trim() || 'CustomerBuyGoodsOnline',
  simulatorMode: ALLOW_SIM && !Boolean(process.env.MPESA_CONSUMER_KEY?.trim()),
};

// Helper: Safaricom Daraja Base URL
function getDarajaBaseUrl(environment?: 'sandbox' | 'production'): string {
  const env = environment || runtimeDarajaConfig.environment;
  return env === 'production'
    ? 'https://api.safaricom.co.ke'
    : 'https://sandbox.safaricom.co.ke';
}

// Helper: Generate Daraja OAuth Access Token with given or runtime credentials
async function getDarajaAccessToken(customKey?: string, customSecret?: string, env?: 'sandbox' | 'production'): Promise<string> {
  const consumerKey = (customKey || runtimeDarajaConfig.consumerKey || process.env.MPESA_CONSUMER_KEY || '').trim();
  const consumerSecret = (customSecret || runtimeDarajaConfig.consumerSecret || process.env.MPESA_CONSUMER_SECRET || '').trim();

  if (!consumerKey || !consumerSecret) {
    throw new Error('MISSING_CREDENTIALS: Consumer Key or Consumer Secret is not configured.');
  }

  const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');
  const baseUrl = getDarajaBaseUrl(env);

  const response = await fetch(`${baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
    method: 'GET',
    headers: {
      Authorization: `Basic ${auth}`,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Daraja OAuth authentication failed (${response.status}): ${errorText}`);
  }

  const data = (await response.json()) as { access_token: string; expires_in: string };
  return data.access_token;
}

// Helper: Format Kenyan Phone Number to 254XXXXXXXXX
function normalizeKenyanPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('254') && cleaned.length === 12) {
    return cleaned;
  }
  if (cleaned.startsWith('0') && cleaned.length === 10) {
    return `254${cleaned.slice(1)}`;
  }
  if (cleaned.length === 9) {
    return `254${cleaned}`;
  }
  return cleaned;
}

// Helper: Format Timestamp YYYYMMDDHHmmss in East Africa Time (EAT, UTC+3)
function getMpesaTimestamp(): string {
  const date = new Date();
  const utc = date.getTime() + date.getTimezoneOffset() * 60000;
  const eatTime = new Date(utc + 3 * 3600000);

  const YYYY = eatTime.getFullYear();
  const MM = String(eatTime.getMonth() + 1).padStart(2, '0');
  const DD = String(eatTime.getDate()).padStart(2, '0');
  const hh = String(eatTime.getHours()).padStart(2, '0');
  const mm = String(eatTime.getMinutes()).padStart(2, '0');
  const ss = String(eatTime.getSeconds()).padStart(2, '0');

  return `${YYYY}${MM}${DD}${hh}${mm}${ss}`;
}

// Helper: Generate Authentic-looking M-Pesa Receipt Code (e.g., SK98M4X2LQ)
function generateMpesaReceiptCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'SK';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// -----------------------------------------------------------------------------
// Runtime Data Persistence Helpers (Atomic Writes in ./data/)
// -----------------------------------------------------------------------------

const DATA_DIR = path.resolve(__dirname, 'data');
const ADMIN_STATE_FILE = path.join(DATA_DIR, 'admin_state.json');
const OPS_STORE_FILE = path.join(DATA_DIR, 'ops_store.json');

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(filePath: string, data: unknown): void {
  ensureDataDir();
  const tmpFile = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), { encoding: 'utf-8', mode: 0o600 });
  fs.renameSync(tmpFile, filePath);
}

// -----------------------------------------------------------------------------
// Administrator Authentication, First-Run Setup, Brute-Force Lockout & Sessions
// -----------------------------------------------------------------------------

interface AdminSession {
  token: string;
  username: string;
  expiresAt: number;
  ip: string;
  createdAt: number;
}

interface AdminCredentialState {
  username: string;
  passwordHash: string; // format: scrypt:<salt_hex>:<derived_hex>
  claimedAt: string;
}

const adminSessions = new Map<string, AdminSession>();
const adminLoginAttempts = new Map<string, { count: number; lockedUntil: number }>();

const ENV_ADMIN_USER = (process.env.ADMIN_USERNAME || 'admin_demitech').trim();
const ENV_ADMIN_PASSWORD_HASH = (process.env.ADMIN_PASSWORD_HASH || '').trim();

function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

function timingSafeHexEqual(a: string, b: string): boolean {
  if (a.length !== b.length || a.length === 0) return false;
  const bufA = Buffer.from(a, 'utf-8');
  const bufB = Buffer.from(b, 'utf-8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function verifyPasswordAgainstHash(password: string, storedHash: string): boolean {
  if (!password || !storedHash) return false;
  if (storedHash.startsWith('scrypt:')) {
    const parts = storedHash.split(':');
    if (parts.length !== 3) return false;
    const [, salt, expectedHex] = parts;
    if (!salt || !expectedHex) return false;
    const derivedHex = crypto.scryptSync(password, salt, expectedHex.length / 2).toString('hex');
    return timingSafeHexEqual(derivedHex, expectedHex);
  }
  // Support legacy SHA-256 hex env var if explicitly supplied by operator
  const shaHex = crypto.createHash('sha256').update(password).digest('hex');
  return timingSafeHexEqual(shaHex, storedHash.toLowerCase());
}

function getActiveAdminCredentials(): {
  configured: boolean;
  envManaged: boolean;
  username: string;
  passwordHash: string;
} {
  if (ENV_ADMIN_PASSWORD_HASH) {
    return {
      configured: true,
      envManaged: true,
      username: ENV_ADMIN_USER,
      passwordHash: ENV_ADMIN_PASSWORD_HASH,
    };
  }
  const saved = readJsonFile<AdminCredentialState | null>(ADMIN_STATE_FILE, null);
  if (saved && saved.username && saved.passwordHash) {
    return {
      configured: true,
      envManaged: false,
      username: saved.username,
      passwordHash: saved.passwordHash,
    };
  }
  return {
    configured: false,
    envManaged: false,
    username: ENV_ADMIN_USER,
    passwordHash: '',
  };
}

// Clean up expired sessions periodically
setInterval(() => {
  const now = Date.now();
  for (const [token, session] of adminSessions.entries()) {
    if (session.expiresAt < now) {
      adminSessions.delete(token);
    }
  }
}, 15 * 60 * 1000);

// Authentication Middleware for Protected Endpoints
function requireAdminAuth(req: Request, res: Response, next: () => void) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();

  if (!token) {
    res.status(401).json({ success: false, error: 'Unauthorized: Admin authentication token required' });
    return;
  }

  const session = adminSessions.get(token);
  if (!session || session.expiresAt < Date.now()) {
    if (session) adminSessions.delete(token);
    res.status(401).json({ success: false, error: 'Session expired or invalid. Please re-authenticate.' });
    return;
  }

  // Slide expiration (extend by 30 mins upon activity, up to 4 hours max)
  session.expiresAt = Math.min(session.expiresAt + 30 * 60 * 1000, Date.now() + 4 * 60 * 60 * 1000);
  next();
}

// Check whether admin credentials are configured or awaiting first-run claim
app.get('/api/admin/auth-status', (_req: Request, res: Response): void => {
  const creds = getActiveAdminCredentials();
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    configured: creds.configured,
    setupRequired: !creds.configured,
    envManaged: creds.envManaged,
    usernameHint: creds.envManaged ? creds.username : undefined,
  });
});

// One-time first-run administrator claim endpoint (locked once claimed or if env var is set)
app.post('/api/admin/bootstrap-setup', (req: Request, res: Response): void => {
  const creds = getActiveAdminCredentials();
  if (creds.configured) {
    res.status(403).json({
      success: false,
      error: creds.envManaged
        ? 'Administrator account is managed by server environment variables.'
        : 'First-run administrator setup has already been completed.',
    });
    return;
  }

  const { username, password } = req.body || {};
  const cleanUser = String(username || '').trim();
  const cleanPass = String(password || '');

  if (cleanUser.length < 3 || cleanUser.length > 64 || !/^[A-Za-z0-9._@-]+$/.test(cleanUser)) {
    res.status(400).json({
      success: false,
      error: 'Username must be 3–64 characters using letters, numbers, dots, underscores, @, or hyphens.',
    });
    return;
  }

  if (cleanPass.length < 10 || cleanPass.length > 128) {
    res.status(400).json({
      success: false,
      error: 'Administrator password must be at least 10 characters long.',
    });
    return;
  }

  const state: AdminCredentialState = {
    username: cleanUser,
    passwordHash: hashPasswordScrypt(cleanPass),
    claimedAt: new Date().toISOString(),
  };

  writeJsonAtomic(ADMIN_STATE_FILE, state);

  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = now + 2 * 60 * 60 * 1000;

  adminSessions.set(token, {
    token,
    username: cleanUser,
    expiresAt,
    ip,
    createdAt: now,
  });

  console.log(`[Admin Security] First-run administrator '${cleanUser}' claimed from ${ip}`);

  res.status(201).json({
    success: true,
    message: 'Administrator account created and locked.',
    token,
    username: cleanUser,
    role: 'SUPER_ADMIN',
    expiresAt,
  });
});

// Admin Login Endpoint with Rate Limiting (5 failed attempts = 15m lockout)
app.post('/api/admin/login', (req: Request, res: Response): void => {
  res.setHeader('Cache-Control', 'no-store');
  const creds = getActiveAdminCredentials();
  if (!creds.configured) {
    res.status(503).json({
      success: false,
      setupRequired: true,
      error: 'Admin account is not yet configured. Complete first-run setup or set ADMIN_PASSWORD_HASH.',
    });
    return;
  }

  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();

  const attemptData = adminLoginAttempts.get(ip);
  if (attemptData && attemptData.lockedUntil > now) {
    const minutesLeft = Math.ceil((attemptData.lockedUntil - now) / 60000);
    res.status(429).json({
      success: false,
      error: `Too many failed login attempts. Terminal locked for security. Please retry in ${minutesLeft} minutes.`,
    });
    return;
  }

  const { username, password } = req.body || {};

  if (!username || !password) {
    res.status(400).json({ success: false, error: 'Username and password are required' });
    return;
  }

  const validUser = timingSafeHexEqual(String(username).trim(), creds.username);
  const validPass = verifyPasswordAgainstHash(String(password), creds.passwordHash);

  if (!validUser || !validPass) {
    const currentCount = (attemptData?.count || 0) + 1;
    let lockedUntil = 0;
    if (currentCount >= 5) {
      lockedUntil = now + 15 * 60 * 1000;
      console.warn(`[Security Alert] IP ${ip} locked out after 5 consecutive failed admin login attempts.`);
    }
    adminLoginAttempts.set(ip, { count: currentCount, lockedUntil });

    res.status(401).json({
      success: false,
      error: 'Invalid administrator credentials. Access denied.',
      remainingAttempts: Math.max(0, 5 - currentCount),
    });
    return;
  }

  adminLoginAttempts.delete(ip);

  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = now + 2 * 60 * 60 * 1000;

  adminSessions.set(token, {
    token,
    username: creds.username,
    expiresAt,
    ip,
    createdAt: now,
  });

  console.log(`[Admin Security] Administrator '${creds.username}' authenticated successfully from ${ip}`);

  res.json({
    success: true,
    message: 'Authentication successful',
    token,
    username: creds.username,
    role: 'SUPER_ADMIN',
    expiresAt,
  });
});

// Admin Session Verification Endpoint
app.get('/api/admin/verify-session', (req: Request, res: Response): void => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();

  if (!token) {
    res.json({ authenticated: false });
    return;
  }

  const session = adminSessions.get(token);
  if (!session || session.expiresAt < Date.now()) {
    if (session) adminSessions.delete(token);
    res.json({ authenticated: false });
    return;
  }

  res.json({
    authenticated: true,
    username: session.username,
    expiresAt: session.expiresAt,
  });
});

// Admin Logout Endpoint
app.post('/api/admin/logout', (req: Request, res: Response): void => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();

  if (token) {
    adminSessions.delete(token);
  }

  res.json({ success: true, message: 'Logged out successfully' });
});

// -----------------------------------------------------------------------------
// API Endpoints for M-Pesa STK Push
// -----------------------------------------------------------------------------

// 1. Check Configuration Status
app.get('/api/mpesa/config-status', (_req: Request, res: Response) => {
  const hasEnvKey = Boolean(process.env.MPESA_CONSUMER_KEY?.trim() && process.env.MPESA_CONSUMER_SECRET?.trim());
  const hasRuntimeKey = Boolean(runtimeDarajaConfig.consumerKey?.trim() && runtimeDarajaConfig.consumerSecret?.trim());
  const hasKey = hasEnvKey || hasRuntimeKey;
  const simActive = ALLOW_SIM && !hasKey && runtimeDarajaConfig.simulatorMode;

  res.json({
    configured: hasKey || simActive,
    hasRealCredentials: hasKey,
    environment: runtimeDarajaConfig.environment,
    simulatorMode: simActive,
    shortcode: runtimeDarajaConfig.shortcode,
    tillNumber: runtimeDarajaConfig.partyB || '5829259',
    modeDescription: hasKey
      ? `Safaricom Daraja Gateway Active (${runtimeDarajaConfig.environment})`
      : simActive
      ? 'Daraja Sandbox Test Mode Active'
      : 'Manual M-Pesa Buy Goods Till (5829259) Active',
  });
});

// 2. Protected Admin-Only Runtime Daraja Config Update
app.post('/api/mpesa/temporary-credentials', requireAdminAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      consumerKey,
      consumerSecret,
      shortcode,
      passkey,
      environment,
      simulatorMode,
    } = req.body || {};

    if (typeof simulatorMode === 'boolean' && ALLOW_SIM) {
      runtimeDarajaConfig.simulatorMode = simulatorMode;
    }

    if (environment === 'sandbox' || environment === 'production') {
      runtimeDarajaConfig.environment = environment;
    }

    if (shortcode) {
      runtimeDarajaConfig.shortcode = String(shortcode).trim();
    }
    if (passkey) {
      runtimeDarajaConfig.passkey = String(passkey).trim();
    }

    if (consumerKey && consumerSecret) {
      const trimmedKey = String(consumerKey).trim();
      const trimmedSecret = String(consumerSecret).trim();

      try {
        await getDarajaAccessToken(trimmedKey, trimmedSecret, runtimeDarajaConfig.environment);
        runtimeDarajaConfig.consumerKey = trimmedKey;
        runtimeDarajaConfig.consumerSecret = trimmedSecret;
        runtimeDarajaConfig.simulatorMode = false;

        res.json({
          success: true,
          message: `Successfully connected to Safaricom Daraja (${runtimeDarajaConfig.environment}).`,
          environment: runtimeDarajaConfig.environment,
          shortcode: runtimeDarajaConfig.shortcode,
          simulatorMode: false,
        });
        return;
      } catch (authErr: unknown) {
        const errMessage = authErr instanceof Error ? authErr.message : 'Invalid Daraja credentials';
        res.status(400).json({
          success: false,
          error: `Daraja credential validation failed: ${errMessage}`,
        });
        return;
      }
    }

    res.json({
      success: true,
      message: 'Daraja configuration updated.',
      config: {
        environment: runtimeDarajaConfig.environment,
        shortcode: runtimeDarajaConfig.shortcode,
        simulatorMode: ALLOW_SIM && runtimeDarajaConfig.simulatorMode,
      },
    });
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : 'Internal server error';
    res.status(500).json({
      success: false,
      error: 'Failed to update Daraja settings.',
      details: errMessage,
    });
  }
});

// 3. Simulate Prompt Action (for on-screen phone testing)
app.post('/api/mpesa/simulate-action', (req: Request, res: Response): void => {
  // Enterprise Security: Block simulation if running in production without explicit allow flag
  if (process.env.NODE_ENV === 'production' && process.env.ALLOW_SIMULATION !== 'true') {
    res.status(403).json({
      success: false,
      error: 'Simulation endpoint is disabled in production environment. Authentic Safaricom Daraja callback required.'
    });
    return;
  }

  const { checkoutRequestId, action } = req.body;

  if (!checkoutRequestId) {
    res.status(400).json({ success: false, error: 'checkoutRequestId is required' });
    return;
  }

  const tx = transactionStore.get(checkoutRequestId);
  if (!tx) {
    res.status(404).json({ success: false, error: 'Transaction not found or expired' });
    return;
  }

  if (action === 'CANCEL') {
    tx.status = 'CANCELLED';
    tx.resultCode = 1032;
    tx.resultDesc = 'Request cancelled by user.';
    tx.updatedAt = Date.now();
    transactionStore.set(checkoutRequestId, tx);
    res.json({ success: true, message: 'Transaction cancelled' });
    return;
  }

  // Otherwise CONFIRM
  tx.status = 'SUCCESS';
  tx.resultCode = 0;
  tx.resultDesc = 'The service request is processed successfully.';
  tx.mpesaReceiptNumber = tx.mpesaReceiptNumber || generateMpesaReceiptCode();
  tx.transactionDate = getMpesaTimestamp();
  tx.updatedAt = Date.now();
  transactionStore.set(checkoutRequestId, tx);

  res.json({
    success: true,
    message: 'Simulated payment approved successfully',
    receipt: tx.mpesaReceiptNumber,
  });
});

// 4. Initiate STK Push
app.post('/api/mpesa/stkpush', async (req: Request, res: Response): Promise<void> => {
  try {
    const { phoneNumber, amount, accountReference, transactionDesc } = req.body || {};

    if (!phoneNumber || !amount) {
      res.status(400).json({
        success: false,
        error: 'Phone number and amount are required.',
      });
      return;
    }

    const normalizedPhone = normalizeKenyanPhone(String(phoneNumber));
    if (!/^254[71]\d{8}$/.test(normalizedPhone)) {
      res.status(400).json({
        success: false,
        error: 'Please enter a valid Safaricom M-Pesa mobile number (e.g., 0712345678 or 254712345678).',
      });
      return;
    }

    const parsedAmount = Math.round(Number(amount));
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      res.status(400).json({
        success: false,
        error: 'Invalid consultation payment amount.',
      });
      return;
    }

    const activeConsumerKey = (runtimeDarajaConfig.consumerKey || process.env.MPESA_CONSUMER_KEY || '').trim();
    const activeConsumerSecret = (runtimeDarajaConfig.consumerSecret || process.env.MPESA_CONSUMER_SECRET || '').trim();
    const activeShortcode = (runtimeDarajaConfig.shortcode || process.env.MPESA_SHORTCODE || DARAJA_SANDBOX_DEFAULTS.shortcode).trim();
    const activePasskey = (runtimeDarajaConfig.passkey || process.env.MPESA_PASSKEY || DARAJA_SANDBOX_DEFAULTS.passkey).trim();
    const hasRealKeys = Boolean(activeConsumerKey && activeConsumerSecret);

    // -------------------------------------------------------------------------
    // BRANCH A: UNCONFIGURED PRODUCTION -> EXPLICIT 503 MANUAL TILL GUIDANCE
    // -------------------------------------------------------------------------
    if (!hasRealKeys && !ALLOW_SIM) {
      res.status(503).json({
        success: false,
        configured: false,
        error: 'Safaricom Daraja STK Push credentials are not configured on this server. Please complete payment via M-Pesa Buy Goods Till Number 5829259.',
        tillNumber: runtimeDarajaConfig.partyB || '5829259',
      });
      return;
    }

    // -------------------------------------------------------------------------
    // BRANCH B: NON-PRODUCTION SANDBOX TEST MODE (DEV / EXPLICIT ALLOW_SIMULATION)
    // -------------------------------------------------------------------------
    if (!hasRealKeys && ALLOW_SIM) {
      const checkoutRequestId = `ws_CO_SIM_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
      const merchantRequestId = `MR_SIM_${Date.now()}`;

      const simulatedTx: MpesaTransaction = {
        checkoutRequestId,
        merchantRequestId,
        phoneNumber: normalizedPhone,
        amount: parsedAmount,
        status: 'PENDING',
        isSimulated: true,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      transactionStore.set(checkoutRequestId, simulatedTx);

      res.json({
        success: true,
        checkoutRequestId,
        merchantRequestId,
        isSimulated: true,
        customerMessage: `Sandbox test prompt active for KES ${parsedAmount.toLocaleString()} to ${normalizedPhone}.`,
        tillNumber: '5829259',
      });
      return;
    }

    // -------------------------------------------------------------------------
    // BRANCH B: REAL DARAJA GATEWAY (SANDBOX OR PRODUCTION)
    // -------------------------------------------------------------------------
    let accessToken: string;
    try {
      accessToken = await getDarajaAccessToken(activeConsumerKey, activeConsumerSecret, runtimeDarajaConfig.environment);
    } catch (authError: any) {
      console.error('[Daraja Auth Error]:', authError.message);
      res.status(502).json({
        success: false,
        error: 'Could not connect to Safaricom Daraja gateway. Credentials invalid.',
        details: authError.message,
        canUseSimulator: true,
        tillNumber: '5829259',
      });
      return;
    }

    const timestamp = getMpesaTimestamp();
    const password = Buffer.from(`${activeShortcode}${activePasskey}${timestamp}`).toString('base64');

    // Callback URL setup
    const appUrl = (process.env.APP_URL || `http://localhost:${PORT}`).replace(/\/$/, '');
    const callbackUrl = `${appUrl}/api/mpesa/callback`;

    const partyB = process.env.MPESA_PARTY_B?.trim() || activeShortcode;
    const transactionType = process.env.MPESA_TRANSACTION_TYPE?.trim() || (runtimeDarajaConfig.environment === 'production' ? 'CustomerBuyGoodsOnline' : 'CustomerPayBillOnline');

    const payload = {
      BusinessShortCode: activeShortcode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: transactionType,
      Amount: parsedAmount,
      PartyA: normalizedPhone,
      PartyB: partyB,
      PhoneNumber: normalizedPhone,
      CallBackURL: callbackUrl,
      AccountReference: (accountReference || 'DEMI-TECH').slice(0, 12),
      TransactionDesc: (transactionDesc || 'Consultation').slice(0, 13),
    };

    const baseUrl = getDarajaBaseUrl();
    const stkResponse = await fetch(`${baseUrl}/mpesa/stkpush/v1/processrequest`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const stkData = (await stkResponse.json()) as any;

    if (stkResponse.ok && stkData.ResponseCode === '0') {
      const checkoutRequestId = stkData.CheckoutRequestID;
      const merchantRequestId = stkData.MerchantRequestID;

      // Register transaction in pending state
      transactionStore.set(checkoutRequestId, {
        checkoutRequestId,
        merchantRequestId,
        phoneNumber: normalizedPhone,
        amount: parsedAmount,
        status: 'PENDING',
        isSimulated: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });

      res.json({
        success: true,
        checkoutRequestId,
        merchantRequestId,
        isSimulated: false,
        customerMessage: stkData.CustomerMessage || 'STK Push prompt sent to your phone. Please enter your M-Pesa PIN.',
      });
    } else {
      console.error('[Daraja STK Push Error]:', stkData);
      res.status(400).json({
        success: false,
        error: stkData.errorMessage || stkData.ResponseDescription || 'Failed to initiate M-Pesa STK Push.',
        details: stkData,
        canUseSimulator: true,
        tillNumber: '5829259',
      });
    }
  } catch (error: any) {
    console.error('[STK Push Exception]:', error);
    res.status(500).json({
      success: false,
      error: 'An internal server error occurred while processing the M-Pesa request.',
      details: error.message,
    });
  }
});

// 3. Callback Webhook from Safaricom
app.post('/api/mpesa/callback', (req: Request, res: Response): void => {
  try {
    const callbackData = req.body?.Body?.stkCallback;
    if (!callbackData) {
      res.json({ ResultCode: 0, ResultDesc: 'No callback payload' });
      return;
    }

    const checkoutRequestId = callbackData.CheckoutRequestID;
    const resultCode = Number(callbackData.ResultCode);
    const resultDesc = callbackData.ResultDesc;

    console.log(`[M-Pesa Callback] RequestID: ${checkoutRequestId}, ResultCode: ${resultCode}, Desc: ${resultDesc}`);

    const existingTx = transactionStore.get(checkoutRequestId);

    let mpesaReceiptNumber: string | undefined;
    let transactionDate: string | undefined;

    if (resultCode === 0 && callbackData.CallbackMetadata?.Item) {
      for (const item of callbackData.CallbackMetadata.Item) {
        if (item.Name === 'MpesaReceiptNumber') {
          mpesaReceiptNumber = String(item.Value);
        }
        if (item.Name === 'TransactionDate') {
          transactionDate = String(item.Value);
        }
      }
    }

    let status: MpesaTransaction['status'] = 'FAILED';
    if (resultCode === 0) {
      status = 'SUCCESS';
    } else if (resultCode === 1032) {
      status = 'CANCELLED';
    }

    const updatedTx: MpesaTransaction = {
      checkoutRequestId,
      merchantRequestId: callbackData.MerchantRequestID || existingTx?.merchantRequestId || '',
      phoneNumber: existingTx?.phoneNumber || '',
      amount: existingTx?.amount || 0,
      status,
      resultCode,
      resultDesc,
      mpesaReceiptNumber,
      transactionDate,
      createdAt: existingTx?.createdAt || Date.now(),
      updatedAt: Date.now(),
    };

    transactionStore.set(checkoutRequestId, updatedTx);

    // Acknowledge Safaricom callback
    res.json({ ResultCode: 0, ResultDesc: 'Callback accepted successfully' });
  } catch (err: any) {
    console.error('[Callback Processing Error]:', err);
    res.json({ ResultCode: 0, ResultDesc: 'Error acknowledged' });
  }
});

// 4. Check Transaction Status / Result (with Daraja Query fallback)
app.get('/api/mpesa/status/:checkoutRequestId', async (req: Request, res: Response): Promise<void> => {
  const { checkoutRequestId } = req.params;
  const tx = transactionStore.get(checkoutRequestId);

  if (!tx) {
    res.status(404).json({
      success: false,
      error: 'Transaction reference not found or expired.',
    });
    return;
  }

  // If already in a terminal state (SUCCESS, CANCELLED, FAILED), return immediately
  if (tx.status !== 'PENDING') {
    res.json({
      success: true,
      status: tx.status,
      resultCode: tx.resultCode,
      resultDesc: tx.resultDesc,
      mpesaReceiptNumber: tx.mpesaReceiptNumber,
      amount: tx.amount,
      phoneNumber: tx.phoneNumber,
    });
    return;
  }

  // If still PENDING and older than 8 seconds, attempt direct Daraja query if credentials exist
  const passkey = process.env.MPESA_PASSKEY?.trim();
  const shortcode = process.env.MPESA_SHORTCODE?.trim();

  if (Date.now() - tx.createdAt > 8000 && passkey && shortcode) {
    try {
      const accessToken = await getDarajaAccessToken();
      const timestamp = getMpesaTimestamp();
      const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');
      const baseUrl = getDarajaBaseUrl();

      const queryRes = await fetch(`${baseUrl}/mpesa/stkpushquery/v1/query`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          BusinessShortCode: shortcode,
          Password: password,
          Timestamp: timestamp,
          CheckoutRequestID: checkoutRequestId,
        }),
      });

      if (queryRes.ok) {
        const queryData = (await queryRes.json()) as any;
        const resultCode = Number(queryData.ResultCode);

        if (resultCode === 0) {
          tx.status = 'SUCCESS';
          tx.resultCode = 0;
          tx.resultDesc = queryData.ResultDesc;
          tx.updatedAt = Date.now();
        } else if (resultCode === 1032) {
          tx.status = 'CANCELLED';
          tx.resultCode = 1032;
          tx.resultDesc = queryData.ResultDesc || 'Request cancelled by user.';
          tx.updatedAt = Date.now();
        } else if (queryData.ResultCode !== undefined && queryData.ResultCode !== '0') {
          tx.status = 'FAILED';
          tx.resultCode = resultCode;
          tx.resultDesc = queryData.ResultDesc || 'Transaction failed.';
          tx.updatedAt = Date.now();
        }
        transactionStore.set(checkoutRequestId, tx);
      }
    } catch (queryErr) {
      // Ignore query errors and return current state
    }
  }

  // Check timeout (e.g. after 90 seconds without response)
  if (Date.now() - tx.createdAt > 90000 && tx.status === 'PENDING') {
    tx.status = 'FAILED';
    tx.resultDesc = 'Payment request timed out. No response received from phone.';
    transactionStore.set(checkoutRequestId, tx);
  }

  res.json({
    success: true,
    status: tx.status,
    resultCode: tx.resultCode,
    resultDesc: tx.resultDesc,
    mpesaReceiptNumber: tx.mpesaReceiptNumber,
    amount: tx.amount,
    phoneNumber: tx.phoneNumber,
  });
});

// -----------------------------------------------------------------------------
// Operations Store (Leads, Consultations, Guide Orders, CMS & SEO Settings)
// -----------------------------------------------------------------------------
interface ServerCustomerEnquiry {
  id: string;
  createdAt: string;
  submittedAt?: string;
  name: string;
  company?: string;
  phone: string;
  email?: string;
  county: string;
  projectLocation?: string;
  projectType?: string;
  servicesRequired?: string[];
  enquiryTypes?: string[];
  procurementMeta?: {
    category: string;
    quantity?: string;
    intendedApplication?: string;
    unsureGuidance?: boolean;
    attachmentNote?: string;
  };
  estimatedBudget?: string;
  projectTimeline?: string;
  sourcePage?: string;
  message: string;
  status: 'NEW' | 'CONTACTED' | 'CONVERTED' | 'ARCHIVED';
  track?: 'Rescue Existing' | 'New Deploy';
  region?: 'Kenya On-Site' | 'Global Remote';
  paymentStatus?: 'Unpaid' | 'Paid Consultation' | 'Redeemed';
  stage?: 'New' | 'Discovery Paid' | 'Quoted' | 'In Progress' | 'Completed';
  mpesaRef?: string;
  internalNotes?: string;
  followUpSummary?: string;
  updatedAt?: string;
}

interface ServerConsultationBooking {
  id: string;
  createdAt: string;
  fullName: string;
  organization: string;
  phoneNumber: string;
  email: string;
  location: string;
  solutionType: string;
  projectDescription: string;
  consultationMethod: string;
  consultationFee: number;
  mpesaCode?: string;
  status: 'Pending Review' | 'Confirmed' | 'Completed';
  track?: 'Rescue Existing' | 'New Deploy';
  region?: 'Kenya On-Site' | 'Global Remote';
  paymentStatus?: 'Unpaid' | 'Paid Consultation' | 'Redeemed';
  stage?: 'New' | 'Discovery Paid' | 'Quoted' | 'In Progress' | 'Completed';
  internalNotes?: string;
  followUpSummary?: string;
  updatedAt?: string;
}

interface ServerFieldGuideOrder {
  id: string;
  guideId: string;
  guideTitle: string;
  guideCode: string;
  priceKes: number;
  buyerName: string;
  deliveryContact: string;
  mpesaRef: string;
  paymentStatus: 'Pending' | 'Paid' | 'Fulfilled';
  createdAt: string;
}

interface ServerSupportSessionLog {
  id: string;
  technicianId: string;
  technicianName: string;
  scope: string;
  customerApproved: boolean;
  startedAt: string;
  endedAt?: string;
  terminationNote?: string;
  workSummary: string;
}

interface ServerSupportTicket {
  id: string;
  customerName: string;
  company?: string;
  phone: string;
  email: string;
  preferredContact: 'WhatsApp' | 'Email' | 'Phone Call';
  category: string;
  deviceInfo: string;
  problemDescription: string;
  screenshotDataUrl?: string;
  screenshotName?: string;
  remoteConsent: boolean;
  unattendedAccessAllowed: false;
  urgency: 'Normal' | 'High' | 'Business Critical';
  escalateOnsite: boolean;
  status: 'New' | 'Triaged' | 'Awaiting Customer Approval' | 'In Progress' | 'Escalated to On-Site' | 'Resolved' | 'Closed';
  assignedTechnician?: string;
  diagnosis?: string;
  workPerformed?: string;
  materialsUsed?: string;
  invoiceAmountKes?: number;
  invoiceStatus?: 'Not Prepared' | 'Draft' | 'Issued' | 'Paid';
  sessionLogs?: ServerSupportSessionLog[];
  feedbackRating?: number;
  feedbackComment?: string;
  createdAt: string;
  updatedAt: string;
}

interface ServerContractorRegistration {
  id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  county: string;
  role: string;
  requestTypes: string[];
  projectScope: string;
  timeline?: string;
  status: 'New' | 'Reviewing' | 'Quoted' | 'Approved Partner';
  createdAt: string;
}

interface ServerPartnershipEnquiry {
  id: string;
  organisation: string;
  contactPerson: string;
  email: string;
  phone?: string;
  country: string;
  opportunityAreas: string[];
  partnershipType: string;
  message: string;
  status: 'New' | 'Under Review' | 'Discussion Active';
  createdAt: string;
}

interface ServerQuotationRequest {
  id: string;
  calculatorType: 'cctv' | 'solar' | 'networking' | 'pos' | 'general';
  customerName: string;
  company?: string;
  phone: string;
  email?: string;
  location: string;
  summary: string;
  indicativeEstimateKes?: number;
  configuration: Record<string, unknown>;
  status: 'Pending Human Approval' | 'Under Review' | 'Final Quote Issued' | 'Closed';
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

interface ServerOpsStore {
  enquiries: ServerCustomerEnquiry[];
  consultations: ServerConsultationBooking[];
  guideOrders: ServerFieldGuideOrder[];
  supportTickets: ServerSupportTicket[];
  contractors: ServerContractorRegistration[];
  partnerships: ServerPartnershipEnquiry[];
  quotationRequests: ServerQuotationRequest[];
  services: Record<string, unknown>[] | null;
  caseStudies: Record<string, unknown>[] | null;
  knowledgeItems: Record<string, unknown>[] | null;
  seoSettings: Record<string, unknown> | null;
}

const DEFAULT_OPS_STORE: ServerOpsStore = {
  enquiries: [],
  consultations: [],
  guideOrders: [],
  supportTickets: [],
  contractors: [],
  partnerships: [],
  quotationRequests: [],
  services: null,
  caseStudies: null,
  knowledgeItems: null,
  seoSettings: null,
};

const opsStore: ServerOpsStore = readJsonFile<ServerOpsStore>(OPS_STORE_FILE, {
  ...DEFAULT_OPS_STORE,
});
if (!Array.isArray(opsStore.enquiries)) opsStore.enquiries = [];
if (!Array.isArray(opsStore.consultations)) opsStore.consultations = [];
if (!Array.isArray(opsStore.guideOrders)) opsStore.guideOrders = [];
if (!Array.isArray(opsStore.supportTickets)) opsStore.supportTickets = [];
if (!Array.isArray(opsStore.contractors)) opsStore.contractors = [];
if (!Array.isArray(opsStore.partnerships)) opsStore.partnerships = [];
if (!Array.isArray(opsStore.quotationRequests)) opsStore.quotationRequests = [];

function normalizeContactValue(value: string): string {
  const trimmed = value.trim().toLowerCase();
  if (trimmed.includes('@')) return trimmed;
  return trimmed.replace(/[^\d+]/g, '').replace(/^\+?254/, '0');
}

function generateEnterpriseRef(prefix: string): string {
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
  const tail = Date.now().toString().slice(-5);
  return `${prefix}-${tail}${rand}`;
}

function dispatchAutomationWebhook(eventType: string, payload: Record<string, unknown>): void {
  const targets = [process.env.N8N_WEBHOOK_URL, process.env.CRM_WEBHOOK_URL]
    .map((u) => (u || '').trim())
    .filter((u) => {
      if (!u) return false;
      try {
        const parsed = new URL(u);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch {
        return false;
      }
    });

  if (targets.length === 0) return;

  const secret = (process.env.AUTOMATION_WEBHOOK_SECRET || '').trim();
  const body = JSON.stringify({ eventType, timestamp: new Date().toISOString(), payload });

  for (const url of targets) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(secret ? { 'X-DemiTech-Webhook-Secret': secret } : {}),
      },
      body,
      signal: controller.signal,
    })
      .catch((err) => {
        console.warn(`[Automation Webhook] Delivery skipped/failed for ${eventType}:`, err instanceof Error ? err.message : err);
      })
      .finally(() => clearTimeout(timer));
  }
}

function getIntegrationReadiness(): Record<string, boolean> {
  return {
    erpnext: Boolean(process.env.ERPNEXT_URL?.trim() && process.env.ERPNEXT_API_KEY?.trim() && process.env.ERPNEXT_API_SECRET?.trim()),
    n8nWebhook: Boolean(process.env.N8N_WEBHOOK_URL?.trim()),
    crmWebhook: Boolean(process.env.CRM_WEBHOOK_URL?.trim()),
    whatsappApi: Boolean(process.env.WHATSAPP_API_TOKEN?.trim() && process.env.WHATSAPP_PHONE_NUMBER_ID?.trim()),
    smtpEmail: Boolean(process.env.SMTP_HOST?.trim() && process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim()),
    mpesaDaraja: Boolean(process.env.MPESA_CONSUMER_KEY?.trim() && process.env.MPESA_CONSUMER_SECRET?.trim()),
    metabase: Boolean(process.env.METABASE_SITE_URL?.trim()),
  };
}

function persistOpsStore(): void {
  try {
    writeJsonAtomic(OPS_STORE_FILE, opsStore);
  } catch (err) {
    console.error('[Ops Store] Failed to persist data/ops_store.json:', err);
  }
}

const enquiryRateMap = new Map<string, number[]>();

const ALLOWED_TRACKS = new Set(['Rescue Existing', 'New Deploy']);
const ALLOWED_REGIONS = new Set(['Kenya On-Site', 'Global Remote']);
const ALLOWED_PAYMENT_STATUS = new Set(['Unpaid', 'Paid Consultation', 'Redeemed']);
const ALLOWED_STAGES = new Set(['New', 'Discovery Paid', 'Quoted', 'In Progress', 'Completed']);
const ALLOWED_GUIDE_PAY = new Set(['Pending', 'Paid', 'Fulfilled']);

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true, service: 'demi-tech-solutions', timestamp: new Date().toISOString() });
});

// Public non-sensitive CMS & SEO settings feed for live rendering & dynamic JSON-LD
app.get('/api/site-data', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-cache');
  const visibleCaseStudies = Array.isArray(opsStore.caseStudies)
    ? opsStore.caseStudies.filter((c) => c.visible !== false)
    : null;
  const activeServices = Array.isArray(opsStore.services)
    ? opsStore.services.filter((s) => s.active !== false)
    : null;
  const publishedKnowledge = Array.isArray(opsStore.knowledgeItems)
    ? opsStore.knowledgeItems.filter((k) => k.published !== false)
    : null;
  res.json({
    success: true,
    services: activeServices,
    caseStudies: visibleCaseStudies,
    knowledgeItems: publishedKnowledge,
    seoSettings: opsStore.seoSettings,
  });
});

app.post('/api/enquiry', (req: Request, res: Response): void => {
  try {
    const body = req.body || {};

    // Honeypot anti-spam trap (hidden field "website_url" must remain blank)
    if (body.website_url && String(body.website_url).trim().length > 0) {
      res.json({ success: true, id: 'FILTERED', filtered: true, message: 'Enquiry received.' });
      return;
    }

    // IP Rate Limiting: max 8 enquiries per 10 minutes
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const windowMs = 10 * 60 * 1000;
    const recent = (enquiryRateMap.get(ip) || []).filter((ts) => now - ts < windowMs);
    if (recent.length >= 8) {
      res.status(429).json({
        success: false,
        error: 'Too many enquiries submitted from this address. Please wait a few minutes and try again.',
      });
      return;
    }

    const {
      id,
      createdAt,
      name,
      company,
      phone,
      email,
      county,
      projectLocation,
      projectType,
      servicesRequired,
      enquiryTypes,
      procurementMeta,
      estimatedBudget,
      projectTimeline,
      sourcePage,
      message,
      track,
      region,
    } = body;

    const cleanName = String(name || '').trim();
    const cleanPhone = String(phone || '').trim();
    const cleanEmail = email ? String(email).trim() : '';
    const cleanMessage = String(message || '').trim();
    const cleanRegion: 'Kenya On-Site' | 'Global Remote' =
      region === 'Global Remote' ? 'Global Remote' : 'Kenya On-Site';
    const cleanTrack: 'Rescue Existing' | 'New Deploy' =
      track === 'Rescue Existing' ? 'Rescue Existing' : 'New Deploy';

    if (cleanName.length < 2 || cleanPhone.length < 7 || cleanMessage.length < 5) {
      res.status(400).json({
        success: false,
        error: 'Name, valid telephone number, and project description are required.',
      });
      return;
    }

    const phoneCleaned = cleanPhone.replace(/[\s\-()]/g, '');
    if (cleanRegion === 'Kenya On-Site') {
      if (!/^(?:\+?254[71]\d{8}|0[71]\d{8}|\+?[1-9]\d{7,14})$/.test(phoneCleaned)) {
        res.status(400).json({
          success: false,
          error: 'Please enter a valid phone or WhatsApp number (e.g. 0712345678 or +254712345678).',
        });
        return;
      }
    } else if (!/^\+?[1-9]\d{6,14}$/.test(phoneCleaned)) {
      res.status(400).json({
        success: false,
        error: 'Please enter a valid international phone or WhatsApp number (e.g. +447700900123).',
      });
      return;
    }

    if (cleanName.length > 120 || cleanPhone.length > 30 || cleanMessage.length > 3000) {
      res.status(400).json({
        success: false,
        error: 'One or more fields exceed the allowed character limit.',
      });
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
      return;
    }

    recent.push(now);
    enquiryRateMap.set(ip, recent);

    const sanitizedProcurementMeta =
      procurementMeta && typeof procurementMeta === 'object'
        ? {
            category: String(procurementMeta.category || 'Unspecified').trim().slice(0, 140),
            quantity: procurementMeta.quantity
              ? String(procurementMeta.quantity).trim().slice(0, 100)
              : undefined,
            intendedApplication: procurementMeta.intendedApplication
              ? String(procurementMeta.intendedApplication).trim().slice(0, 120)
              : undefined,
            unsureGuidance: Boolean(procurementMeta.unsureGuidance),
            attachmentNote: procurementMeta.attachmentNote
              ? String(procurementMeta.attachmentNote).trim().slice(0, 200)
              : undefined,
          }
        : undefined;

    const enquiryId = id ? String(id).replace(/[^A-Za-z0-9_-]/g, '') : `DTS-ENQ-${Date.now().toString().slice(-6)}`;
    const nowIso = new Date().toISOString();
    const record: ServerCustomerEnquiry = {
      id: enquiryId,
      createdAt: createdAt || nowIso,
      submittedAt: createdAt || nowIso,
      name: cleanName,
      company: company ? String(company).trim().slice(0, 120) : undefined,
      phone: cleanPhone,
      email: cleanEmail || undefined,
      county: county ? String(county).trim().slice(0, 80) : cleanRegion === 'Global Remote' ? 'Remote (Global)' : 'Kisumu',
      projectLocation: projectLocation ? String(projectLocation).trim().slice(0, 120) : undefined,
      projectType: projectType ? String(projectType).trim().slice(0, 60) : undefined,
      servicesRequired: Array.isArray(servicesRequired)
        ? servicesRequired.slice(0, 12).map((s) => String(s).trim().slice(0, 120))
        : undefined,
      enquiryTypes: Array.isArray(enquiryTypes)
        ? enquiryTypes.slice(0, 8).map((t) => String(t).trim().slice(0, 80))
        : undefined,
      procurementMeta: sanitizedProcurementMeta,
      estimatedBudget: estimatedBudget ? String(estimatedBudget).trim().slice(0, 80) : undefined,
      projectTimeline: projectTimeline ? String(projectTimeline).trim().slice(0, 80) : undefined,
      sourcePage: sourcePage ? String(sourcePage).trim().slice(0, 80) : undefined,
      message: cleanMessage,
      status: 'NEW',
      track: cleanTrack,
      region: cleanRegion,
      paymentStatus: 'Unpaid',
      stage: 'New',
      updatedAt: nowIso,
    };

    opsStore.enquiries = [record, ...opsStore.enquiries.filter((e) => e.id !== enquiryId)].slice(0, 1000);
    persistOpsStore();
    console.log(`[Customer Enquiry] Received ${enquiryId} (${cleanTrack} / ${cleanRegion}) from ${record.name}`);

    res.json({ success: true, id: enquiryId, message: 'Enquiry received successfully' });
  } catch (err: unknown) {
    const details = err instanceof Error ? err.message : 'Unknown error';
    res.status(500).json({ success: false, error: 'Failed to process enquiry', details });
  }
});

// Public consultation booking persistence endpoint
app.post('/api/consultations', (req: Request, res: Response): void => {
  try {
    const b = req.body || {};
    const fullName = String(b.fullName || '').trim().slice(0, 120);
    const phoneNumber = String(b.phoneNumber || '').trim().slice(0, 30);
    const email = String(b.email || '').trim().slice(0, 120);
    if (!fullName || !phoneNumber) {
      res.status(400).json({ success: false, error: 'Full name and phone/WhatsApp number are required.' });
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ success: false, error: 'Valid email address required.' });
      return;
    }

    const nowIso = new Date().toISOString();
    const id = b.id ? String(b.id).replace(/[^A-Za-z0-9_-]/g, '') : `DTS-CONS-${Date.now().toString().slice(-6)}`;
    const mpesaCode = b.mpesaCode ? String(b.mpesaCode).trim().toUpperCase().slice(0, 40) : undefined;
    const isPaid = Boolean(mpesaCode && mpesaCode.length >= 6);
    const region: 'Kenya On-Site' | 'Global Remote' =
      b.region === 'Global Remote' ? 'Global Remote' : 'Kenya On-Site';
    const track: 'Rescue Existing' | 'New Deploy' =
      b.track === 'Rescue Existing' ? 'Rescue Existing' : 'New Deploy';

    const record: ServerConsultationBooking = {
      id,
      createdAt: b.createdAt || nowIso,
      fullName,
      organization: String(b.organization || '').trim().slice(0, 120),
      phoneNumber,
      email,
      location: String(b.location || (region === 'Global Remote' ? 'Remote (Global)' : 'Kisumu')).trim().slice(0, 120),
      solutionType: String(b.solutionType || 'General Consultation').trim().slice(0, 140),
      projectDescription: String(b.projectDescription || '').trim().slice(0, 2000),
      consultationMethod: String(b.consultationMethod || 'Remote Consultation').trim().slice(0, 100),
      consultationFee: Math.max(0, Math.round(Number(b.consultationFee) || 0)),
      mpesaCode,
      status: isPaid ? 'Confirmed' : 'Pending Review',
      track,
      region,
      paymentStatus: isPaid ? 'Paid Consultation' : 'Unpaid',
      stage: isPaid ? 'Discovery Paid' : 'New',
      updatedAt: nowIso,
    };

    opsStore.consultations = [record, ...opsStore.consultations.filter((c) => c.id !== id)].slice(0, 1000);
    persistOpsStore();
    res.status(201).json({ success: true, id, booking: record });
  } catch (err: unknown) {
    const details = err instanceof Error ? err.message : 'Unknown error';
    res.status(500).json({ success: false, error: 'Failed to save consultation booking', details });
  }
});

// Public field guide order recording endpoint (for M-Pesa revenue KPI tracking)
app.post('/api/guide-orders', (req: Request, res: Response): void => {
  try {
    const b = req.body || {};
    const buyerName = String(b.buyerName || '').trim().slice(0, 120);
    const deliveryContact = String(b.deliveryContact || '').trim().slice(0, 120);
    const mpesaRef = String(b.mpesaRef || '').trim().toUpperCase().slice(0, 40);
    if (!buyerName || !deliveryContact || !b.guideId || mpesaRef.length < 6) {
      res.status(400).json({ success: false, error: 'Guide ID, buyer details, and valid M-Pesa reference are required.' });
      return;
    }

    const id = b.id ? String(b.id).replace(/[^A-Za-z0-9_-]/g, '') : `DTS-GDE-${Date.now().toString().slice(-6)}`;
    const record: ServerFieldGuideOrder = {
      id,
      guideId: String(b.guideId).slice(0, 80),
      guideTitle: String(b.guideTitle || 'Field Guide').trim().slice(0, 160),
      guideCode: String(b.guideCode || 'FG').trim().slice(0, 40),
      priceKes: Math.max(0, Math.round(Number(b.priceKes) || 0)),
      buyerName,
      deliveryContact,
      mpesaRef,
      paymentStatus: 'Paid',
      createdAt: b.createdAt || new Date().toISOString(),
    };

    opsStore.guideOrders = [record, ...opsStore.guideOrders.filter((o) => o.id !== id)].slice(0, 1000);
    persistOpsStore();
    res.status(201).json({ success: true, id, order: record });
  } catch (err: unknown) {
    const details = err instanceof Error ? err.message : 'Unknown error';
    res.status(500).json({ success: false, error: 'Failed to record field guide order', details });
  }
});

// Protected Admin Endpoints
app.get('/api/admin/enquiries', requireAdminAuth, (_req: Request, res: Response): void => {
  res.json({
    success: true,
    enquiries: [...opsStore.enquiries].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ),
  });
});

app.get('/api/admin/ops-data', requireAdminAuth, (_req: Request, res: Response): void => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    success: true,
    enquiries: opsStore.enquiries,
    consultations: opsStore.consultations,
    guideOrders: opsStore.guideOrders,
    services: opsStore.services,
    caseStudies: opsStore.caseStudies,
    knowledgeItems: opsStore.knowledgeItems,
    seoSettings: opsStore.seoSettings,
  });
});

app.patch('/api/admin/leads/:kind/:id', requireAdminAuth, (req: Request, res: Response): void => {
  const { kind, id } = req.params;
  const patch = req.body || {};
  const nowIso = new Date().toISOString();

  if (kind === 'enquiry') {
    const idx = opsStore.enquiries.findIndex((e) => e.id === id);
    if (idx === -1) {
      res.status(404).json({ success: false, error: 'Enquiry not found' });
      return;
    }
    const cur = opsStore.enquiries[idx];
    if (patch.track && ALLOWED_TRACKS.has(patch.track)) cur.track = patch.track;
    if (patch.region && ALLOWED_REGIONS.has(patch.region)) cur.region = patch.region;
    if (patch.paymentStatus && ALLOWED_PAYMENT_STATUS.has(patch.paymentStatus)) cur.paymentStatus = patch.paymentStatus;
    if (patch.stage && ALLOWED_STAGES.has(patch.stage)) cur.stage = patch.stage;
    if (typeof patch.mpesaRef === 'string') cur.mpesaRef = patch.mpesaRef.trim().slice(0, 40);
    if (typeof patch.internalNotes === 'string') cur.internalNotes = patch.internalNotes.slice(0, 2000);
    if (typeof patch.followUpSummary === 'string') cur.followUpSummary = patch.followUpSummary.slice(0, 2000);
    if (patch.status && ['NEW', 'CONTACTED', 'CONVERTED', 'ARCHIVED'].includes(patch.status)) {
      cur.status = patch.status;
    }
    cur.updatedAt = nowIso;
    opsStore.enquiries[idx] = cur;
    persistOpsStore();
    res.json({ success: true, lead: cur });
    return;
  }

  if (kind === 'consultation') {
    const idx = opsStore.consultations.findIndex((c) => c.id === id);
    if (idx === -1) {
      res.status(404).json({ success: false, error: 'Consultation not found' });
      return;
    }
    const cur = opsStore.consultations[idx];
    if (patch.track && ALLOWED_TRACKS.has(patch.track)) cur.track = patch.track;
    if (patch.region && ALLOWED_REGIONS.has(patch.region)) cur.region = patch.region;
    if (patch.paymentStatus && ALLOWED_PAYMENT_STATUS.has(patch.paymentStatus)) cur.paymentStatus = patch.paymentStatus;
    if (patch.stage && ALLOWED_STAGES.has(patch.stage)) cur.stage = patch.stage;
    if (typeof patch.mpesaCode === 'string') cur.mpesaCode = patch.mpesaCode.trim().slice(0, 40);
    if (typeof patch.internalNotes === 'string') cur.internalNotes = patch.internalNotes.slice(0, 2000);
    if (typeof patch.followUpSummary === 'string') cur.followUpSummary = patch.followUpSummary.slice(0, 2000);
    if (patch.status && ['Pending Review', 'Confirmed', 'Completed'].includes(patch.status)) {
      cur.status = patch.status;
    }
    cur.updatedAt = nowIso;
    opsStore.consultations[idx] = cur;
    persistOpsStore();
    res.json({ success: true, lead: cur });
    return;
  }

  res.status(400).json({ success: false, error: 'Invalid lead kind' });
});

app.patch('/api/admin/guide-orders/:id', requireAdminAuth, (req: Request, res: Response): void => {
  const { id } = req.params;
  const { paymentStatus } = req.body || {};
  const idx = opsStore.guideOrders.findIndex((o) => o.id === id);
  if (idx === -1) {
    res.status(404).json({ success: false, error: 'Order not found' });
    return;
  }
  if (paymentStatus && ALLOWED_GUIDE_PAY.has(paymentStatus)) {
    opsStore.guideOrders[idx].paymentStatus = paymentStatus;
  }
  persistOpsStore();
  res.json({ success: true, order: opsStore.guideOrders[idx] });
});

app.put('/api/admin/services', requireAdminAuth, (req: Request, res: Response): void => {
  const { services } = req.body || {};
  if (!Array.isArray(services) || services.length > 50) {
    res.status(400).json({ success: false, error: 'services array required (max 50 items).' });
    return;
  }
  opsStore.services = services;
  persistOpsStore();
  res.json({ success: true, count: services.length });
});

app.put('/api/admin/case-studies', requireAdminAuth, (req: Request, res: Response): void => {
  const { caseStudies } = req.body || {};
  if (!Array.isArray(caseStudies) || caseStudies.length > 100) {
    res.status(400).json({ success: false, error: 'caseStudies array required (max 100 items).' });
    return;
  }
  opsStore.caseStudies = caseStudies;
  persistOpsStore();
  res.json({ success: true, count: caseStudies.length });
});

app.put('/api/admin/knowledge', requireAdminAuth, (req: Request, res: Response): void => {
  const { knowledgeItems } = req.body || {};
  if (!Array.isArray(knowledgeItems) || knowledgeItems.length > 200) {
    res.status(400).json({ success: false, error: 'knowledgeItems array required (max 200 items).' });
    return;
  }
  opsStore.knowledgeItems = knowledgeItems;
  persistOpsStore();
  res.json({ success: true, count: knowledgeItems.length });
});

app.put('/api/admin/seo-settings', requireAdminAuth, (req: Request, res: Response): void => {
  const { seoSettings } = req.body || {};
  if (!seoSettings || typeof seoSettings !== 'object' || Array.isArray(seoSettings)) {
    res.status(400).json({ success: false, error: 'seoSettings object required.' });
    return;
  }
  opsStore.seoSettings = seoSettings as Record<string, unknown>;
  persistOpsStore();
  res.json({ success: true });
});

// -----------------------------------------------------------------------------
// Enterprise Expansion Endpoints: Support Portal, Contractors, Partnerships & Quotes
// -----------------------------------------------------------------------------

const ALLOWED_TICKET_STATUSES = new Set([
  'New',
  'Triaged',
  'Awaiting Customer Approval',
  'In Progress',
  'Escalated to On-Site',
  'Resolved',
  'Closed',
]);

const ALLOWED_INVOICE_STATUSES = new Set(['Not Prepared', 'Draft', 'Issued', 'Paid']);
const ALLOWED_QUOTE_STATUSES = new Set(['Pending Human Approval', 'Under Review', 'Final Quote Issued', 'Closed']);
const ALLOWED_CALC_TYPES = new Set(['cctv', 'solar', 'networking', 'pos', 'general']);
const FORBIDDEN_CREDENTIAL_KEYS = ['password', 'passcode', 'pin', 'mpesaPin', 'adminPassword', 'remotePassword'];

function ticketMatchesContact(ticket: ServerSupportTicket, rawContact: string): boolean {
  const needle = normalizeContactValue(rawContact);
  if (!needle) return false;
  return (
    normalizeContactValue(ticket.email) === needle ||
    normalizeContactValue(ticket.phone) === needle
  );
}

app.post('/api/support/tickets', (req: Request, res: Response): void => {
  try {
    const b = req.body || {};
    // Refuse obvious password-like payload fields so credentials are never stored
    for (const key of FORBIDDEN_CREDENTIAL_KEYS) {
      if (b[key] !== undefined && String(b[key]).trim() !== '') {
        res.status(400).json({
          success: false,
          error: 'For your security, do not submit passwords, PINs, or remote access codes in support tickets.',
        });
        return;
      }
    }

    const customerName = String(b.customerName || '').trim().slice(0, 120);
    const phone = String(b.phone || '').trim().slice(0, 32);
    const email = String(b.email || '').trim().toLowerCase().slice(0, 140);
    const problemDescription = String(b.problemDescription || '').trim().slice(0, 3000);

    if (customerName.length < 2 || phone.length < 7 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || problemDescription.length < 5) {
      res.status(400).json({
        success: false,
        error: 'Please provide your name, phone, valid email address, and a clear problem description.',
      });
      return;
    }

    // Strict screenshot validation (PNG / JPEG / WebP base64 <= 2 MB decoded)
    let screenshotDataUrl: string | undefined;
    let screenshotName: string | undefined;
    if (typeof b.screenshotDataUrl === 'string' && b.screenshotDataUrl.trim()) {
      const rawUrl = b.screenshotDataUrl.trim();
      const match = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(rawUrl);
      if (!match) {
        res.status(400).json({
          success: false,
          error: 'Screenshot must be a valid PNG, JPEG, or WebP image.',
        });
        return;
      }
      const decodedBytes = Buffer.from(match[2], 'base64').length;
      if (decodedBytes > 2 * 1024 * 1024) {
        res.status(400).json({
          success: false,
          error: 'Screenshot exceeds the 2 MB maximum file size.',
        });
        return;
      }
      screenshotDataUrl = rawUrl;
      screenshotName = String(b.screenshotName || `screenshot.${match[1] === 'jpeg' ? 'jpg' : match[1]}`).trim().slice(0, 100);
    }

    const nowIso = new Date().toISOString();
    const ticketId = generateEnterpriseRef('DTS-TKT');
    const preferredContact: 'WhatsApp' | 'Email' | 'Phone Call' =
      b.preferredContact === 'Email' || b.preferredContact === 'Phone Call' ? b.preferredContact : 'WhatsApp';
    const urgency: 'Normal' | 'High' | 'Business Critical' =
      b.urgency === 'High' || b.urgency === 'Business Critical' ? b.urgency : 'Normal';

    const ticket: ServerSupportTicket = {
      id: ticketId,
      customerName,
      company: b.company ? String(b.company).trim().slice(0, 120) : undefined,
      phone,
      email,
      preferredContact,
      category: String(b.category || 'Other Technical Issue').trim().slice(0, 80),
      deviceInfo: String(b.deviceInfo || 'Not specified').trim().slice(0, 240),
      problemDescription,
      screenshotDataUrl,
      screenshotName,
      remoteConsent: Boolean(b.remoteConsent),
      unattendedAccessAllowed: false,
      urgency,
      escalateOnsite: Boolean(b.escalateOnsite),
      status: 'New',
      invoiceStatus: 'Not Prepared',
      sessionLogs: [],
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    opsStore.supportTickets = [ticket, ...opsStore.supportTickets].slice(0, 1000);
    persistOpsStore();
    dispatchAutomationWebhook('support_ticket.created', {
      ticketId: ticket.id,
      customerName: ticket.customerName,
      category: ticket.category,
      urgency: ticket.urgency,
      preferredContact: ticket.preferredContact,
      remoteConsent: ticket.remoteConsent,
    });

    res.status(201).json({ success: true, ticketId: ticket.id, status: ticket.status });
  } catch (err: unknown) {
    const details = err instanceof Error ? err.message : 'Unknown error';
    res.status(500).json({ success: false, error: 'Failed to create support ticket', details });
  }
});

app.post('/api/support/lookup', (req: Request, res: Response): void => {
  const ticketId = String(req.body?.ticketId || '').trim().toUpperCase();
  const contact = String(req.body?.contact || '').trim();
  if (!ticketId || !contact) {
    res.status(400).json({ success: false, error: 'Ticket number and matching email or phone are required.' });
    return;
  }
  const found = opsStore.supportTickets.find((t) => t.id.toUpperCase() === ticketId);
  if (!found || !ticketMatchesContact(found, contact)) {
    res.status(404).json({ success: false, error: 'No matching ticket found for those details.' });
    return;
  }

  // Return minimal public projection without raw screenshot bytes or internal invoice fields
  const {
    screenshotDataUrl: _omitScreenshot,
    invoiceAmountKes: _omitInvAmt,
    invoiceStatus: _omitInvStatus,
    ...publicTicket
  } = found;

  res.json({
    success: true,
    ticket: {
      ...publicTicket,
      hasScreenshot: Boolean(_omitScreenshot),
    },
  });
});

app.post('/api/support/feedback', (req: Request, res: Response): void => {
  const ticketId = String(req.body?.ticketId || '').trim().toUpperCase();
  const contact = String(req.body?.contact || '').trim();
  const rating = Math.round(Number(req.body?.rating));
  const comment = String(req.body?.comment || '').trim().slice(0, 600);

  if (!ticketId || !contact || !Number.isFinite(rating) || rating < 1 || rating > 5) {
    res.status(400).json({ success: false, error: 'Valid ticket number, contact, and rating (1-5) are required.' });
    return;
  }
  const idx = opsStore.supportTickets.findIndex((t) => t.id.toUpperCase() === ticketId);
  if (idx === -1 || !ticketMatchesContact(opsStore.supportTickets[idx], contact)) {
    res.status(404).json({ success: false, error: 'Matching ticket not found.' });
    return;
  }

  opsStore.supportTickets[idx].feedbackRating = rating;
  opsStore.supportTickets[idx].feedbackComment = comment;
  opsStore.supportTickets[idx].updatedAt = new Date().toISOString();
  persistOpsStore();

  res.json({ success: true, rating });
});

app.post('/api/contractors', (req: Request, res: Response): void => {
  const b = req.body || {};
  const companyName = String(b.companyName || '').trim().slice(0, 140);
  const contactPerson = String(b.contactPerson || '').trim().slice(0, 120);
  const phone = String(b.phone || '').trim().slice(0, 32);
  const email = String(b.email || '').trim().toLowerCase().slice(0, 140);
  const projectScope = String(b.projectScope || '').trim().slice(0, 2000);

  if (!companyName || !contactPerson || phone.length < 7 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || projectScope.length < 5) {
    res.status(400).json({ success: false, error: 'Complete company, contact, phone, email, and project scope fields.' });
    return;
  }

  const record: ServerContractorRegistration = {
    id: generateEnterpriseRef('DTS-CTR'),
    companyName,
    contactPerson,
    phone,
    email,
    county: String(b.county || 'Kisumu').trim().slice(0, 80),
    role: String(b.role || 'Main Contractor').trim().slice(0, 80),
    requestTypes: Array.isArray(b.requestTypes)
      ? b.requestTypes.slice(0, 12).map((x: unknown) => String(x).trim().slice(0, 80))
      : [],
    projectScope,
    timeline: b.timeline ? String(b.timeline).trim().slice(0, 140) : undefined,
    status: 'New',
    createdAt: new Date().toISOString(),
  };

  opsStore.contractors = [record, ...opsStore.contractors].slice(0, 500);
  persistOpsStore();
  dispatchAutomationWebhook('contractor.registered', {
    id: record.id,
    companyName: record.companyName,
    county: record.county,
    role: record.role,
  });

  res.status(201).json({ success: true, id: record.id });
});

app.post('/api/partnerships', (req: Request, res: Response): void => {
  const b = req.body || {};
  const organisation = String(b.organisation || '').trim().slice(0, 140);
  const contactPerson = String(b.contactPerson || '').trim().slice(0, 120);
  const email = String(b.email || '').trim().toLowerCase().slice(0, 140);
  const message = String(b.message || '').trim().slice(0, 2500);

  if (!organisation || !contactPerson || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5) {
    res.status(400).json({ success: false, error: 'Organisation, contact person, valid email, and message are required.' });
    return;
  }

  const record: ServerPartnershipEnquiry = {
    id: generateEnterpriseRef('DTS-PRT'),
    organisation,
    contactPerson,
    email,
    phone: b.phone ? String(b.phone).trim().slice(0, 32) : undefined,
    country: String(b.country || 'Kenya').trim().slice(0, 80),
    opportunityAreas: Array.isArray(b.opportunityAreas)
      ? b.opportunityAreas.slice(0, 10).map((x: unknown) => String(x).trim().slice(0, 80))
      : [],
    partnershipType: String(b.partnershipType || 'Technology Vendor / OEM').trim().slice(0, 100),
    message,
    status: 'New',
    createdAt: new Date().toISOString(),
  };

  opsStore.partnerships = [record, ...opsStore.partnerships].slice(0, 500);
  persistOpsStore();
  dispatchAutomationWebhook('partnership.enquiry', {
    id: record.id,
    organisation: record.organisation,
    country: record.country,
    partnershipType: record.partnershipType,
  });

  res.status(201).json({ success: true, id: record.id });
});

app.post('/api/quotations', (req: Request, res: Response): void => {
  const b = req.body || {};
  const customerName = String(b.customerName || '').trim().slice(0, 120);
  const phone = String(b.phone || '').trim().slice(0, 32);
  const email = b.email ? String(b.email).trim().toLowerCase().slice(0, 140) : undefined;
  const location = String(b.location || 'Kisumu').trim().slice(0, 120);
  const summary = String(b.summary || '').trim().slice(0, 1200);
  const calcType = ALLOWED_CALC_TYPES.has(b.calculatorType) ? b.calculatorType : 'general';

  if (!customerName || phone.length < 7 || !summary) {
    res.status(400).json({ success: false, error: 'Name, phone number, and system summary are required.' });
    return;
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
    return;
  }

  const nowIso = new Date().toISOString();
  const estRaw = Number(b.indicativeEstimateKes);
  const record: ServerQuotationRequest = {
    id: generateEnterpriseRef('DTS-QTE'),
    calculatorType: calcType,
    customerName,
    company: b.company ? String(b.company).trim().slice(0, 120) : undefined,
    phone,
    email,
    location,
    summary,
    indicativeEstimateKes: Number.isFinite(estRaw) && estRaw > 0 ? Math.round(estRaw) : undefined,
    configuration: b.configuration && typeof b.configuration === 'object' && !Array.isArray(b.configuration)
      ? (b.configuration as Record<string, unknown>)
      : {},
    status: 'Pending Human Approval',
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  opsStore.quotationRequests = [record, ...opsStore.quotationRequests].slice(0, 1000);
  persistOpsStore();
  dispatchAutomationWebhook('quotation.requested', {
    id: record.id,
    calculatorType: record.calculatorType,
    customerName: record.customerName,
    location: record.location,
    indicativeEstimateKes: record.indicativeEstimateKes,
    status: record.status,
  });

  res.status(201).json({ success: true, id: record.id, status: record.status });
});

app.get('/api/admin/support-tickets', requireAdminAuth, (_req: Request, res: Response): void => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({ success: true, tickets: opsStore.supportTickets });
});

app.patch('/api/admin/support-tickets/:id', requireAdminAuth, (req: Request, res: Response): void => {
  const { id } = req.params;
  const idx = opsStore.supportTickets.findIndex((t) => t.id === id);
  if (idx === -1) {
    res.status(404).json({ success: false, error: 'Support ticket not found.' });
    return;
  }

  const patch = req.body || {};
  const ticket = opsStore.supportTickets[idx];
  const prevStatus = ticket.status;

  if (patch.status && ALLOWED_TICKET_STATUSES.has(patch.status)) ticket.status = patch.status;
  if (typeof patch.assignedTechnician === 'string') ticket.assignedTechnician = patch.assignedTechnician.trim().slice(0, 120);
  if (typeof patch.diagnosis === 'string') ticket.diagnosis = patch.diagnosis.trim().slice(0, 3000);
  if (typeof patch.workPerformed === 'string') ticket.workPerformed = patch.workPerformed.trim().slice(0, 3000);
  if (typeof patch.materialsUsed === 'string') ticket.materialsUsed = patch.materialsUsed.trim().slice(0, 1000);
  if (patch.invoiceAmountKes !== undefined) {
    const amt = Number(patch.invoiceAmountKes);
    ticket.invoiceAmountKes = Number.isFinite(amt) && amt >= 0 ? Math.round(amt) : undefined;
  }
  if (patch.invoiceStatus && ALLOWED_INVOICE_STATUSES.has(patch.invoiceStatus)) {
    ticket.invoiceStatus = patch.invoiceStatus;
  }
  if (typeof patch.escalateOnsite === 'boolean') ticket.escalateOnsite = patch.escalateOnsite;

  if (patch.newSessionLog && typeof patch.newSessionLog === 'object') {
    const logInput = patch.newSessionLog as Record<string, unknown>;
    const technicianName = String(logInput.technicianName || '').trim().slice(0, 100);
    const scope = String(logInput.scope || '').trim().slice(0, 240);
    const workSummary = String(logInput.workSummary || '').trim().slice(0, 1000);
    if (technicianName && scope && workSummary) {
      const logEntry: ServerSupportSessionLog = {
        id: generateEnterpriseRef('SES'),
        technicianId: String(logInput.technicianId || 'DTS-ENG').trim().slice(0, 40),
        technicianName,
        scope,
        customerApproved: Boolean(logInput.customerApproved),
        startedAt: new Date().toISOString(),
        endedAt: new Date().toISOString(),
        workSummary,
      };
      ticket.sessionLogs = [logEntry, ...(ticket.sessionLogs || [])].slice(0, 50);
    }
  }

  ticket.updatedAt = new Date().toISOString();
  opsStore.supportTickets[idx] = ticket;
  persistOpsStore();

  if (ticket.status !== prevStatus) {
    dispatchAutomationWebhook('support_ticket.status_changed', {
      ticketId: ticket.id,
      previousStatus: prevStatus,
      status: ticket.status,
      assignedTechnician: ticket.assignedTechnician,
    });
  }

  res.json({ success: true, ticket });
});

app.get('/api/admin/enterprise-records', requireAdminAuth, (_req: Request, res: Response): void => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    success: true,
    contractors: opsStore.contractors,
    partnerships: opsStore.partnerships,
    quotations: opsStore.quotationRequests,
    integrations: getIntegrationReadiness(),
  });
});

app.patch('/api/admin/quotations/:id', requireAdminAuth, (req: Request, res: Response): void => {
  const { id } = req.params;
  const idx = opsStore.quotationRequests.findIndex((q) => q.id === id);
  if (idx === -1) {
    res.status(404).json({ success: false, error: 'Quotation request not found.' });
    return;
  }
  const patch = req.body || {};
  if (patch.status && ALLOWED_QUOTE_STATUSES.has(patch.status)) {
    opsStore.quotationRequests[idx].status = patch.status;
  }
  if (typeof patch.adminNotes === 'string') {
    opsStore.quotationRequests[idx].adminNotes = patch.adminNotes.trim().slice(0, 1500);
  }
  opsStore.quotationRequests[idx].updatedAt = new Date().toISOString();
  persistOpsStore();
  res.json({ success: true, quotation: opsStore.quotationRequests[idx] });
});

// -----------------------------------------------------------------------------
// cPanel public_html Deployment Package Distribution Handlers
// -----------------------------------------------------------------------------

const serveDeploymentPackage = (req: Request, res: Response) => {
  const rootZip = path.resolve(__dirname, 'public_html_deployment.zip');
  const distZip = path.resolve(__dirname, 'dist', 'public_html_deployment.zip');
  const publicZip = path.resolve(__dirname, 'public', 'public_html_deployment.zip');

  const targetZip = [rootZip, distZip, publicZip].find((p) => fs.existsSync(p));

  // Determine if caller specifically requested JSON (e.g. format=json or curl -H "Accept: application/json")
  const acceptHeader = req.headers.accept || '';
  const wantsJson =
    acceptHeader.includes('application/json') ||
    req.query.format === 'json' ||
    req.path.startsWith('/api/');

  if (wantsJson) {
    let stats: fs.Stats | null = null;
    if (targetZip) {
      try {
        stats = fs.statSync(targetZip);
      } catch {
        // Ignored
      }
    }

    return res.json({
      success: true,
      status: 'ready',
      filename: 'public_html_deployment.zip',
      downloadUrl: '/public_html_deployment.zip',
      fileSizeBytes: stats?.size || 0,
      lastModified: stats?.mtime?.toISOString() || new Date().toISOString(),
      version: '2.0.0',
      message: 'cPanel public_html deployment package is ready and up to date.',
      features: [
        'Server-Side Safaricom Daraja STK Push Integration',
        'Manual Buy Goods Till 5829259 Payment Fallback',
        'Prerendered SEO Route Entry Points & Schema.org Graph',
        'cPanel Apache .htaccess Security, Caching & API Protection',
        'Rate-Limited Enquiry & Hardened Admin Authentication Endpoints',
        'Native PHP 8 API Handlers Included in /api/'
      ],
      instructions: {
        targetDirectory: 'public_html (or subdomain directory)',
        uploadFile: 'public_html_deployment.zip',
        extraction: 'Extract directly into public_html root',
        dotfiles: 'Ensure "Show Hidden Files" is enabled in cPanel settings to show .htaccess',
        testUrl: 'https://www.demitechsolutions.com'
      }
    });
  }

  // File download response
  if (targetZip && fs.existsSync(targetZip)) {
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="public_html_deployment.zip"');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    return res.sendFile(targetZip);
  }

  return res.status(404).json({
    success: false,
    error: 'Deployment archive is being compiled. Please retry shortly.',
  });
};

app.get('/public_html_deployment', serveDeploymentPackage);
app.get('/public_html_deployment.zip', serveDeploymentPackage);
app.get('/api/public_html_deployment', serveDeploymentPackage);
app.get('/api/deployment-package', serveDeploymentPackage);

// -----------------------------------------------------------------------------
// Vite Middleware / Static Serving Setup
// -----------------------------------------------------------------------------

async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    app.use(express.static(path.resolve(__dirname, 'public')));
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
