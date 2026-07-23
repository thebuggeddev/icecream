import { Platform, TextStyle } from 'react-native';

/**
 * Geometric-humanist system font stack (SPEC §2):
 * iOS `Avenir Next`, Android `sans-serif-medium`.
 * Weights 400/500/600/700/800.
 */
export type FontWeight = '400' | '500' | '600' | '700' | '800';

const familyFor = (weight: FontWeight): string | undefined =>
  Platform.select({
    ios: 'Avenir Next',
    android: weight === '400' ? 'sans-serif' : 'sans-serif-medium',
    default: undefined,
  });

/** Compose a text style with the correct family + weight per platform. */
export const font = (weight: FontWeight): Pick<TextStyle, 'fontFamily' | 'fontWeight'> => ({
  fontFamily: familyFor(weight),
  fontWeight: weight,
});

export const fonts = {
  regular: font('400'),
  medium: font('500'),
  semiBold: font('600'),
  bold: font('700'),
  extraBold: font('800'),
} as const;
