import React, { useCallback, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { AppBackground } from '../../components/AppBackground';
import { MiniCartBar } from '../../components/MiniCartBar';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { CategoryChip } from '../../components/CategoryChip/CategoryChip';
import {
  ArrowRightIcon,
  CandyIcon,
  IceCreamConeIcon,
  PopsicleIcon,
} from '../../components/icons';
import {
  AVATAR_IMAGE,
  FEATURED_PRODUCT_ID,
  PRODUCTS,
  Product,
  productIndexById,
} from '../../constants/products';
import { useCart } from '../../hooks/useCart';
import { useHaptics } from '../../hooks/useHaptics';
import { colors } from '../../theme/colors';
import { metrics, SNAP_INTERVAL } from '../../theme/metrics';
import { typography } from '../../theme/typography';

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList<Product>);

/** The carousel opens on the featured flavor (Rocky Road — SPEC §3). */
const FEATURED_INDEX = productIndexById(FEATURED_PRODUCT_ID);

type ChipId = 'all' | 'icecream' | 'popsicle' | 'candy';

/**
 * Home screen (SPEC §6): greeting + avatar, category chips, "Flavor of the
 * week" and the animated horizontal featured-card carousel driven by a
 * scrollX shared value, with the notched MiniCartBar fixed at the bottom.
 */
export const HomeScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { add } = useCart();
  const haptics = useHaptics();

  const scrollX = useSharedValue(FEATURED_INDEX * SNAP_INTERVAL);
  const listRef = useRef<FlatList<Product>>(null);
  const currentIndexRef = useRef(FEATURED_INDEX);
  const [activeChip, setActiveChip] = useState<ChipId>('icecream');

  /** Adaptive card height: never let the card slide under the MiniCartBar. */
  const [cardH, setCardH] = useState(metrics.cardHeight);
  const onCarouselLayout = useCallback(
    (e: LayoutChangeEvent) => {
      const avail = e.nativeEvent.layout.height;
      const maxH = avail - metrics.miniCartHeight - insets.bottom - 12;
      const next = Math.max(240, Math.min(metrics.cardHeight, Math.round(maxH)));
      setCardH((prev) => (prev === next ? prev : next));
    },
    [insets.bottom],
  );

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.value = e.contentOffset.x;
    },
  });

  const openProduct = useCallback(
    (product: Product) => {
      haptics.light();
      router.push(`/product/${product.id}`);
    },
    [router, haptics],
  );

  const addToCart = useCallback(
    (product: Product) => {
      haptics.light();
      add(product.id, 1);
    },
    [add, haptics],
  );

  const selectChip = useCallback(
    (id: ChipId) => {
      setActiveChip(id);
      haptics.light();
    },
    [haptics],
  );

  const scrollNext = useCallback(() => {
    haptics.light();
    const next = (currentIndexRef.current + 1) % PRODUCTS.length;
    listRef.current?.scrollToOffset({ offset: next * SNAP_INTERVAL, animated: true });
  }, [haptics]);

  const onMomentumScrollEnd = useCallback(
    (e: { nativeEvent: { contentOffset: { x: number } } }) => {
      currentIndexRef.current = Math.round(e.nativeEvent.contentOffset.x / SNAP_INTERVAL);
    },
    [],
  );

  const renderItem = useCallback(
    ({ item, index }: { item: Product; index: number }) => (
      <ProductCard
        product={item}
        scrollX={scrollX}
        index={index}
        snapInterval={SNAP_INTERVAL}
        height={cardH}
        onPress={openProduct}
        onAddPress={addToCart}
      />
    ),
    [scrollX, cardH, openProduct, addToCart],
  );

  const keyExtractor = useCallback((item: Product) => item.id, []);

  const getItemLayout = useCallback(
    (_: ArrayLike<Product> | null | undefined, index: number) => ({
      length: SNAP_INTERVAL,
      offset: SNAP_INTERVAL * index,
      index,
    }),
    [],
  );

  return (
    <AppBackground>
      <View style={[styles.root, { paddingTop: insets.top + 10 }]}>
        {/* Header: greeting + avatar */}
        <Animated.View entering={FadeInDown.duration(420)} style={styles.headerRow}>
          <Text style={typography.greeting}>
            {'Better '}
            <Text style={typography.greetingBold}>Ice cream</Text>
            {'\nbetter planet'}
          </Text>
          <View style={styles.avatarCircle}>
            <Image source={AVATAR_IMAGE} style={styles.avatar} resizeMode="cover" fadeDuration={0} />
          </View>
        </Animated.View>

        {/* Category chips */}
        <Animated.View entering={FadeInDown.delay(80).duration(420)} style={styles.chipsRow}>
          <CategoryChip
            label="All"
            variant="text"
            active={activeChip === 'all'}
            onPress={() => selectChip('all')}
          />
          <CategoryChip
            label="Ice-Cream"
            variant="iconLabel"
            icon={<IceCreamConeIcon size={22} color={colors.text} />}
            active={activeChip === 'icecream'}
            onPress={() => selectChip('icecream')}
          />
          <CategoryChip
            variant="icon"
            icon={<PopsicleIcon size={24} color={colors.chipIconInactive} />}
            active={activeChip === 'popsicle'}
            onPress={() => selectChip('popsicle')}
          />
          <CategoryChip
            variant="icon"
            icon={<CandyIcon size={24} color={colors.chipIconInactive} />}
            active={activeChip === 'candy'}
            onPress={() => selectChip('candy')}
          />
        </Animated.View>

        {/* Section label + arrow */}
        <Animated.View entering={FadeInDown.delay(140).duration(420)} style={styles.sectionRow}>
          <Text style={typography.sectionTitle}>Flavor of the week</Text>
          <Pressable onPress={scrollNext} hitSlop={10} style={styles.arrowButton}>
            <ArrowRightIcon size={26} color={colors.text} strokeWidth={1.6} />
          </Pressable>
        </Animated.View>

        {/* Featured carousel */}
        <View style={styles.carouselWrap} onLayout={onCarouselLayout}>
          <AnimatedFlatList
            ref={listRef}
            data={PRODUCTS}
            horizontal
            initialScrollIndex={FEATURED_INDEX}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            getItemLayout={getItemLayout}
            onScroll={onScroll}
            scrollEventThrottle={16}
            onMomentumScrollEnd={onMomentumScrollEnd}
            snapToInterval={SNAP_INTERVAL}
            decelerationRate="fast"
            disableIntervalMomentum
            showsHorizontalScrollIndicator={false}
            windowSize={3}
            initialNumToRender={3}
            contentContainerStyle={styles.listContent}
            style={[styles.list, { height: cardH + 40 }]}
          />
        </View>
      </View>

      <MiniCartBar onPress={() => router.push('/cart')} />
    </AppBackground>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: metrics.paddingHome,
  },
  avatarCircle: {
    width: metrics.avatarSize,
    height: metrics.avatarSize,
    borderRadius: metrics.avatarSize / 2,
    backgroundColor: colors.avatarBg,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  avatar: {
    width: metrics.avatarSize,
    height: metrics.avatarSize,
  },
  chipsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: metrics.paddingHome,
    marginTop: 24,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: metrics.paddingHome,
    marginTop: 28,
  },
  arrowButton: {
    width: metrics.arrowButton,
    height: metrics.arrowButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carouselWrap: {
    flex: 1,
    marginTop: 16,
  },
  list: {
    flexGrow: 0,
  },
  listContent: {
    paddingLeft: metrics.paddingHome,
    paddingRight: metrics.paddingHome - metrics.cardGap,
    alignItems: 'center',
  },
});
