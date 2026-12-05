import 'dotenv/config';
import crypto from 'crypto';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, '.data');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');
const SESSION_SECRET = process.env.REVIEWS_SESSION_SECRET
  ? Buffer.from(process.env.REVIEWS_SESSION_SECRET, 'utf-8')
  : crypto.randomBytes(32);

export type ReviewStatus = 'approved' | 'hidden' | 'pending';

export interface StoredReview {
  id: string;
  name: string;
  websiteUrl?: string;
  title?: string;
  rating: number;
  comment: string;
  toolSlug?: string;
  toolName?: string;
  status: ReviewStatus;
  createdAt: string;
  fingerprint: string;
}

interface AdminCredentialRecord {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface RateBucket {
  timestamps: number[];
}

const ipRateBuckets = new Map<string, RateBucket>();
const adminAuthBuckets = new Map<string, RateBucket>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ADMIN_AUTH_MAX_ATTEMPTS = 8;
const DUPLICATE_WINDOW_MS = 60 * 60 * 1000;

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function atomicWriteJson(filePath: string, data: unknown): void {
  ensureDataDir();
  const tempPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tempPath, filePath);
}

function readReviews(): StoredReview[] {
  try {
    if (!fs.existsSync(REVIEWS_FILE)) return [];
    const raw = fs.readFileSync(REVIEWS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is StoredReview =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        (typeof item.title === 'undefined' || typeof item.title === 'string') &&
        typeof item.rating === 'number' &&
        typeof item.comment === 'string' &&
        (item.status === 'approved' || item.status === 'hidden' || item.status === 'pending') &&
        typeof item.createdAt === 'string'
    );
  } catch {
    return [];
  }
}

function writeReviews(reviews: StoredReview[]): void {
  atomicWriteJson(REVIEWS_FILE, reviews);
}

function readAdminRecord(): AdminCredentialRecord | null {
  try {
    if (!fs.existsSync(ADMIN_FILE)) return null;
    const raw = fs.readFileSync(ADMIN_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof parsed.salt === 'string' &&
      typeof parsed.hash === 'string'
    ) {
      return parsed as AdminCredentialRecord;
    }
    return null;
  } catch {
    return null;
  }
}

function getEnvPasscode(): string {
  return (process.env.REVIEWS_ADMIN_PASSCODE ?? '').trim();
}

function isAdminConfigured(): boolean {
  return Boolean(getEnvPasscode()) || Boolean(readAdminRecord());
}

