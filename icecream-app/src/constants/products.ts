import { ImageSourcePropType } from 'react-native';
import { colors } from '../theme/colors';

/**
 * Product catalog (SPEC §3).
 * Images are pre-generated 1024x1024 transparent PNGs; never regenerate.
 */
export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  /** Generated product png. */
  image: ImageSourcePropType;
  /** Per-flavor card tint. */
  cardColors: { bg: string; accent: string };
}

export const PRODUCTS: Product[] = [
  {
    id: 'chocolate',
    name: 'Chocolate',
    subtitle: 'Peanut butter ripple',
    price: 8.0,
    image: require('../assets/generated-products/chocolate.png'),
    cardColors: { bg: '#F6E3D7', accent: '#8A4B2E' },
  },
  {
    id: 'turtle-crossing',
    name: 'Turtle Crossing',
    subtitle: 'Creamy vanilla',
    price: 16.0,
    image: require('../assets/generated-products/vanilla.png'),
    cardColors: { bg: '#FDEBD3', accent: '#E88434' },
  },
  {
    id: 'chocolate-chip',
    name: 'Chocolate Chip',
    subtitle: 'Green peppermint',
    price: 10.0,
    image: require('../assets/generated-products/mint-chocolate.png'),
    cardColors: { bg: '#E0F0E7', accent: '#2E7D5B' },
  },
  {
    id: 'rocky-road',
    name: 'Rocky Road',
    subtitle: 'Fudge Brownie',
    price: 12.0,
    image: require('../assets/generated-products/rocky-road.png'),
    cardColors: { bg: colors.cardPink, accent: colors.burgundy },
  },
  {
    id: 'strawberry',
    name: 'Strawberry',
    subtitle: 'Sweet berry swirl',
    price: 11.0,
    image: require('../assets/generated-products/strawberry.png'),
    cardColors: { bg: '#FBDDE4', accent: '#D14D6B' },
  },
];

export const DESSERT_CUP_IMAGE: ImageSourcePropType = require('../assets/generated-products/dessert-cup.png');
export const AVATAR_IMAGE: ImageSourcePropType = require('../assets/generated-products/avatar.png');

/** Home featured card (SPEC §3 — matches reference). */
export const FEATURED_PRODUCT_ID = 'rocky-road';
/** Detail screen opens on this product by default (matches reference). */
export const DEFAULT_DETAIL_PRODUCT_ID = 'turtle-crossing';

export const productById = (id: string): Product =>
  PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0];

export const productIndexById = (id: string): number => {
  const idx = PRODUCTS.findIndex((p) => p.id === id);
  if (idx >= 0) return idx;
  const fallback = PRODUCTS.findIndex((p) => p.id === DEFAULT_DETAIL_PRODUCT_ID);
  return fallback >= 0 ? fallback : 0;
};
