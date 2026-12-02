import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from './Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { Badge } from './Badge';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 32;

export const BannerCarousel = ({ banners = [], onApplyBanner, style }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / CARD_WIDTH);
    setActiveIndex(index);
  };

  return (
    <View style={[styles.container, style]}>
      <FlatList
        data={banners}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + 12}
        decelerationRate="fast"
        onScroll={handleScroll}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => onApplyBanner && onApplyBanner(item)}
            style={[
              styles.bannerCard,
              { backgroundColor: item.backgroundColor },
            ]}
          >
            <View style={styles.bannerInfo}>
              <Badge
                label={item.badge}
                variant="accent"
                style={styles.badge}
                textStyle={{ color: '#78350F' }}
              />
              <Text style={styles.bannerTitle}>{item.title}</Text>
              <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>

              <View style={styles.codeContainer}>
                <Text style={styles.codeLabel}>Use code: </Text>
                <Text style={styles.codeText}>{item.code}</Text>
              </View>
            </View>

            <View style={styles.iconCircle}>
              <Ionicons name="pricetag" size={28} color={item.backgroundColor} />
            </View>
          </TouchableOpacity>
        )}
      />

      {banners.length > 1 && (
        <View style={styles.pagination}>
          {banners.map((_, index) => (
            <View
              key={`dot-${index}`}
              style={[
                styles.dot,
                activeIndex === index && styles.activeDot,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  listContainer: {
    paddingHorizontal: 16,
  },
  bannerCard: {
    width: CARD_WIDTH,
    borderRadius: 16,
    padding: 18,
    marginRight: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 130,
  },
  bannerInfo: {
    flex: 1,
    paddingRight: 12,
  },
  badge: {
    marginBottom: 8,
  },
  bannerTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.textLight,
  },
  bannerSubtitle: {
    fontSize: typography.sizes.xs,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
    marginBottom: 8,
  },
  codeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  codeLabel: {
    fontSize: 11,
    color: colors.textLight,
  },
  codeText: {
    fontSize: 11,
    fontWeight: typography.weights.bold,
    color: '#FEF08A', // soft yellow
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.cardBorder,
    marginHorizontal: 3,
  },
  activeDot: {
    width: 16,
    backgroundColor: colors.primary,
  },
});
