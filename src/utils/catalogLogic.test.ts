import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { SECTORS, ALL_SUBCATEGORIES, ALL_PRODUCTS } from '../data/catalog.ts';
import { auditCatalogImageUniqueness } from '../data/imageRegistry.ts';
import { COMPANY } from '../data/company.ts';
import { CERTIFICATIONS } from '../data/certifications.ts';
import { PROJECTS } from '../data/projects.ts';
import {
  findSector,
  findSubcategory,
  findProduct,
  filterProducts,
  getRelatedProducts,
  validateQuoteForm,
  isSafeAssetUrl,
} from './catalogLogic.ts';

function resolveLocalAssetPath(urlPath: string): string {
  if (urlPath.startsWith('/src/assets/')) {
    return path.resolve(process.cwd(), urlPath.slice(1));
  }
  return path.resolve(process.cwd(), 'public', urlPath.replace(/^\//, ''));
}

test('catalog contains all 12 sectors in required order with exact slugs and 136 subcategories', () => {
  assert.equal(SECTORS.length, 12);
  assert.deepEqual(
    SECTORS.map((s) => s.slug),
    [
      'furniture',
      'hospital-medical-surgical',
      'agriculture',
      'rural-development',
      'sports-physical-education',
      'hotel-hospitality',
      'it-electrical-solar',
      'kitchen-utensils',
      'uniform-solutions',
      'office-supplies-stationery-printing',
      'industrial-engineering-utility',
      'packaging-warehousing-material-handling',
    ]
  );

  // Verify exact subcategory counts: 8 + 14 + 12 + 10 + 12 + 12 + 12 + 12 + 8 + 12 + 12 + 12 = 136
  const expectedCounts = [8, 14, 12, 10, 12, 12, 12, 12, 8, 12, 12, 12];
  assert.deepEqual(
    SECTORS.map((s) => s.subcategories.length),
    expectedCounts
  );
  assert.equal(ALL_SUBCATEGORIES.length, 136);
  assert.ok(ALL_PRODUCTS.length > 900, `Expected 900+ products, got ${ALL_PRODUCTS.length}`);
});

test('image uniqueness audit guarantees zero duplicate sector heroes, zero duplicate subcategory images, zero duplicate products per subcategory, and unique file hashes on disk', () => {
  const audit = auditCatalogImageUniqueness(SECTORS);
  assert.deepEqual(audit.duplicateSectorHeroes, []);
  assert.deepEqual(audit.duplicateSubcategoryImages, []);
  assert.deepEqual(audit.heroSubcategoryCollisions, []);
  assert.deepEqual(audit.duplicateProductsWithinSubcategory, []);
  assert.equal(audit.totalUniqueSectorHeroes, 12);
  assert.equal(audit.totalUniqueSubcategoryImages, 136);

  // Verify every referenced asset exists on disk and hero/subcategory images have unique SHA-256 hashes
  const seenHashes = new Map<string, string>();
  const checkUniqueFile = (label: string, urlPath: string) => {
    assert.equal(isSafeAssetUrl(urlPath), true, `Unsafe URL for ${label}: ${urlPath}`);
    const fullPath = resolveLocalAssetPath(urlPath);
    assert.equal(fs.existsSync(fullPath), true, `Missing image file for ${label}: ${fullPath}`);
    const buf = fs.readFileSync(fullPath);
    assert.ok(buf.length > 1000, `Image file too small for ${label}: ${fullPath}`);
    const hash = crypto.createHash('sha256').update(buf).digest('hex');
    const existing = seenHashes.get(hash);
    assert.equal(
      existing,
      undefined,
      `Duplicate file content hash between ${label} (${urlPath}) and ${existing}`
    );
    seenHashes.set(hash, `${label} (${urlPath})`);
  };

  for (const sector of SECTORS) {
    checkUniqueFile(`sector:${sector.slug}`, sector.heroImage);
    const boardPath = resolveLocalAssetPath(sector.boardImage);
    assert.equal(fs.existsSync(boardPath), true, `Missing board image for ${sector.slug}: ${boardPath}`);

    for (const sub of sector.subcategories) {
      checkUniqueFile(`sub:${sector.slug}/${sub.slug}`, sub.image);
      for (const prod of sub.products) {
        const prodPath = resolveLocalAssetPath(prod.image);
        assert.equal(
          fs.existsSync(prodPath),
          true,
          `Missing product image for ${sector.slug}/${sub.slug}/${prod.slug}: ${prodPath}`
        );
      }
    }
  }
});

test('Agriculture sector has 12 distinct subcategory images and rich product-level visual variety', () => {
  const agri = findSector(SECTORS, 'agriculture');
  assert.ok(agri);
  assert.equal(agri.subcategories.length, 12);
  const uniqueSubImages = new Set(agri.subcategories.map((sc) => sc.image));
  assert.equal(uniqueSubImages.size, 12);

  const uniqueProductImages = new Set(agri.subcategories.flatMap((sc) => sc.products.map((p) => p.image)));
  assert.ok(
    uniqueProductImages.size >= 30,
    `Expected at least 30 distinct product images in Agriculture, got ${uniqueProductImages.size}`
  );
});

test('official contact details strictly enforce +91 92962 40972 and official email', () => {
  assert.equal(COMPANY.phoneDisplay, '+91 92962 40972');
  assert.equal(COMPANY.phoneHref, 'tel:+919296240972');
  assert.equal(COMPANY.whatsappHref, 'https://wa.me/919296240972');
  assert.equal(COMPANY.email, 'sales.teammansa@gmail.com');
  assert.equal(COMPANY.furnitureBrand, 'TEXON');
  assert.equal(COMPANY.established, 1987);
  assert.equal(CERTIFICATIONS.length, 11);
  assert.ok(PROJECTS.length >= 10);
});

test('deep product lookup and related products work across existing and newly added sectors', () => {
  const furniture = findSector(SECTORS, 'furniture');
  assert.ok(furniture);

  const school = findSubcategory(SECTORS, 'furniture', 'school-classroom-furniture');
  assert.ok(school);
  assert.equal(school.subcategory.products.length, 5);

  const desk = findProduct(SECTORS, 'furniture', 'school-classroom-furniture', 'student-desks');
  assert.ok(desk);
  assert.equal(desk.product.name, 'Student Desks');

  const office = findProduct(
    SECTORS,
    'office-supplies-stationery-printing',
    'printing-binding-finishing-equipment',
    'paper-shredders'
  );
  assert.ok(office);
  assert.equal(office.product.name, 'Paper Shredders');

  const industrial = findProduct(
    SECTORS,
    'industrial-engineering-utility',
    'welding-fabrication-cutting-equipment',
    'arc-welding-machines'
  );
  assert.ok(industrial);
  assert.equal(industrial.product.name, 'Arc Welding Machines');

  const packaging = findProduct(
    SECTORS,
    'packaging-warehousing-material-handling',
    'warehouse-storage-racking-systems',
    'pallet-racking-systems'
  );
  assert.ok(packaging);
  assert.equal(packaging.product.name, 'Pallet Racking Systems');

  const related = getRelatedProducts(SECTORS, 'furniture', 'school-classroom-furniture', 'student-desks', 4);
  assert.equal(related.length, 4);
  assert.ok(related.every((r) => r.product.slug !== 'student-desks'));
});

test('global product search and multi-facet filtering match accurately across all 12 sectors', () => {
  const autoclaves = filterProducts(SECTORS, { query: 'Autoclave' });
  assert.ok(autoclaves.length >= 1);
  assert.equal(autoclaves[0].product.sectorSlug, 'hospital-medical-surgical');

  const palletRacks = filterProducts(SECTORS, { query: 'Pallet Racking' });
  assert.ok(palletRacks.length >= 1);
  assert.equal(palletRacks[0].product.sectorSlug, 'packaging-warehousing-material-handling');

  const omrSheets = filterProducts(SECTORS, { query: 'OMR Sheets' });
  assert.ok(omrSheets.length >= 1);
  assert.equal(omrSheets[0].product.sectorSlug, 'office-supplies-stationery-printing');

  const onlyHospitality = filterProducts(SECTORS, { sectorSlug: 'hotel-hospitality' });
  assert.ok(onlyHospitality.length > 80);
  assert.ok(onlyHospitality.every((r) => r.product.sectorSlug === 'hotel-hospitality'));

  const subFiltered = filterProducts(SECTORS, {
    sectorSlug: 'furniture',
    subcategorySlug: 'school-classroom-furniture',
  });
  assert.equal(subFiltered.length, 5);
});

test('quote form validation catches missing and malformed inputs', () => {
  const invalid = validateQuoteForm({
    fullName: 'A',
    organization: '',
    email: 'not-an-email',
    phone: '123',
    sector: '',
    productCategory: '',
    productName: '',
    quantity: '',
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.organization);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.sector);
  assert.ok(invalid.errors.message);

  const valid = validateQuoteForm({
    fullName: 'Rajesh Kumar',
    organization: 'District Education Office, Ranchi',
    email: 'procurement@example.org',
    phone: '+91 92962 40972',
    sector: 'Office Supplies, Stationery & Printing',
    productCategory: 'Paper, Notebooks & Writing Pads',
    productName: 'A4 Paper',
    quantity: '500 reams',
    message: 'Need quotation for 500 reams of A4 copier paper for government office supply.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('asset URL safety helper blocks javascript: and traversal schemes', () => {
  assert.equal(isSafeAssetUrl('/images/products/furniture/student-desks.jpg'), true);
  assert.equal(isSafeAssetUrl('/certificates/seal-iso-9001.png'), true);
  assert.equal(isSafeAssetUrl('https://example.com/photo.jpg'), true);
  assert.equal(isSafeAssetUrl('javascript:alert(1)'), false);
  assert.equal(isSafeAssetUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeAssetUrl('/images/../etc/passwd'), false);
});
