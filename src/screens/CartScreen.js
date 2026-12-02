import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '../components/Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { formatCurrency } from '../utils/formatters';
import { Header } from '../components/Header';
import { CartItem } from '../components/CartItem';
import { CustomButton } from '../components/CustomButton';
import { EmptyState } from '../components/EmptyState';
import { useCart } from '../context/CartContext';

export const CartScreen = ({ navigation }) => {
  const {
    cartItems,
    itemCount,
    subtotal,
    discountAmount,
    shippingFee,
    tax,
    total,
    appliedCoupon,
    couponError,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput);
    if (success) {
      setCouponInput('');
    }
  };

  const handleClearCart = () => {
    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all books from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear All', style: 'destructive', onPress: clearCart },
      ]
    );
  };

  const freeShippingThreshold = 35;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(1, subtotal / freeShippingThreshold);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title={`My Cart (${itemCount})`}
        showBack={true}
        showCart={false}
        rightAction={
          cartItems.length > 0 ? (
            <TouchableOpacity onPress={handleClearCart} style={styles.clearBtn}>
              <Text style={styles.clearBtnText}>Clear</Text>
            </TouchableOpacity>
          ) : null
        }
      />

      {cartItems.length === 0 ? (
        <EmptyState
          icon="cart-outline"
          title="Your Cart is Empty"
          message="Looks like you haven't added any books to your cart yet. Explore our bestsellers!"
          buttonText="Browse Books"
          onButtonPress={() => navigation.navigate('Home')}
        />
      ) : (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Free Shipping Tracker */}
            <View style={styles.shippingTrackerCard}>
              <View style={styles.trackerRow}>
                <Ionicons
                  name={amountToFreeShipping === 0 ? 'checkmark-circle' : 'cube-outline'}
                  size={20}
                  color={amountToFreeShipping === 0 ? colors.success : colors.primary}
                />
                <Text style={styles.trackerText}>
                  {amountToFreeShipping === 0
                    ? '🎉 You unlocked FREE Delivery!'
                    : `Add ${formatCurrency(amountToFreeShipping)} more for FREE Delivery`}
                </Text>
              </View>
              <View style={styles.progressBarBg}>
                <View
                  style={[
                    styles.progressBarFill,
                    {
                      width: `${freeShippingProgress * 100}%`,
                      backgroundColor:
                        amountToFreeShipping === 0 ? colors.success : colors.primary,
                    },
                  ]}
                />
              </View>
            </View>

            {/* Cart Items List */}
            <View style={styles.itemsListSection}>
              {cartItems.map((item) => (
                <CartItem
                  key={item.book.id}
                  item={item}
                  onIncrement={() => updateQuantity(item.book.id, item.quantity + 1)}
                  onDecrement={() => updateQuantity(item.book.id, item.quantity - 1)}
                  onRemove={() => removeFromCart(item.book.id)}
                  onPressItem={() =>
                    navigation.navigate('BookDetail', {
                      bookId: item.book.id,
                      book: item.book,
                    })
                  }
                />
              ))}
            </View>

            {/* Coupon / Promo Box */}
            <View style={styles.couponSection}>
              <Text style={styles.sectionHeader}>Promo / Discount Code</Text>

              {appliedCoupon ? (
                <View style={styles.appliedCouponCard}>
                  <View style={styles.appliedLeft}>
                    <Ionicons name="pricetag" size={18} color={colors.success} />
                    <View style={styles.appliedInfo}>
                      <Text style={styles.appliedCode}>{appliedCoupon.code}</Text>
                      <Text style={styles.appliedDesc}>
                        {appliedCoupon.description} (-{formatCurrency(discountAmount)})
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={removeCoupon} style={styles.removeCouponBtn}>
                    <Ionicons name="close-circle" size={20} color={colors.danger} />
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.couponInputWrapper}>
                  <TextInput
                    style={styles.couponInput}
                    placeholder="Enter code (e.g. SPRING30, DEV20)"
                    placeholderTextColor={colors.textMuted}
                    value={couponInput}
                    onChangeText={setCouponInput}
                    autoCapitalize="characters"
                  />
                  <CustomButton
                    title="Apply"
                    size="small"
                    onPress={handleApplyCoupon}
                    style={styles.applyBtn}
                  />
                </View>
              )}

              {couponError && (
                <Text style={styles.couponErrorText}>{couponError}</Text>
              )}
            </View>

            {/* Price Breakdown / Order Summary */}
            <View style={styles.summaryCard}>
              <Text style={styles.sectionHeader}>Order Summary</Text>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal ({itemCount} items)</Text>
                <Text style={styles.summaryValue}>{formatCurrency(subtotal)}</Text>
              </View>

              {discountAmount > 0 && (
                <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: colors.success }]}>
                    Discount ({appliedCoupon?.code})
                  </Text>
                  <Text style={[styles.summaryValue, { color: colors.success }]}>
                    -{formatCurrency(discountAmount)}
                  </Text>
                </View>
              )}

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery Fee</Text>
                <Text style={styles.summaryValue}>
                  {shippingFee === 0 ? (
                    <Text style={{ color: colors.success, fontWeight: 'bold' }}>FREE</Text>
                  ) : (
                    formatCurrency(shippingFee)
                  )}
                </Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Estimated Tax (8%)</Text>
                <Text style={styles.summaryValue}>{formatCurrency(tax)}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
              </View>
            </View>
          </ScrollView>

          {/* Sticky Checkout Footer */}
          <View style={styles.checkoutFooter}>
            <View style={styles.checkoutTotalInfo}>
              <Text style={styles.footerTotalLabel}>Total Amount</Text>
              <Text style={styles.footerTotalValue}>{formatCurrency(total)}</Text>
            </View>

            <CustomButton
              title="Proceed to Checkout"
              icon="lock-closed-outline"
              iconPosition="right"
              variant="primary"
              size="large"
              style={styles.checkoutButton}
              onPress={() => navigation.navigate('Checkout')}
            />
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 110,
  },
  clearBtn: {
    padding: 6,
  },
  clearBtnText: {
    color: colors.danger,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold,
  },
  shippingTrackerCard: {
    backgroundColor: colors.surface,
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  trackerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  trackerText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold,
    color: colors.textPrimary,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  itemsListSection: {
    marginBottom: 16,
  },
  couponSection: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  sectionHeader: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    marginBottom: 12,
  },
  couponInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  couponInput: {
    flex: 1,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
    fontSize: typography.sizes.sm,
    color: colors.textPrimary,
  },
  applyBtn: {
    minWidth: 80,
  },
  appliedCouponCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.successLight,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  appliedLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  appliedInfo: {},
  appliedCode: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.success,
  },
  appliedDesc: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  removeCouponBtn: {
    padding: 4,
  },
  couponErrorText: {
    fontSize: 11,
    color: colors.danger,
    marginTop: 6,
  },
  summaryCard: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  summaryLabel: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  summaryValue: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    color: colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.cardBorder,
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  totalLabel: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  totalValue: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  checkoutFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.08,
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
  checkoutTotalInfo: {
    marginRight: 16,
  },
  footerTotalLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    textTransform: 'uppercase',
  },
  footerTotalValue: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  checkoutButton: {
    flex: 1,
  },
});
