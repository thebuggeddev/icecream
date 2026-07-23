import React, { createContext, use, useCallback, useMemo, useReducer } from 'react';
import { CartLine } from '../types';
import { PRODUCTS, productById } from '../constants/products';

/**
 * Cart store (SPEC §3) — React Context + reducer.
 * Pre-seeded so the Cart screen matches the reference (badge = totalCount = 3).
 */

export interface CartState {
  items: CartLine[];
}

export type CartAction =
  | { type: 'add'; productId: string; qty?: number }
  | { type: 'remove'; productId: string }
  | { type: 'setQty'; productId: string; qty: number }
  | { type: 'clear' };

export const DELIVERY_CHARGE = 4.44;

/** 1x Chocolate + 1x Turtle Crossing + 1x Chocolate Chip (SPEC §3 final rule). */
const SEED_ITEMS: CartLine[] = [
  { productId: 'chocolate', qty: 1 },
  { productId: 'turtle-crossing', qty: 1 },
  { productId: 'chocolate-chip', qty: 1 },
];

const initialState: CartState = { items: SEED_ITEMS };

const clampQty = (qty: number): number => Math.max(0, Math.min(99, Math.round(qty)));

export const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'add': {
      const qty = clampQty(action.qty ?? 1);
      if (qty <= 0) return state;
      const existing = state.items.find((i) => i.productId === action.productId);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.productId === action.productId ? { ...i, qty: clampQty(i.qty + qty) } : i,
          ),
        };
      }
      return { items: [...state.items, { productId: action.productId, qty }] };
    }
    case 'remove':
      return { items: state.items.filter((i) => i.productId !== action.productId) };
    case 'setQty': {
      const qty = clampQty(action.qty);
      if (qty <= 0) {
        return { items: state.items.filter((i) => i.productId !== action.productId) };
      }
      return {
        items: state.items.map((i) => (i.productId === action.productId ? { ...i, qty } : i)),
      };
    }
    case 'clear':
      return { items: [] };
    default:
      return state;
  }
};

export interface CartContextValue extends CartState {
  add: (productId: string, qty?: number) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
  /** Derived selectors. */
  totalCount: number;
  subtotal: number;
  deliveryCharge: number;
  total: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const add = useCallback((productId: string, qty?: number) => {
    dispatch({ type: 'add', productId, qty });
  }, []);
  const remove = useCallback((productId: string) => dispatch({ type: 'remove', productId }), []);
  const setQty = useCallback(
    (productId: string, qty: number) => dispatch({ type: 'setQty', productId, qty }),
    [],
  );
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);

  const value = useMemo<CartContextValue>(() => {
    const totalCount = state.items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = state.items.reduce((sum, i) => sum + productById(i.productId).price * i.qty, 0);
    const deliveryCharge = state.items.length > 0 ? DELIVERY_CHARGE : 0;
    return {
      ...state,
      add,
      remove,
      setQty,
      clear,
      totalCount,
      subtotal,
      deliveryCharge,
      total: subtotal + deliveryCharge,
    };
  }, [state, add, remove, setQty, clear]);

  return <CartContext value={value}>{children}</CartContext>;
};

export const useCartStore = (): CartContextValue => {
  const ctx = use(CartContext);
  if (!ctx) {
    throw new Error('useCartStore must be used within a CartProvider');
  }
  return ctx;
};

/** Unique product ids currently in the cart (order preserved). */
export const useCartProductIds = (): string[] =>
  useCartStore().items.map((i) => i.productId);

/** Cart lines joined with full product data. */
export interface EnrichedCartLine extends CartLine {
  product: (typeof PRODUCTS)[number];
  lineTotal: number;
}

export const useCartLines = (): EnrichedCartLine[] => {
  const { items } = useCartStore();
  return useMemo(
    () =>
      items.map((i) => {
        const product = productById(i.productId);
        return { ...i, product, lineTotal: product.price * i.qty };
      }),
    [items],
  );
};
