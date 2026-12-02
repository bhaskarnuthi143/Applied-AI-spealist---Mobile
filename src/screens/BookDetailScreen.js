import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Share,
  Platform,
} from 'react-native';
import { Ionicons, Feather } from '../components/Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { books } from '../data/booksData';
import { formatCurrency, formatDate } from '../utils/formatters';
import { RatingStars } from '../components/RatingStars';
import { Badge } from '../components/Badge';
import { CustomButton } from '../components/CustomButton';
import { HorizontalBookList } from '../components/HorizontalBookList';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

export const BookDetailScreen = ({ route, navigation }) => {
  const { bookId } = route.params;
  const book = books.find((b) => b.id === bookId) || route.params.book;

  const [quantity, setQuantity] = useState(1);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const isFavorite = isInWishlist(book.id);

  const relatedBooks = books
    .filter((b) => b.category === book.category && b.id !== book.id)
    .slice(0, 5);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out "${book.title}" by ${book.author} on BookStore!`,
        title: book.title,
      });
    } catch {
      // share dismissed
    }
  };

  const handleAddToCart = () => {
    addToCart(book, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(book, quantity);
    navigation.navigate('Checkout');
  };

  const savings = book.originalPrice
    ? (book.originalPrice - book.price) * quantity
    : 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Navigation Bar */}
      <View style={styles.navBar}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.navButton}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>

        <View style={styles.navActions}>
          <TouchableOpacity
            onPress={handleShare}
            style={styles.navButton}
            activeOpacity={0.7}
          >
            <Ionicons name="share-outline" size={22} color={colors.textPrimary} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => toggleWishlist(book)}
            style={styles.navButton}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={22}
              color={isFavorite ? colors.danger : colors.textPrimary}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Cart')}
            style={styles.navButton}
            activeOpacity={0.7}
          >
            <Ionicons name="cart-outline" size={22} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Book Cover Hero */}
        <View style={styles.coverWrapper}>
          <View style={styles.coverShadow}>
            <Image
              source={{ uri: book.coverImage }}
              style={styles.coverImage}
              resizeMode="cover"
            />
          </View>
        </View>

        {/* Book Details Container */}
        <View style={styles.detailsCard}>
          <View style={styles.categoryRow}>
            <Badge
              label={book.category.replace('_', ' ')}
              variant="primary"
            />
            {book.isBestseller && (
              <Badge
                label="Bestseller"
                variant="accent"
                style={styles.bestsellerBadge}
              />
            )}
            <View style={styles.stockStatus}>
              <View
                style={[
                  styles.stockDot,
                  { backgroundColor: book.stock > 0 ? colors.success : colors.danger },
                ]}
              />
              <Text style={styles.stockText}>
                {book.stock > 0 ? `In Stock (${book.stock})` : 'Out of Stock'}
              </Text>
            </View>
          </View>

          <Text style={styles.title}>{book.title}</Text>
          <Text style={styles.author}>By {book.author}</Text>

          {/* Rating */}
          <View style={styles.ratingSection}>
            <RatingStars
              rating={book.rating}
              reviewCount={book.reviewCount}
              size={16}
            />
          </View>

          {/* Pricing Box */}
          <View style={styles.priceBox}>
            <View style={styles.priceRow}>
              <Text style={styles.mainPrice}>{formatCurrency(book.price)}</Text>
              {book.originalPrice && book.originalPrice > book.price && (
                <Text style={styles.originalPrice}>
                  {formatCurrency(book.originalPrice)}
                </Text>
              )}
              {book.discountPercent > 0 && (
                <Badge
                  label={`Save ${book.discountPercent}%`}
                  variant="danger"
                  style={styles.discountBadge}
                />
              )}
            </View>
            {savings > 0 && (
              <Text style={styles.savingsText}>
                You save {formatCurrency(savings)} on this purchase!
              </Text>
            )}
          </View>

          {/* Book Metadata Grid */}
          <View style={styles.metaGrid}>
            <View style={styles.metaItem}>
              <Feather name="book-open" size={18} color={colors.primary} />
              <Text style={styles.metaLabel}>Pages</Text>
              <Text style={styles.metaValue}>{book.pages || 'N/A'}</Text>
            </View>
            <View style={styles.metaDivider} />

            <View style={styles.metaItem}>
              <Feather name="globe" size={18} color={colors.primary} />
              <Text style={styles.metaLabel}>Language</Text>
              <Text style={styles.metaValue}>{book.language || 'English'}</Text>
            </View>
            <View style={styles.metaDivider} />

            <View style={styles.metaItem}>
              <Feather name="bookmark" size={18} color={colors.primary} />
              <Text style={styles.metaLabel}>Format</Text>
              <Text style={styles.metaValue}>{book.format || 'Paperback'}</Text>
            </View>
            <View style={styles.metaDivider} />

            <View style={styles.metaItem}>
              <Feather name="calendar" size={18} color={colors.primary} />
              <Text style={styles.metaLabel}>Published</Text>
              <Text style={styles.metaValue}>{book.publicationDate || '2023'}</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeader}>About This Book</Text>
            <Text
              style={styles.descriptionText}
              numberOfLines={isDescriptionExpanded ? undefined : 4}
            >
              {book.description}
            </Text>
            <TouchableOpacity
              onPress={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
              style={styles.expandButton}
            >
              <Text style={styles.expandButtonText}>
                {isDescriptionExpanded ? 'Read Less' : 'Read More'}
              </Text>
              <Ionicons
                name={isDescriptionExpanded ? 'chevron-up' : 'chevron-down'}
                size={14}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Publishing Info */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeader}>Product Details</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Publisher</Text>
              <Text style={styles.detailVal}>{book.publisher || 'Independent'}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>ISBN-13</Text>
              <Text style={styles.detailVal}>{book.isbn || '978-0000000000'}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Free Delivery</Text>
              <Text style={[styles.detailVal, { color: colors.success }]}>
                Eligible on orders over $35
              </Text>
            </View>
          </View>

          {/* Reviews Section */}
          <View style={styles.sectionBlock}>
            <View style={styles.reviewsHeader}>
              <Text style={styles.sectionHeader}>Customer Reviews</Text>
              <Text style={styles.ratingSummary}>
                ⭐ {book.rating} / 5.0 ({book.reviewCount || 0})
              </Text>
            </View>

            {book.reviews && book.reviews.length > 0 ? (
              book.reviews.map((rev) => (
                <View key={rev.id} style={styles.reviewItem}>
                  <View style={styles.reviewHeader}>
                    <Text style={styles.reviewerName}>{rev.userName}</Text>
                    <Text style={styles.reviewDate}>{formatDate(rev.date)}</Text>
                  </View>
                  <RatingStars rating={rev.rating} showScore={false} showCount={false} size={12} />
                  <Text style={styles.reviewComment}>{rev.comment}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.noReviewsText}>
                No reviews yet. Be the first reader to write a review!
              </Text>
            )}
          </View>

          {/* Related Books */}
          {relatedBooks.length > 0 && (
            <View style={styles.relatedSection}>
              <HorizontalBookList
                title="You Might Also Like"
                subtitle="Similar titles in this category"
                books={relatedBooks}
                onBookPress={(item) =>
                  navigation.push('BookDetail', { bookId: item.id, book: item })
                }
              />
            </View>
          )}
        </View>
      </ScrollView>

      {/* Floating Bottom Bar: Quantity & Actions */}
      <View style={styles.bottomBar}>
        <View style={styles.quantityWrapper}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Ionicons name="remove" size={16} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.qtyText}>{quantity}</Text>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQuantity(Math.min(book.stock || 99, quantity + 1))}
          >
            <Ionicons name="add" size={16} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>

        <View style={styles.actionButtons}>
          <CustomButton
            title={addedAnimation ? 'Added!' : 'Add to Cart'}
            icon={addedAnimation ? 'checkmark' : 'cart-outline'}
            variant="outline"
            style={styles.cartButton}
            onPress={handleAddToCart}
          />
          <CustomButton
            title="Buy Now"
            variant="primary"
            style={styles.buyButton}
            onPress={handleBuyNow}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  navBar: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  navButton: {
    padding: 6,
  },
  navActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scrollContent: {
    paddingBottom: 110,
  },
  coverWrapper: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: colors.surfaceAlt,
  },
  coverShadow: {
    width: 170,
    height: 250,
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: '0px 10px 24px rgba(0, 0, 0, 0.2)',
      },
    }),
  },
  coverImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  detailsCard: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -16,
    padding: 20,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  bestsellerBadge: {
    marginLeft: 4,
  },
  stockStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  stockDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  stockText: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    fontWeight: typography.weights.medium,
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    lineHeight: 28,
  },
  author: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: 4,
    marginBottom: 8,
  },
  ratingSection: {
    marginVertical: 4,
  },
  priceBox: {
    backgroundColor: colors.primaryLight,
    padding: 14,
    borderRadius: 12,
    marginVertical: 14,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
  },
  mainPrice: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  originalPrice: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    marginLeft: 'auto',
  },
  savingsText: {
    fontSize: typography.sizes.xs,
    color: colors.success,
    fontWeight: typography.weights.semiBold,
    marginTop: 4,
  },
  metaGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    paddingVertical: 12,
    marginVertical: 10,
  },
  metaItem: {
    alignItems: 'center',
    flex: 1,
  },
  metaDivider: {
    width: 1,
    height: 28,
    backgroundColor: colors.cardBorder,
  },
  metaLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 4,
  },
  metaValue: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    marginTop: 2,
  },
  sectionBlock: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
    paddingTop: 16,
  },
  sectionHeader: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  expandButtonText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold,
    color: colors.primary,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  detailLabel: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  detailVal: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    color: colors.textPrimary,
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  ratingSummary: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    fontWeight: typography.weights.semiBold,
  },
  reviewItem: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  reviewerName: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  reviewDate: {
    fontSize: 10,
    color: colors.textMuted,
  },
  reviewComment: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    marginTop: 6,
    lineHeight: 18,
  },
  noReviewsText: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    fontStyle: 'italic',
  },
  relatedSection: {
    marginTop: 10,
    marginHorizontal: -20,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
      },
      android: {
        elevation: 10,
      },
      web: {
        boxShadow: '0px -3px 8px rgba(0, 0, 0, 0.08)',
      },
    }),
  },
  quantityWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginRight: 10,
    padding: 2,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    paddingHorizontal: 8,
    color: colors.textPrimary,
  },
  actionButtons: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },
  cartButton: {
    flex: 1,
  },
  buyButton: {
    flex: 1,
  },
});
