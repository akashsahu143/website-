import { SECTORS_PART_1, type Sector, type Subcategory, type ProductItem } from './sectorsPart1.ts';
import { SECTORS_PART_2 } from './sectorsPart2.ts';
import { SECTORS_PART_3 } from './sectorsPart3.ts';

export type { Sector, Subcategory, ProductItem };

export const SECTORS: Sector[] = [...SECTORS_PART_1, ...SECTORS_PART_2, ...SECTORS_PART_3];

export const ALL_SUBCATEGORIES: Subcategory[] = SECTORS.flatMap((s) => s.subcategories);

export const ALL_PRODUCTS: ProductItem[] = ALL_SUBCATEGORIES.flatMap((sc) => sc.products);

export const FEATURED_PRODUCT_KEYS: Array<[string, string, string]> = [
  ['furniture', 'school-classroom-furniture', 'student-desks'],
  ['hospital-medical-surgical', 'patient-monitoring-equipment', 'multiparameter-monitors'],
  ['agriculture', 'agricultural-machinery-equipment', 'tractors'],
  ['it-electrical-solar', 'solar-power-generation-systems', 'solar-panels'],
  ['kitchen-utensils', 'stainless-steel-kitchen-utensils', 'stainless-steel-plates'],
  ['office-supplies-stationery-printing', 'printing-binding-finishing-equipment', 'paper-shredders'],
  ['industrial-engineering-utility', 'welding-fabrication-cutting-equipment', 'arc-welding-machines'],
  ['packaging-warehousing-material-handling', 'warehouse-storage-racking-systems', 'pallet-racking-systems'],
];
