/**
 * Currency formatting helpers (SPEC §7).
 */

export interface FormatPriceOptions {
  /** Insert a space after the currency symbol: "$ 12.00" (home card style). */
  space?: boolean;
  /** Zero-pad the integer part to two digits: "$04.44" (delivery charge). */
  pad?: boolean;
}

/** "$16.00" / "$ 12.00" / "$04.44" */
export const formatPrice = (value: number, options: FormatPriceOptions = {}): string => {
  const { space = false, pad = false } = options;
  const fixed = Math.abs(value).toFixed(2);
  const [intPart, decPart] = fixed.split('.');
  const intOut = pad ? intPart.padStart(2, '0') : intPart;
  return `$${space ? ' ' : ''}${intOut}.${decPart}`;
};

/** "USD 38.44" */
export const formatUSD = (value: number): string => `USD ${Math.abs(value).toFixed(2)}`;

/** Zero-padded quantity: 2 -> "02". */
export const formatQty = (qty: number): string => String(Math.max(0, Math.round(qty))).padStart(2, '0');
