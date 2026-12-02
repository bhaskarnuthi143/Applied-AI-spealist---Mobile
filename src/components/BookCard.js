import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from './Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { formatCurrency } from '../utils/formatters';
import { RatingStars } from './RatingStars';
import { Badge } from './Badge';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

export const BookCard = ({
  book,
  onPress,
  variant = 'grid', // 'grid' | 'list'
  style,
}) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const isFavorite = isInWishlist(book.id);

  const handleWishlistPress = (e) => {
    e?.stopPropagation?.();
    toggleWishlist(book);
  };

  const handleAddToCart = (e) => {
    e?.stopPropagation?.();
    addToCart(book, 1);
  };

  if (variant === 'list') {
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        style={[styles.listContainer, style]}
      >
        <Image
          source={{ uri: book.coverImage }}
          style={styles.listImage}
          resizeMode="cover"
        />

        <View style={styles.listContent}>
          <View style={styles.listTopRow}>
            {book.isBestseller ? (
              <Badge label="Bestseller" variant="accent" style={styles.badge} />
            ) : book.discountPercent > 0 ? (
              <Badge label={`-${book.discountPercent}%`} variant="danger" style={styles.badge} />
            ) : null}

            <TouchableOpacity
              onPress={handleWishlistPress}
              style={styles.wishlistBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={20}
                color={isFavorite ? colors.danger : colors.textMuted}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.listTitle} numberOfLines={2}>
            {book.title}
          </Text>

          <Text style={styles.listAuthor} numberOfLines={1}>
            {book.author}
          </Text>

          <RatingStars
            rating={book.rating}
            reviewCount={book.reviewCount}
            size={12}
            style={styles.ratingRow}
          />

          <View style={styles.listBottomRow}>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>{formatCurrency(book.price)}</Text>
              {book.originalPrice && book.originalPrice > book.price && (
                <Text style={styles.originalPrice}>
                  {formatCurrency(book.originalPrice)}
                </Text>
              )}
            </View>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleAddToCart}
              style={styles.addCartBtnSmall}
            >
              <Ionicons name="cart-outline" size={16} color={colors.textLight} />
              <Text style={styles.addCartTextSmall}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  // Grid / Vertical Variant
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.gridContainer, style]}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: book.coverImage }}
          style={styles.gridImage}
          resizeMode="cover"
        />

        <TouchableOpacity
          onPress={handleWishlistPress}
          style={styles.floatingWishlist}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={18}
            color={isFavorite ? colors.danger : colors.textSecondary}
          />
        </TouchableOpacity>

        {book.discountPercent > 0 && (
          <View style={styles.discountTag}>
            <Text style={styles.discountText}>-{book.discountPercent}%</Text>
          </View>
        )}
      </View>

      <View style={styles.gridContent}>
        <Text style={styles.gridTitle} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.gridAuthor} numberOfLines={1}>
          {book.author}
        </Text>

        <RatingStars
          rating={book.rating}
          showCount={false}
          size={11}
          style={styles.gridRating}
        />

        <View style={styles.gridBottomRow}>
          <View>
            <Text style={styles.price}>{formatCurrency(book.price)}</Text>
            {book.originalPrice && book.originalPrice > book.price && (
              <Text style={styles.originalPrice}>
                {formatCurrency(book.originalPrice)}
              </Text>
            )}
          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleAddToCart}
            style={styles.circleAddBtn}
          >
            <Ionicons name="add" size={20} color={colors.textLight} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // Grid Styles
  gridContainer: {
    width: 156,
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.cardBorder,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.05)',
      },
    }),
  },
  imageWrapper: {
    height: 190,
    backgroundColor: colors.surfaceAlt,
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  floatingWishlist: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discountTag: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.danger,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  discountText: {
    color: colors.textLight,
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
  gridContent: {
    padding: 10,
  },
  gridTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    lineHeight: 18,
    minHeight: 36,
  },
  gridAuthor: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  gridRating: {
    marginTop: 4,
    marginBottom: 6,
  },
  gridBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  price: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  originalPrice: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  circleAddBtn: {
    backgroundColor: colors.primary,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // List Styles
  listContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
      web: {
        boxShadow: '0px 1px 4px rgba(0, 0, 0, 0.04)',
      },
    }),
  },
  listImage: {
    width: 90,
    height: 125,
    borderRadius: 8,
    backgroundColor: colors.surfaceAlt,
  },
  listContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  listTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    marginBottom: 4,
  },
  wishlistBtn: {
    padding: 2,
    marginLeft: 'auto',
  },
  listTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    lineHeight: 18,
  },
  listAuthor: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  ratingRow: {
    marginVertical: 4,
  },
  listBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  addCartBtnSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  addCartTextSmall: {
    color: colors.textLight,
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
  },
});
