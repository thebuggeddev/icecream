import { StyleSheet, TextStyle } from 'react-native';
import { colors } from './colors';
import { font } from './fonts';

/**
 * Typography scale (SPEC §2). Every style bundles family, weight, size,
 * line-height and color so call-sites stay declarative.
 */
export const typography = StyleSheet.create({
  /** "Better Ice cream / better planet" — 30/36 mixed weight. */
  greeting: {
    ...font('400'),
    fontSize: 30,
    lineHeight: 36,
    color: colors.text,
  } as TextStyle,
  greetingBold: {
    ...font('800'),
    fontSize: 30,
    lineHeight: 36,
    color: colors.text,
  } as TextStyle,

  /** "Flavor of the week" — 18 / 500. */
  sectionTitle: { ...font('500'), fontSize: 18, lineHeight: 24, color: colors.text } as TextStyle,

  /** Product name on home card ("Rocky Road") — 34 / 800, two lines. */
  cardTitle: { ...font('800'), fontSize: 34, lineHeight: 38, color: colors.text } as TextStyle,
  /** Subtitle pill text ("Fudge Brownie") — 14 / 500. */
  cardSubtitle: { ...font('500'), fontSize: 14, lineHeight: 18, color: colors.text } as TextStyle,
  /** Price on card ("$ 12.00") — 18 / 800. */
  cardPrice: { ...font('800'), fontSize: 18, lineHeight: 24, color: colors.text } as TextStyle,

  /** Detail header title — 22 / 600, centered. */
  detailTitle: { ...font('600'), fontSize: 22, lineHeight: 28, color: colors.text } as TextStyle,
  /** Quantity ("02") — 44 / 800. */
  quantity: { ...font('800'), fontSize: 44, lineHeight: 52, color: colors.text } as TextStyle,
  /** Detail price pill ("$16.00") — 18 / 700 on cream. */
  pricePill: { ...font('700'), fontSize: 18, lineHeight: 24, color: colors.text } as TextStyle,
  /** "Add To Cart" — 18 / 600, white. */
  addToCart: { ...font('600'), fontSize: 18, lineHeight: 24, color: colors.white } as TextStyle,

  /** Cart header "Cart" — 24 / 700. */
  cartHeader: { ...font('700'), fontSize: 24, lineHeight: 30, color: colors.text } as TextStyle,
  /** Cream circle badge — 16 / 700. */
  badge: { ...font('700'), fontSize: 16, lineHeight: 20, color: colors.text } as TextStyle,
  /** Cart row name — 17 / 600 white. */
  cartRowName: { ...font('600'), fontSize: 17, lineHeight: 22, color: colors.white } as TextStyle,
  /** Cart row subtitle — 13 / 400 muted pink-white. */
  cartRowSubtitle: {
    ...font('400'),
    fontSize: 13,
    lineHeight: 18,
    color: colors.onDarkMuted,
  } as TextStyle,
  /** Cart row price pill — 15 / 600. */
  cartRowPrice: { ...font('600'), fontSize: 15, lineHeight: 20, color: colors.text } as TextStyle,

  /** Summary labels — 16 / 500; values — 16 / 700. */
  summaryLabel: { ...font('500'), fontSize: 16, lineHeight: 22, color: colors.text } as TextStyle,
  summaryValue: { ...font('700'), fontSize: 16, lineHeight: 22, color: colors.text } as TextStyle,
  /** "USD 38.00" — 24 / 800. */
  summaryTotal: { ...font('800'), fontSize: 24, lineHeight: 30, color: colors.text } as TextStyle,
  /** "Make Payment" — 18 / 700. */
  makePayment: { ...font('700'), fontSize: 18, lineHeight: 24, color: colors.text } as TextStyle,

  /** Mini cart: "Cart" 17 / 700 white; "2 Items" 13 muted. */
  miniCartTitle: { ...font('700'), fontSize: 17, lineHeight: 22, color: colors.white } as TextStyle,
  miniCartSubtitle: {
    ...font('400'),
    fontSize: 13,
    lineHeight: 18,
    color: colors.onDarkFaint,
  } as TextStyle,

  /** Category chip label — 15 / 500. */
  chip: { ...font('500'), fontSize: 15, lineHeight: 20, color: colors.text } as TextStyle,
  /** Small muted label. */
  caption: { ...font('400'), fontSize: 13, lineHeight: 18, color: colors.textMuted } as TextStyle,
});

export type TypographyToken = keyof typeof typography;
