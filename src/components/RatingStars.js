import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from './Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { formatRating, formatReviewCount } from '../utils/formatters';

export const RatingStars = ({
  rating = 0,
  reviewCount,
  size = 14,
  showCount = true,
  showScore = true,
  style,
}) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.4;
  const emptyStars = Math.max(0, 5 - fullStars - (hasHalfStar ? 1 : 0));

  return (
    <View style={[styles.container, style]}>
      <View style={styles.starsRow}>
        {[...Array(fullStars)].map((_, i) => (
          <Ionicons key={`full-${i}`} name="star" size={size} color={colors.star} />
        ))}
        {hasHalfStar && (
          <Ionicons name="star-half" size={size} color={colors.star} />
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <Ionicons key={`empty-${i}`} name="star-outline" size={size} color={colors.cardBorder} />
        ))}
      </View>

      {showScore && (
        <Text style={[styles.scoreText, { fontSize: size * 0.9 }]}>
          {formatRating(rating)}
        </Text>
      )}

      {showCount && typeof reviewCount === 'number' && (
        <Text style={[styles.countText, { fontSize: size * 0.85 }]}>
          ({formatReviewCount(reviewCount)})
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 4,
  },
  scoreText: {
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    marginRight: 4,
  },
  countText: {
    color: colors.textSecondary,
  },
});
