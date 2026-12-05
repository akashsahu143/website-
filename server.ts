import express from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import { readStore, writeStore, getMergedCatalog, type EnquiryStatus } from './server/store.ts';
import {
  getAdminAuthStatus,
  claimFirstRunAdmin,
  authenticateAdmin,
  revokeSessionToken,
  requireAdmin,
} from './server/auth.ts';
import { validateQuoteForm, isSafeAssetUrl } from './src/utils/catalogLogic.ts';
import { slugify } from './src/data/sectorsPart1.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Lightweight per-IP rate limiting for public write & auth routes
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (bucket.count >= maxRequests) return false;
  bucket.count += 1;
  return true;
}

function getClientKey(req: express.Request, scope: string): string {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  return `${scope}:${ip}`;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  // =========================================================================
  // PUBLIC API ROUTES
  // =========================================================================

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'mansa-enterprises' });
  });

  app.get('/api/catalog', (_req, res) => {
    const merged = getMergedCatalog();
    res.json(merged);
  });

  app.post('/api/enquiries', (req, res) => {
    if (!checkRateLimit(getClientKey(req, 'enquiry'), 20, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many submissions. Please try again in a few minutes.' });
      return;
    }

    const body = req.body || {};
    // Honeypot spam protection
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ error: 'Invalid submission detected.' });
      return;
    }

    const payload = {
      fullName: String(body.fullName || '').trim().slice(0, 120),
      organization: String(body.organization || '').trim().slice(0, 160),
      email: String(body.email || '').trim().slice(0, 160),
      phone: String(body.phone || '').trim().slice(0, 30),
      sector: String(body.sector || '').trim().slice(0, 120),
      productCategory: String(body.productCategory || '').trim().slice(0, 140),
      productName: String(body.productName || '').trim().slice(0, 140),
      quantity: String(body.quantity || '').trim().slice(0, 40),
      message: String(body.message || '').trim().slice(0, 2000),
    };

    const validation = validateQuoteForm(payload);
    if (!validation.valid) {
      res.status(400).json({ error: 'Please correct the highlighted fields.', fieldErrors: validation.errors });
      return;
    }

    const store = readStore();
    const nextSeq = store.enquiries.length + 1;
    const referenceCode = `ME-${new Date().getFullYear()}-${String(nextSeq).padStart(4, '0')}`;
    const now = new Date().toISOString();

    const record = {
      id: crypto.randomUUID(),
      referenceCode,
      type: (body.type === 'contact' ? 'contact' : 'quote') as 'quote' | 'contact',
      ...payload,
      status: 'new' as EnquiryStatus,
      createdAt: now,
      updatedAt: now,
    };

    store.enquiries.unshift(record);
    writeStore(store);

    res.status(201).json({
      id: record.id,
      referenceCode: record.referenceCode,
      createdAt: record.createdAt,
      message: 'Your enquiry has been recorded by the Mansa Enterprises sales desk.',
    });
  });

  // =========================================================================
  // ADMIN AUTH & DASHBOARD API ROUTES
  // =========================================================================

  app.get('/api/admin/status', (_req, res) => {
    res.json(getAdminAuthStatus());
  });

  app.post('/api/admin/setup', (req, res) => {
    if (!checkRateLimit(getClientKey(req, 'admin-auth'), 10, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many attempts. Please try again later.' });
      return;
    }
    const password = String(req.body?.password || '');
    const result = claimFirstRunAdmin(password);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.status(201).json({ token: result.token });
  });

  app.post('/api/admin/login', (req, res) => {
    if (!checkRateLimit(getClientKey(req, 'admin-auth'), 15, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many login attempts. Please try again later.' });
      return;
    }
    const password = String(req.body?.password || '');
    const result = authenticateAdmin(password);
    if (!result.ok) {
      res.status(401).json({ error: result.error });
      return;
    }
    res.json({ token: result.token });
  });

  app.post('/api/admin/logout', requireAdmin, (req, res) => {
    const auth = req.headers.authorization || '';
    if (auth.startsWith('Bearer ')) {
      revokeSessionToken(auth.slice(7).trim());
    }
    res.json({ ok: true });
  });

  app.get('/api/admin/enquiries', requireAdmin, (_req, res) => {
    const store = readStore();
    res.json({ enquiries: store.enquiries });
  });

  app.patch('/api/admin/enquiries/:id', requireAdmin, (req, res) => {
    const allowed: EnquiryStatus[] = ['new', 'in_review', 'quoted', 'closed'];
    const status = String(req.body?.status || '') as EnquiryStatus;
    if (!allowed.includes(status)) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }
    const store = readStore();
    const idx = store.enquiries.findIndex((e) => e.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }
    store.enquiries[idx].status = status;
    store.enquiries[idx].updatedAt = new Date().toISOString();
    writeStore(store);
    res.json({ enquiry: store.enquiries[idx] });
  });

  app.post('/api/admin/products', requireAdmin, (req, res) => {
    const { sectorSlug, subcategorySlug, name, shortDescription, description, image } = req.body || {};
    const cleanName = String(name || '').trim().slice(0, 120);
    const cleanSector = String(sectorSlug || '').trim();
    const cleanSub = String(subcategorySlug || '').trim();
    const cleanImg = String(image || '').trim();

    if (!cleanName || !cleanSector || !cleanSub) {
      res.status(400).json({ error: 'Sector, subcategory, and product name are required.' });
      return;
    }

    const merged = getMergedCatalog();
    const sector = merged.sectors.find((s) => s.slug === cleanSector);
    const sub = sector?.subcategories.find((sc) => sc.slug === cleanSub);
    if (!sector || !sub) {
      res.status(404).json({ error: 'Target sector or subcategory was not found.' });
      return;
    }

    const resolvedImage = cleanImg && isSafeAssetUrl(cleanImg) ? cleanImg : sub.image;
    const slug = slugify(cleanName);
    if (sub.products.some((p) => p.slug === slug)) {
      res.status(409).json({ error: 'A product with this name already exists in this subcategory.' });
      return;
    }

    const newProduct = {
      slug,
      name: cleanName,
      sectorSlug: cleanSector,
      subcategorySlug: cleanSub,
      shortDescription:
        String(shortDescription || '').trim().slice(0, 260) ||
        `${cleanName} supplied under ${sub.name} for institutional and B2B procurement.`,
      description:
        String(description || '').trim().slice(0, 1200) ||
        `Mansa Enterprises supplies ${cleanName} under our ${sub.name} portfolio (${sector.name}).`,
      image: resolvedImage,
      gallery: [resolvedImage, sector.boardImage],
      brandNote: cleanSector === 'furniture' ? 'TEXON by Mansa Enterprises' : undefined,
    };

    const store = readStore();
    store.customProducts.push(newProduct);
    writeStore(store);
    res.status(201).json({ product: newProduct });
  });

  app.patch('/api/admin/products/:sectorSlug/:subcategorySlug/:productSlug', requireAdmin, (req, res) => {
    const { sectorSlug, subcategorySlug, productSlug } = req.params;
    const key = `${sectorSlug}/${subcategorySlug}/${productSlug}`;
    const updates: Record<string, string> = {};

    if (typeof req.body?.name === 'string' && req.body.name.trim()) {
      updates.name = req.body.name.trim().slice(0, 120);
    }
    if (typeof req.body?.shortDescription === 'string' && req.body.shortDescription.trim()) {
      updates.shortDescription = req.body.shortDescription.trim().slice(0, 260);
    }
    if (typeof req.body?.description === 'string' && req.body.description.trim()) {
      updates.description = req.body.description.trim().slice(0, 1200);
    }
    if (typeof req.body?.image === 'string' && req.body.image.trim()) {
      if (!isSafeAssetUrl(req.body.image.trim())) {
        res.status(400).json({ error: 'Image URL must be a safe local /images/ path or https:// URL.' });
        return;
      }
      updates.image = req.body.image.trim();
    }

    const store = readStore();
    store.productOverrides[key] = { ...(store.productOverrides[key] || {}), ...updates };
    writeStore(store);
    res.json({ ok: true, key, updates });
  });

  app.put('/api/admin/banner', requireAdmin, (req, res) => {
    const headline = String(req.body?.headline || '').trim().slice(0, 120);
    const supportingText = String(req.body?.supportingText || '').trim().slice(0, 260);
    const announcement = String(req.body?.announcement || '').trim().slice(0, 200);
    if (!headline || !supportingText) {
      res.status(400).json({ error: 'Headline and supporting text are required.' });
      return;
    }
    const store = readStore();
    store.banner = { headline, supportingText, announcement };
    writeStore(store);
    res.json({ banner: store.banner });
  });

  // =========================================================================
  // VITE MIDDLEWARE (DEV) OR STATIC DIST (PROD)
  // =========================================================================

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      const indexFile = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        next();
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mansa Enterprises server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
