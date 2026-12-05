import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { SECTORS, type Sector, type Subcategory, type ProductItem } from '../src/data/catalog.ts';

export type EnquiryStatus = 'new' | 'in_review' | 'quoted' | 'closed';

export interface EnquiryRecord {
  id: string;
  referenceCode: string;
  type: 'quote' | 'contact';
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  sector: string;
  productCategory: string;
  productName: string;
  quantity: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BannerConfig {
  headline: string;
  supportingText: string;
  announcement: string;
}

export interface AdminCredential {
  salt: string;
  hash: string;
  claimedAt: string;
}

export interface StoreData {
  adminCredential: AdminCredential | null;
  enquiries: EnquiryRecord[];
  customSubcategories: Subcategory[];
  customProducts: ProductItem[];
  sectorOverrides: Record<string, Partial<Pick<Sector, 'tagline' | 'description' | 'heroImage'>>>;
  productOverrides: Record<string, Partial<Pick<ProductItem, 'name' | 'shortDescription' | 'description' | 'image'>>>;
  banner: BannerConfig;
}

function resolveWritableDataDir(): string {
  const preferred = path.resolve(process.cwd(), 'runtime-data');
  try {
    if (!fs.existsSync(preferred)) {
      fs.mkdirSync(preferred, { recursive: true });
    }
    fs.accessSync(preferred, fs.constants.W_OK);
    return preferred;
  } catch {
    const fallback = path.resolve(os.tmpdir(), 'mansa-enterprises-data');
    if (!fs.existsSync(fallback)) {
      fs.mkdirSync(fallback, { recursive: true });
    }
    return fallback;
  }
}

const DATA_DIR = resolveWritableDataDir();
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');

const DEFAULT_STORE: StoreData = {
  adminCredential: null,
  enquiries: [],
  customSubcategories: [],
  customProducts: [],
  sectorOverrides: {},
  productOverrides: {},
  banner: {
    headline: 'INTEGRATED MANUFACTURING & SUPPLY SOLUTIONS',
    supportingText: 'Delivering Quality Products, Reliable Supply and Complete Project Solutions Since 1987.',
    announcement: 'ISO 9001:2015 Certified · GeM Registered Supplier (Brand: TEXON) · Serving Institutions Since 1987',
  },
};

function ensureDataDir(): void {
  if (!STORE_PATH.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid store path');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function readStore(): StoreData {
  ensureDataDir();
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(DEFAULT_STORE, null, 2), 'utf8');
    return structuredClone(DEFAULT_STORE);
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      ...structuredClone(DEFAULT_STORE),
      ...parsed,
      banner: { ...DEFAULT_STORE.banner, ...(parsed.banner || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

export function writeStore(data: StoreData): void {
  ensureDataDir();
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

export function getMergedCatalog(): { sectors: Sector[]; banner: BannerConfig } {
  const store = readStore();
  const sectors: Sector[] = SECTORS.map((baseSector) => {
    const sOverride = store.sectorOverrides[baseSector.slug] || {};
    const extraSubs = store.customSubcategories.filter((sub) => sub.sectorSlug === baseSector.slug);
    const allSubs = [...baseSector.subcategories, ...extraSubs].map((sub) => {
      const extraProducts = store.customProducts.filter(
        (p) => p.sectorSlug === baseSector.slug && p.subcategorySlug === sub.slug
      );
      const products = [...sub.products, ...extraProducts].map((prod) => {
        const key = `${baseSector.slug}/${sub.slug}/${prod.slug}`;
        const pOverride = store.productOverrides[key];
        return pOverride ? { ...prod, ...pOverride } : prod;
      });
      return { ...sub, products };
    });
    return {
      ...baseSector,
      ...sOverride,
      subcategories: allSubs,
    };
  });

  return { sectors, banner: store.banner };
}