function verifyPasscode(candidate: string): boolean {
  const envPass = getEnvPasscode();
  if (envPass) {
    const a = crypto.createHash('sha256').update(candidate).digest();
    const b = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(a, b);
  }
  const record = readAdminRecord();
  if (!record) return false;
  const derived = crypto.scryptSync(candidate, record.salt, 64);
  const stored = Buffer.from(record.hash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

function signAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + 4 * 60 * 60 * 1000,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(authHeader?: string): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return false;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest('base64url');
  const sigBuf = Buffer.from(sigB64);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf-8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function sanitizePlainText(raw: string): string {
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function checkRateLimit(clientIp: string): boolean {
  const now = Date.now();
  const bucket = ipRateBuckets.get(clientIp) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (bucket.timestamps.length >= RATE_MAX_REQUESTS) {
    ipRateBuckets.set(clientIp, bucket);
    return false;
  }
  bucket.timestamps.push(now);
  ipRateBuckets.set(clientIp, bucket);
  return true;
}

function checkAdminAuthRateLimit(clientIp: string): boolean {
  const now = Date.now();
  const bucket = adminAuthBuckets.get(clientIp) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (bucket.timestamps.length >= ADMIN_AUTH_MAX_ATTEMPTS) {
    adminAuthBuckets.set(clientIp, bucket);
    return false;
  }
  bucket.timestamps.push(now);
  adminAuthBuckets.set(clientIp, bucket);
  return true;
}

function computeStats(reviews: StoredReview[]) {
  const approved = reviews.filter((r) => r.status === 'approved');
  const totalCount = approved.length;
  const distribution: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;
  for (const r of approved) {
    const star = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
    distribution[star] += 1;
    sum += star;
  }
  const averageRating = totalCount > 0 ? Number((sum / totalCount).toFixed(2)) : 0;
  return { totalCount, averageRating, distribution };
}

function toPublicReview(review: StoredReview, includeStatus = false) {
  return {
    id: review.id,
    name: review.name,
    ...(review.websiteUrl ? { websiteUrl: review.websiteUrl } : {}),
    ...(review.title ? { title: review.title } : {}),
    rating: review.rating,
    comment: review.comment,
    ...(review.toolSlug ? { toolSlug: review.toolSlug } : {}),
    ...(review.toolName ? { toolName: review.toolName } : {}),
    createdAt: review.createdAt,
    ...(includeStatus ? { status: review.status } : {}),
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'TooloraHub',
    });
  });

  app.get('/api/reviews', (req: Request, res: Response) => {
    const includeHidden =
      req.query.includeHidden === '1' && verifyAdminToken(req.headers.authorization);
    const rawToolSlug = typeof req.query.toolSlug === 'string' ? req.query.toolSlug.trim() : '';
    const filterSlug = /^[a-z0-9-]{2,80}$/.test(rawToolSlug) ? rawToolSlug : '';

    const allReviews = readReviews().sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    const scopedReviews = filterSlug
      ? allReviews.filter((r) => r.toolSlug === filterSlug)
      : allReviews;
    const visible = includeHidden
      ? scopedReviews
      : scopedReviews.filter((r) => r.status === 'approved');

    res.json({
      ok: true,
      persistence: 'server',
      adminConfigured: isAdminConfigured(),
      stats: computeStats(scopedReviews),
      reviews: visible.map((r) => toPublicReview(r, includeHidden)),
    });
  });

  app.post('/api/reviews', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request body.' });
      return;
    }

    // Honeypot check to silently drop automated bots
    if (
      (typeof body.hpConfirm === 'string' && body.hpConfirm.trim().length > 0) ||
      (typeof body.website === 'string' && body.website.trim().length > 0)
    ) {
      res.status(400).json({ ok: false, error: 'Unable to process submission.' });
      return;
    }

    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many review submissions from your network. Please wait a few minutes and try again.',
      });
      return;
    }

    if (typeof body.formOpenedAt === 'number' && Number.isFinite(body.formOpenedAt)) {
      const elapsedMs = Date.now() - body.formOpenedAt;
      if (elapsedMs >= 0 && elapsedMs < 1200) {
        res.status(400).json({
          ok: false,
          error: 'Please take a moment to complete the review form before submitting.',
        });
        return;
      }
    }

    const rawName = typeof body.name === 'string' ? body.name : '';
    const rawWebsiteUrl = typeof body.websiteUrl === 'string' ? body.websiteUrl : '';
    const rawTitle = typeof body.title === 'string' ? body.title : '';
    const rawComment = typeof body.comment === 'string' ? body.comment : '';
    const rawRating = Number(body.rating);

    const name = sanitizePlainText(rawName).replace(/\n+/g, ' ');
    const websiteRawClean = sanitizePlainText(rawWebsiteUrl).replace(/\s+/g, '');
    const title = sanitizePlainText(rawTitle).replace(/\n+/g, ' ');
    const comment = sanitizePlainText(rawComment).replace(/\n{3,}/g, '\n\n');

    let validatedWebsiteUrl: string | undefined;
    if (websiteRawClean) {
      if (websiteRawClean.length > 160) {
        res.status(400).json({ ok: false, error: 'Website URL must be 160 characters or fewer.' });
        return;
      }
      const withScheme = /^https?:\/\//i.test(websiteRawClean)
        ? websiteRawClean
        : `https://${websiteRawClean}`;
      try {
        const parsed = new URL(withScheme);
        if (
          (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') ||
          !parsed.hostname.includes('.')
        ) {
          res.status(400).json({ ok: false, error: 'Please enter a valid optional website URL.' });
          return;
        }
        validatedWebsiteUrl = parsed.toString();
      } catch {
        res.status(400).json({ ok: false, error: 'Please enter a valid optional website URL.' });
        return;
      }
    }

    if (name.length < 2 || name.length > 60) {
      res.status(400).json({ ok: false, error: 'Name must be between 2 and 60 characters.' });
      return;
    }
    if (/https?:\/\/|www\.|@/i.test(name)) {
      res.status(400).json({ ok: false, error: 'Please enter a display name without URLs or email addresses.' });
      return;
    }
    if (title.length < 3 || title.length > 100) {
      res.status(400).json({ ok: false, error: 'Review title must be between 3 and 100 characters.' });
      return;
    }
    if (/https?:\/\/|www\.|@/i.test(title)) {
      res.status(400).json({ ok: false, error: 'Please enter a review title without URLs or email addresses.' });
      return;
    }
    if (!Number.isInteger(rawRating) || rawRating < 1 || rawRating > 5) {
      res.status(400).json({ ok: false, error: 'Please select a star rating from 1 to 5.' });
      return;
    }
    if (comment.length < 10 || comment.length > 1000) {
      res.status(400).json({
        ok: false,
        error: 'Written feedback must be between 10 and 1,000 characters.',
      });
      return;
    }

    const urlMatches = comment.match(/https?:\/\/|www\./gi) ?? [];
    const letterCount = (comment.match(/[A-Za-z]/g) ?? []).length;
    const upperCount = (comment.match(/[A-Z]/g) ?? []).length;
    const isAllCapsSpam = letterCount >= 20 && upperCount / letterCount > 0.8;
    if (urlMatches.length > 1 || /(.)\1{10,}/.test(comment) || isAllCapsSpam) {
      res.status(400).json({
        ok: false,
        error: 'Your review looks like spam. Please write genuine feedback without promotional links, repeated characters, or all-caps text.',
      });
      return;
    }

    const rawToolSlug = typeof body.toolSlug === 'string' ? body.toolSlug.trim() : '';
    const rawToolName = typeof body.toolName === 'string' ? body.toolName : '';
    const toolSlug = /^[a-z0-9-]{2,80}$/.test(rawToolSlug) ? rawToolSlug : undefined;
    const toolName = toolSlug ? sanitizePlainText(rawToolName).slice(0, 80) : undefined;

    const fingerprint = crypto
      .createHash('sha256')
      .update(`${name.toLowerCase()}::${title.toLowerCase()}::${toolSlug ?? 'site'}::${comment.toLowerCase()}`)
      .digest('hex');

    const reviews = readReviews();
    const now = Date.now();
    const isDuplicate = reviews.some(
      (r) =>
        r.fingerprint === fingerprint &&
        now - new Date(r.createdAt).getTime() < DUPLICATE_WINDOW_MS
    );

    if (isDuplicate) {
      res.status(409).json({
        ok: false,
        error: 'A matching review was already submitted recently.',
      });
      return;
    }

    const requireApproval = (process.env.REVIEWS_REQUIRE_APPROVAL ?? 'true').trim().toLowerCase() !== 'false';
    const initialStatus: ReviewStatus = requireApproval ? 'pending' : 'approved';

    const created: StoredReview = {
      id: crypto.randomUUID(),
      name,
      ...(validatedWebsiteUrl ? { websiteUrl: validatedWebsiteUrl } : {}),
      title,
      rating: rawRating,
      comment,
      ...(toolSlug ? { toolSlug } : {}),
      ...(toolName ? { toolName } : {}),
      status: initialStatus,
      createdAt: new Date(now).toISOString(),
      fingerprint,
    };

    const nextReviews = [created, ...reviews];
    writeReviews(nextReviews);

    const statsScope = toolSlug
      ? nextReviews.filter((r) => r.toolSlug === toolSlug)
      : nextReviews;

    res.status(201).json({
      ok: true,
      pendingApproval: initialStatus === 'pending',
      review: toPublicReview(created, false),
      stats: computeStats(statsScope),
    });
  });

  app.get('/api/reviews/admin/status', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      configured: isAdminConfigured(),
      envConfigured: Boolean(getEnvPasscode()),
    });
  });

  app.post('/api/reviews/admin/setup', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkAdminAuthRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many authentication attempts. Please wait 15 minutes and try again.',
      });
      return;
    }
    if (isAdminConfigured()) {
      res.status(409).json({
        ok: false,
        error: 'Admin passcode is already configured.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const passcode = typeof body?.passcode === 'string' ? body.passcode.trim() : '';
    if (passcode.length < 8 || passcode.length > 100) {
      res.status(400).json({
        ok: false,
        error: 'Choose an admin passcode between 8 and 100 characters.',
      });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');
    atomicWriteJson(ADMIN_FILE, {
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    } satisfies AdminCredentialRecord);

    res.status(201).json({
      ok: true,
      token: signAdminToken(),
    });
  });

  app.post('/api/reviews/admin/login', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkAdminAuthRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many login attempts. Please wait 15 minutes and try again.',
      });
      return;
    }
    if (!isAdminConfigured()) {
      res.status(400).json({
        ok: false,
        error: 'Admin passcode is not configured yet.',
      });
      return;
    }
    const body = req.body as Record<string, unknown> | undefined;
    const passcode = typeof body?.passcode === 'string' ? body.passcode.trim() : '';
    if (!passcode || !verifyPasscode(passcode)) {
      res.status(401).json({ ok: false, error: 'Incorrect admin passcode.' });
      return;
    }
    res.json({
      ok: true,
      token: signAdminToken(),
    });
  });

  app.patch('/api/reviews/:id', (req: Request, res: Response) => {
    if (!verifyAdminToken(req.headers.authorization)) {
      res.status(401).json({ ok: false, error: 'Admin authorization required.' });
      return;
    }
    const { id } = req.params;
    if (!/^[a-f0-9-]{8,64}$/i.test(id)) {
      res.status(400).json({ ok: false, error: 'Invalid review ID.' });
      return;
    }
    const body = req.body as Record<string, unknown> | undefined;
    const nextStatus = body?.status;
    if (nextStatus !== 'approved' && nextStatus !== 'hidden') {
      res.status(400).json({ ok: false, error: 'Status must be approved or hidden.' });
      return;
    }

    const reviews = readReviews();
    const idx = reviews.findIndex((r) => r.id === id);
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Review not found.' });
      return;
    }

    reviews[idx] = { ...reviews[idx], status: nextStatus };
    writeReviews(reviews);

    res.json({
      ok: true,
      review: toPublicReview(reviews[idx], true),
      stats: computeStats(reviews),
    });
  });

  app.delete('/api/reviews/:id', (req: Request, res: Response) => {
    if (!verifyAdminToken(req.headers.authorization)) {
      res.status(401).json({ ok: false, error: 'Admin authorization required.' });
      return;
    }
    const { id } = req.params;
    if (!/^[a-f0-9-]{8,64}$/i.test(id)) {
      res.status(400).json({ ok: false, error: 'Invalid review ID.' });
      return;
    }

    const reviews = readReviews();
    const nextReviews = reviews.filter((r) => r.id !== id);
    if (nextReviews.length === reviews.length) {
      res.status(404).json({ ok: false, error: 'Review not found.' });
      return;
    }

    writeReviews(nextReviews);
    res.json({
      ok: true,
      stats: computeStats(nextReviews),
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexPath = path.join(distDir, 'index.html');

    app.use(
      express.static(distDir, {
        index: 'index.html',
        etag: true,
        lastModified: true,
        setHeaders: (res: Response, filePath: string) => {
          const normalized = filePath.replace(/\\/g, '/');
          if (normalized.endsWith('.html')) {
            res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
          } else if (normalized.includes('/assets/')) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else {
            res.setHeader('Cache-Control', 'public, max-age=86400, must-revalidate');
          }
        },
      })
    );

    const notFoundPath = path.join(distDir, '404.html');
    app.get('*', (_req: Request, res: Response) => {
      if (fs.existsSync(notFoundPath)) {
        res.status(404);
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        res.sendFile(notFoundPath);
      } else if (fs.existsSync(indexPath)) {
        res.status(404);
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TooloraHub server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start TooloraHub server:', err);
  process.exit(1);
});
