import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors } from '../../theme/colors';
import { metrics } from '../../theme/metrics';

/**
 * White -> pink diagonal overlay, corner-to-corner (top-left -> bottom-right).
 * CSS angle for a corner-exact axis on the ~298x400 home card:
 * 90 + atan2(400, 298) ≈ 143deg (135deg would only be exact on a square).
 */
const GLASS_OVERLAY_IMAGE =
  `linear-gradient(${Math.round(90 + (Math.atan2(400, 298) * 180) / Math.PI)}deg, rgba(255,255,255,0.65), rgba(251,224,230,0.35))`;
/** Bottom band feather: transparent -> soft pink (top -> bottom == 180deg). */
const BOTTOM_BAND_IMAGE =
  'linear-gradient(180deg, rgba(255,255,255,0), rgba(252,240,242,0.85))';

export interface GlassCardProps {
  style?: StyleProp<ViewStyle>;
  /** Optional layer painted above the glass gradient (e.g. animated flavor tint). */
  tintLayer?: React.ReactNode;
  /**
   * Heavier frosted strip across the card bottom (SPEC §5): ~90pt tall,
   * bottom-anchored BlurView + white->pink feathered gradient. Clipped to
   * the card radius; sits above the product image (zIndex 1) and below
   * the price / FAB content (zIndex >= 2).
   */
  bottomBand?: boolean;
  children?: React.ReactNode;
}

/**
 * Soft pink glass card (SPEC §5): BlurView intensity 40 tint "light" +
 * white -> pink overlay gradient + 1px white border, radius 36, soft
 * #B76E79 shadow. Shadow lives on the outer wrapper so `overflow: hidden`
 * on the glass body doesn't clip it.
 */
export const GlassCard: React.FC<GlassCardProps> = React.memo(
  ({ style, tintLayer, bottomBand = false, children }) => (
    <View style={[styles.shadow, style]}>
      <View style={styles.glass}>
        <BlurView intensity={40} tint="light" style={StyleSheet.absoluteFill} />
        <View
          style={[
            StyleSheet.absoluteFill,
            { experimental_backgroundImage: GLASS_OVERLAY_IMAGE },
          ]}
        />
        {tintLayer}
        {bottomBand && (
          <View pointerEvents="none" style={styles.bottomBand}>
            <BlurView intensity={55} tint="light" style={StyleSheet.absoluteFill} />
            <View
              style={[
                StyleSheet.absoluteFill,
                { experimental_backgroundImage: BOTTOM_BAND_IMAGE },
              ]}
            />
          </View>
        )}
        {children}
      </View>
    </View>
  ),
);
GlassCard.displayName = 'GlassCard';

const styles = StyleSheet.create({
  shadow: {
    borderRadius: metrics.radiusCard,
    shadowColor: colors.glassShadow,
    shadowOpacity: 0.18,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 16 },
    elevation: 10,
  },
  glass: {
    flex: 1,
    borderRadius: metrics.radiusCard,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(251,224,230,0.28)',
  },
  bottomBand: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 90,
    overflow: 'hidden',
    zIndex: 2,
  },
});
