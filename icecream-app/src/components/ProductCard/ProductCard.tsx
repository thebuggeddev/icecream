import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  FadeInUp,
  SharedValue,
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { Product } from '../../constants/products';
import { colors } from '../../theme/colors';
import { CARD_WIDTH, metrics } from '../../theme/metrics';
import { typography } from '../../theme/typography';
import { GlassCard } from '../GlassCard/GlassCard';
import { ProductImage } from '../ProductImage/ProductImage';
import { PriceTag } from '../PriceTag/PriceTag';
import { IconCircleButton } from '../Buttons/Buttons';
import { CartIcon } from '../icons';

export interface ProductCardProps {
  product: Product;
  /** Horizontal carousel scroll offset (UI-thread shared value). */
  scrollX: SharedValue<number>;
  index: number;
  snapInterval: number;
  /** Card height — defaults to the metrics token, screens may clamp it. */
  height?: number;
  onPress?: (product: Product) => void;
  onAddPress?: (product: Product) => void;
}

/**
 * Home featured card (SPEC §6): GlassCard with two-line 34/800 title,
 * white subtitle pill, rotated (+18deg clockwise) floating product image
 * bleeding off the right and bottom edges, frosted bottom band behind the
 * price bottom-left and a burgundy cart FAB.
 * All scroll motion (rotate, scale, opacity, parallax, tint) is derived
 * from the scrollX shared value — no JS-thread work while scrolling.
 */
export const ProductCard: React.FC<ProductCardProps> = React.memo(
  ({ product, scrollX, index, snapInterval, height = metrics.cardHeight, onPress, onAddPress }) => {
    const imageSize = Math.round(height * 0.82);
    const inputRange = [
      (index - 1) * snapInterval,
      index * snapInterval,
      (index + 1) * snapInterval,
    ];

    const cardStyle = useAnimatedStyle(() => {
      const rotate = interpolate(scrollX.value, inputRange, [4, 0, -4], Extrapolation.CLAMP);
      const scale = interpolate(scrollX.value, inputRange, [0.92, 1, 0.92], Extrapolation.CLAMP);
      const opacity = interpolate(scrollX.value, inputRange, [0.6, 1, 0.6], Extrapolation.CLAMP);
      return {
        opacity,
        transform: [{ rotate: `${rotate}deg` }, { scale }],
      };
    });

    const tintStyle = useAnimatedStyle(() => ({
      opacity: interpolate(scrollX.value, inputRange, [0, 0.85, 0], Extrapolation.CLAMP),
    }));

    const imageStyle = useAnimatedStyle(() => ({
      transform: [
        { translateX: interpolate(scrollX.value, inputRange, [30, 0, -30], Extrapolation.CLAMP) },
      ],
    }));

    const titleStyle = useAnimatedStyle(() => ({
      opacity: interpolate(scrollX.value, inputRange, [0.35, 1, 0.35], Extrapolation.CLAMP),
      transform: [
        { translateY: interpolate(scrollX.value, inputRange, [12, 0, -12], Extrapolation.CLAMP) },
      ],
    }));

    const priceStyle = useAnimatedStyle(() => ({
      opacity: interpolate(scrollX.value, inputRange, [0.1, 1, 0.1], Extrapolation.CLAMP),
    }));

    return (
      <Animated.View
        entering={FadeInUp.delay(120 + index * 70).duration(420)}
        style={[styles.item, { height }, cardStyle]}
      >
        <Pressable onPress={() => onPress?.(product)} style={styles.pressFill}>
          <GlassCard
            style={styles.cardFill}
            bottomBand
            tintLayer={
              <Animated.View
                pointerEvents="none"
                style={[
                  StyleSheet.absoluteFill,
                  { backgroundColor: product.cardColors.bg },
                  tintStyle,
                ]}
              />
            }
          >
            {/* Title + subtitle pill (top-left) */}
            <Animated.View style={[styles.titleBlock, titleStyle]}>
              <Animated.Text style={typography.cardTitle}>
                {product.name.replace(' ', '\n')}
              </Animated.Text>
              <View style={styles.subtitlePill}>
                <Animated.Text style={typography.cardSubtitle}>{product.subtitle}</Animated.Text>
              </View>
            </Animated.View>

            {/* Product image — large, tilted clockwise, bleeding off the
                right edge and past the bottom (clipped by the card) */}
            <ProductImage
              source={product.image}
              size={imageSize}
              baseRotation={18}
              style={[
                styles.image,
                { top: height * 0.5 - imageSize / 2 + height * 0.14 },
                imageStyle,
              ]}
              imageStyle={styles.imageShadow}
            />

            {/* Price (bottom-left) */}
            <Animated.View style={[styles.priceWrap, priceStyle]}>
              <PriceTag value={product.price} variant="plain" />
            </Animated.View>

            {/* Cart FAB (bottom-right inside card) */}
            <IconCircleButton
              icon={<CartIcon size={28} color={colors.white} />}
              size={metrics.fabSize}
              backgroundColor={colors.burgundy}
              halo
              shadow
              onPress={() => onAddPress?.(product)}
              style={styles.fab}
            />
          </GlassCard>
        </Pressable>
      </Animated.View>
    );
  },
);
ProductCard.displayName = 'ProductCard';

const styles = StyleSheet.create({
  item: {
    width: CARD_WIDTH,
    marginRight: metrics.cardGap,
  },
  pressFill: {
    flex: 1,
  },
  cardFill: {
    flex: 1,
  },
  titleBlock: {
    position: 'absolute',
    top: 26,
    left: 26,
    zIndex: 2,
  },
  subtitlePill: {
    marginTop: 12,
    alignSelf: 'flex-start',
    height: 32,
    borderRadius: 16,
    paddingHorizontal: 14,
    backgroundColor: colors.white60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    position: 'absolute',
    right: -44,
    zIndex: 1,
  },
  imageShadow: {
    shadowColor: '#3D0A1E',
    shadowOpacity: 0.3,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 14 },
  },
  priceWrap: {
    position: 'absolute',
    left: 26,
    bottom: 24,
    zIndex: 2,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    zIndex: 3,
  },
});
