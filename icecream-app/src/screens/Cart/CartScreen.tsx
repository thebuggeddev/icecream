import React, { useCallback, useState } from 'react';
import {
  Image,
  LayoutChangeEvent,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown, withDelay, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBackground } from '../../components/AppBackground';
import { CartShape } from '../../components/CartShape/CartShape';
import { PriceTag } from '../../components/PriceTag/PriceTag';
import { MakePaymentBar } from '../../components/Buttons/Buttons';
import { DESSERT_CUP_IMAGE } from '../../constants/products';
import { EnrichedCartLine, useCartLines } from '../../services/cartStore';
import { useCart } from '../../hooks/useCart';
import { useHaptics } from '../../hooks/useHaptics';
import { colors } from '../../theme/colors';
import { metrics } from '../../theme/metrics';
import { typography } from '../../theme/typography';
import { formatPrice, formatUSD } from '../../utils/format';

/** MakePaymentBar entrance: slides up 40 -> 0 + fade, delay 300ms (SPEC §6). */
const paymentEnter = () => {
  'worklet';
  return {
    initialValues: { opacity: 0, transform: [{ translateY: 40 }] },
    animations: {
      opacity: withDelay(300, withTiming(1, { duration: 450 })),
      transform: [{ translateY: withDelay(300, withTiming(0, { duration: 450 })) }],
    },
  };
};

const SUMMARY_HEIGHT = 172;
const SUMMARY_DIVIDER_Y = 60;

/** Memoized cart row (SPEC §8): thumbnail circle, name/subtitle, price pill. */
const CartRow: React.FC<{ line: EnrichedCartLine; index: number }> = React.memo(
  ({ line, index }) => (
    <Animated.View
      entering={FadeInDown.delay(index * 80).duration(350)}
      style={styles.row}
    >
      <View style={styles.thumbCircle}>
        <Image
          source={line.product.image}
          style={styles.thumbImage}
          resizeMode="contain"
          fadeDuration={0}
        />
      </View>
      <View style={styles.rowText}>
        <Text style={typography.cartRowName}>{line.product.name}</Text>
        <Text style={typography.cartRowSubtitle}>
          {line.qty > 1 ? `${line.product.subtitle} x ${line.qty}` : line.product.subtitle}
        </Text>
      </View>
      <PriceTag value={line.product.price} variant="light" />
    </Animated.View>
  ),
);
CartRow.displayName = 'CartRow';

/**
 * Cart screen (SPEC §6): header + cream badge, the signature burgundy
 * CartShape container with staggered rows, pink summary CartShape card
 * (bottom notch + divider) with the dessert illustration, and the white
 * MakePaymentBar pinned at the bottom.
 */
