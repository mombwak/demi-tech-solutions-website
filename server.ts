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

app.use(express.json({ limit: '1mb' }));

// Global security headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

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
// Administrator Authentication, Brute-Force Rate Limiting & Audit Logging
// -----------------------------------------------------------------------------

interface AdminSession {
  token: string;
  username: string;
  expiresAt: number;
  ip: string;
  createdAt: number;
}

const adminSessions = new Map<string, AdminSession>();
const adminLoginAttempts = new Map<string, { count: number; lockedUntil: number }>();

const DEFAULT_ADMIN_USER = process.env.ADMIN_USERNAME || 'admin_demitech';
// Pre-calculated SHA-256 hash for 'DemiTech@2026!Sec'
const DEFAULT_PASS_HASH = crypto.createHash('sha256').update('DemiTech@2026!Sec').digest('hex');
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || DEFAULT_PASS_HASH;

function hashAdminPassword(pass: string): string {
  return crypto.createHash('sha256').update(pass).digest('hex');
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

// Admin Login Endpoint with Rate Limiting (5 failed attempts = 15m lockout)
app.post('/api/admin/login', (req: Request, res: Response): void => {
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

  const inputHash = hashAdminPassword(String(password).trim());
  const validUser = String(username).trim() === DEFAULT_ADMIN_USER;
  const validPass = inputHash === ADMIN_PASSWORD_HASH;

  if (!validUser || !validPass) {
    const currentCount = (attemptData?.count || 0) + 1;
    let lockedUntil = 0;
    if (currentCount >= 5) {
      lockedUntil = now + 15 * 60 * 1000; // 15 minutes lockout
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

  // Clear failed attempts on success
  adminLoginAttempts.delete(ip);

  // Generate high-entropy 256-bit cryptographically secure session token
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = now + 2 * 60 * 60 * 1000; // 2 hours

  adminSessions.set(token, {
    token,
    username: DEFAULT_ADMIN_USER,
    expiresAt,
    ip,
    createdAt: now,
  });

  console.log(`[Admin Security] Administrator '${DEFAULT_ADMIN_USER}' authenticated successfully from ${ip}`);

  res.json({
    success: true,
    message: 'Authentication successful',
    token,
    username: DEFAULT_ADMIN_USER,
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
// Customer General & Project Enquiries API (With Honeypot & IP Rate Limiting)
// -----------------------------------------------------------------------------
interface ServerCustomerEnquiry {
  id: string;
  createdAt: string;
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
}

const customerEnquiriesStore = new Map<string, ServerCustomerEnquiry>();
const enquiryRateMap = new Map<string, number[]>();

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true, service: 'demi-tech-solutions', timestamp: new Date().toISOString() });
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
    } = body;

    const cleanName = String(name || '').trim();
    const cleanPhone = String(phone || '').trim();
    const cleanEmail = email ? String(email).trim() : '';
    const cleanMessage = String(message || '').trim();

    if (cleanName.length < 2 || cleanPhone.length < 7 || cleanMessage.length < 5) {
      res.status(400).json({
        success: false,
        error: 'Name, valid telephone number, and project description are required.',
      });
      return;
    }

    const phoneCleaned = cleanPhone.replace(/[\s\-()]/g, '');
    if (!/^(?:\+?254[71]\d{8}|0[71]\d{8})$/.test(phoneCleaned)) {
      res.status(400).json({
        success: false,
        error: 'Please enter a valid Kenyan phone or WhatsApp number (e.g. 0712345678, 0112345678, or +254712345678).',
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
    const record: ServerCustomerEnquiry = {
      id: enquiryId,
      createdAt: createdAt || new Date().toISOString(),
      name: cleanName,
      company: company ? String(company).trim().slice(0, 120) : undefined,
      phone: cleanPhone,
      email: cleanEmail || undefined,
      county: county ? String(county).trim().slice(0, 80) : 'Kisumu',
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
    };

    customerEnquiriesStore.set(enquiryId, record);
    console.log(`[Customer Enquiry] Received ${enquiryId} from ${record.name} (${record.county})`);

    res.json({ success: true, id: enquiryId, message: 'Enquiry received successfully' });
  } catch (err: unknown) {
    const details = err instanceof Error ? err.message : 'Unknown error';
    res.status(500).json({ success: false, error: 'Failed to process enquiry', details });
  }
});

app.get('/api/admin/enquiries', requireAdminAuth, (_req: Request, res: Response): void => {
  res.json({
    success: true,
    enquiries: Array.from(customerEnquiriesStore.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ),
  });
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
