import type { ProductDoc } from '../types/docs';
import { kofiProduct } from './kofiDocs';

/**
 * Central product documentation registry for yummy-clouds.
 * Add future products here (e.g. importing from `./nextProductDocs`) and
 * they will automatically appear in the Products directory, product switcher,
 * search index, and documentation page route (`#/docs/<id>`).
 */
export const PRODUCTS: ProductDoc[] = [kofiProduct];

export const DEFAULT_PRODUCT_ID = PRODUCTS[0].id;

export function getProductById(id: string): ProductDoc | undefined {
  return PRODUCTS.find((product) => product.id === id);
}