export const CartScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { totalCount, deliveryCharge, total } = useCart();
  const lines = useCartLines();
  const haptics = useHaptics();

  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [summarySize, setSummarySize] = useState({ width: 0, height: 0 });

  const onContainerLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setContainerSize((p) => (p.width === width && p.height === height ? p : { width, height }));
  }, []);
  const onSummaryLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSummarySize((p) => (p.width === width && p.height === height ? p : { width, height }));
  }, []);

  const onPay = useCallback(() => haptics.light(), [haptics]);

  return (
    <AppBackground>
      <View style={[styles.root, { paddingTop: insets.top + 8 }]}>
        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={typography.cartHeader}>Cart</Text>
          <View style={styles.badge}>
            <Text style={typography.badge}>{totalCount}</Text>
          </View>
        </View>

        {/* Burgundy container */}
        <View style={styles.container} onLayout={onContainerLayout}>
          <CartShape
            width={containerSize.width}
            height={containerSize.height}
            colors={colors.burgundyGradient}
            cornerRadius={metrics.radiusCartContainer}
            notchDepth={10}
            notchWidth={90}
            squareBottom
          >
            <View style={styles.containerInner}>
              {/* Rows */}
              <ScrollView
                style={styles.rowsScroll}
                contentContainerStyle={styles.rowsContent}
                showsVerticalScrollIndicator={false}
                bounces={false}
              >
                {lines.length === 0 ? (
                  <Text style={styles.emptyText}>Your cart is empty</Text>
                ) : (
                  lines.map((line, i) => <CartRow key={line.productId} line={line} index={i} />)
                )}
              </ScrollView>

              {/* Summary card */}
              <View
                style={[styles.summary, { height: SUMMARY_HEIGHT }]}
                onLayout={onSummaryLayout}
              >
                <CartShape
                  width={summarySize.width}
                  height={summarySize.height}
                  colors={colors.summaryGradient}
                  cornerRadius={metrics.radiusSummary}
                  notchDepth={9}
                  notchWidth={84}
                  bottomNotch
                  divider
                  dividerY={SUMMARY_DIVIDER_Y}
                >
                  <View style={styles.summaryInner}>
                    <View style={styles.summaryRow}>
                      <Text style={typography.summaryLabel}>Delivery charge</Text>
                      <Text style={typography.summaryValue}>
                        {formatPrice(deliveryCharge, { pad: true })}
                      </Text>
                    </View>
                    <View style={styles.summaryTotalBlock}>
                      <Text style={typography.summaryLabel}>Total Amount</Text>
                      <Text style={typography.summaryTotal}>{formatUSD(total)}</Text>
                    </View>
                  </View>
                </CartShape>
                {/* Dessert illustration overlapping the bottom-right edge */}
                <Image
                  source={DESSERT_CUP_IMAGE}
                  style={styles.dessert}
                  resizeMode="contain"
                  fadeDuration={0}
                />
              </View>

              {/* Make Payment */}
              <Animated.View entering={paymentEnter}>
                <MakePaymentBar
                  onPress={onPay}
                  style={[
                    styles.paymentBar,
                    { marginBottom: insets.bottom > 0 ? insets.bottom + 12 : 24 },
                  ]}
                />
              </Animated.View>
            </View>
          </CartShape>
          {/* White handle dash floating above the notch */}
          <View pointerEvents="none" style={styles.handle} />
        </View>
      </View>
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: metrics.paddingCart,
  },
  badge: {
    width: metrics.badgeSize,
    height: metrics.badgeSize,
    borderRadius: metrics.badgeSize / 2,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    marginTop: 34,
  },
  containerInner: {
    flex: 1,
    paddingTop: 40,
  },
  rowsScroll: {
    flex: 1,
  },
  rowsContent: {
    paddingHorizontal: 28,
    gap: metrics.rowGap,
    paddingBottom: 12,
  },
  emptyText: {
    ...typography.cartRowName,
    color: colors.onDarkFaint,
    textAlign: 'center',
    marginTop: 40,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbCircle: {
    width: metrics.cartThumb,
    height: metrics.cartThumb,
    borderRadius: metrics.cartThumb / 2,
    backgroundColor: colors.white12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  thumbImage: {
    width: 54,
    height: 54,
  },
  rowText: {
    flex: 1,
    marginLeft: 18,
    justifyContent: 'center',
  },
  summary: {
    marginHorizontal: 24,
    marginTop: 12,
  },
  summaryInner: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryTotalBlock: {
    marginTop: 30,
  },
  dessert: {
    position: 'absolute',
    right: 8,
    bottom: -14,
    width: 110,
    height: 110,
    transform: [{ rotate: '8deg' }],
  },
  paymentBar: {
    marginHorizontal: 24,
    marginTop: 20,
  },
  handle: {
    position: 'absolute',
    top: -11,
    alignSelf: 'center',
    width: metrics.handleWidth,
    height: metrics.handleHeight,
    borderRadius: metrics.handleHeight / 2,
    backgroundColor: colors.white,
    opacity: 0.85,
  },
});
