import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '100kb' }));

interface InquiryPayload {
  fullName: string;
  phone: string;
  email?: string;
  region: string;
  financingType: string;
  amountRequested: string;
  employmentStatus: string;
  explanation: string;
  preferredContact: string;
  consent: boolean;
  language?: 'en' | 'sw';
}

function isPrivateOrLocalHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower === '::1' ||
    lower === '0.0.0.0' ||
    lower.endsWith('.local')
  ) {
    return true;
  }
  const ipv4Match = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [, aStr, bStr] = ipv4Match;
    const a = Number(aStr);
    const b = Number(bStr);
    if (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return true;
    }
  }
  return false;
}

function sanitizeString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'ola-ozb-loan-agent' });
});

app.post('/api/inquiries', async (req, res) => {
  try {
    const body = req.body as Partial<InquiryPayload>;

    const fullName = sanitizeString(body.fullName, 120);
    const phone = sanitizeString(body.phone, 32);
    const email = sanitizeString(body.email, 160);
    const region = sanitizeString(body.region, 80);
    const financingType = sanitizeString(body.financingType, 100);
    const amountRequested = sanitizeString(body.amountRequested, 60);
    const employmentStatus = sanitizeString(body.employmentStatus, 100);
    const explanation = sanitizeString(body.explanation, 2000);
    const preferredContact = sanitizeString(body.preferredContact, 40);
    const consent = body.consent === true;
    const language = body.language === 'sw' ? 'sw' : 'en';

    const errors: Record<string, string> = {};

    if (fullName.length < 2) {
      errors.fullName = 'Full name is required (at least 2 characters).';
    }
    const cleanPhoneDigits = phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{9,15}$/.test(cleanPhoneDigits)) {
      errors.phone = 'Enter a valid phone number (e.g. +2557XXXXXXXX or 07XXXXXXXX).';
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Enter a valid email address.';
    }
    if (!region) {
      errors.region = 'Please select your region.';
    }
    if (!financingType) {
      errors.financingType = 'Please select a financing category.';
    }
    if (!amountRequested) {
      errors.amountRequested = 'Please enter the estimated amount requested.';
    }
    if (!employmentStatus) {
      errors.employmentStatus = 'Please select your employment or business status.';
    }
    if (explanation.length < 10) {
      errors.explanation = 'Please provide a brief explanation of at least 10 characters.';
    }
    if (!preferredContact) {
      errors.preferredContact = 'Please select a preferred contact method.';
    }
    if (!consent) {
      errors.consent = 'Customer contact consent is required before submitting.';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({ ok: false, message: 'Validation failed.', errors });
      return;
    }

    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, '');
    const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
    const referenceId = `OLA-${dateStamp}-${suffix}`;

    const record = {
      referenceId,
      createdAt: now.toISOString(),
      fullName,
      phone,
      email: email || null,
      region,
      financingType,
      amountRequested,
      employmentStatus,
      explanation,
      preferredContact,
      consent: true,
      language,
    };

    const dataDir = path.resolve(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const inquiriesFile = path.resolve(dataDir, 'inquiries.json');
    if (!inquiriesFile.startsWith(dataDir + path.sep)) {
      throw new Error('Invalid storage path configuration.');
    }

    let existing: unknown[] = [];
    if (fs.existsSync(inquiriesFile)) {
      try {
        const raw = fs.readFileSync(inquiriesFile, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          existing = parsed;
        }
      } catch {
        existing = [];
      }
    }

    existing.push(record);
    fs.writeFileSync(inquiriesFile, JSON.stringify(existing, null, 2), 'utf-8');

    let forwardedToWebhook = false;
    const webhookUrlRaw = process.env.INQUIRY_WEBHOOK_URL?.trim();
    if (webhookUrlRaw) {
      try {
        const parsedUrl = new URL(webhookUrlRaw);
        if (
          parsedUrl.protocol === 'https:' &&
          !isPrivateOrLocalHostname(parsedUrl.hostname)
        ) {
          const webhookRes = await fetch(parsedUrl.toString(), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record),
            signal: AbortSignal.timeout(5000),
          });
          forwardedToWebhook = webhookRes.ok;
        }
      } catch {
        forwardedToWebhook = false;
      }
    }

    res.status(201).json({
      ok: true,
      referenceId,
      createdAt: record.createdAt,
      forwardedToWebhook,
      storageMode: forwardedToWebhook ? 'server_and_webhook' : 'server_local_log',
    });
  } catch (err) {
    console.error('Error processing inquiry:', err);
    res.status(500).json({
      ok: false,
      message: 'Unable to process your inquiry at the moment. Please try again or reach us on WhatsApp.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`OLA – OZB Loan Agent server listening on http://localhost:${PORT}`);
  });
}

startServer();
