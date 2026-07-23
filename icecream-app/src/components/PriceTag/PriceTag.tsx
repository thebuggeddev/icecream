import React from 'react';
import { StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';
import { metrics } from '../../theme/metrics';
import { typography } from '../../theme/typography';
import { formatPrice } from '../../utils/format';

export type PriceTagVariant = 'plain' | 'cream' | 'light';

export interface PriceTagProps {
  value: number;
  /**
   * plain = bare bold text (home card "$ 12.00"),
   * cream = cream pill h40 r20 px24 (detail "$16.00"),
   * light = pink pill h36 px16 r18 (cart row "$8.00").
   */
  variant?: PriceTagVariant;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

/** Pill with formatted price (SPEC §5). */
export const PriceTag: React.FC<PriceTagProps> = React.memo(
  ({ value, variant = 'plain', style, textStyle }) => {
    if (variant === 'plain') {
      return (
        <Text style={[typography.cardPrice, textStyle]}>{formatPrice(value, { space: true })}</Text>
      );
    }
    const isCream = variant === 'cream';
    return (
      <View style={[styles.pill, isCream ? styles.cream : styles.light, style]}>
        <Text style={[isCream ? typography.pricePill : typography.cartRowPrice, textStyle]}>
          {formatPrice(value)}
        </Text>
      </View>
    );
  },
);
PriceTag.displayName = 'PriceTag';

const styles = StyleSheet.create({
  pill: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  cream: {
    height: metrics.pricePillHeight,
    borderRadius: metrics.pricePillHeight / 2,
    paddingHorizontal: metrics.pricePillPaddingH,
    backgroundColor: colors.cream,
  },
  light: {
    height: metrics.rowPricePillHeight,
    borderRadius: metrics.rowPricePillHeight / 2,
    paddingHorizontal: 16,
    backgroundColor: colors.chipActiveBg,
  },
});
