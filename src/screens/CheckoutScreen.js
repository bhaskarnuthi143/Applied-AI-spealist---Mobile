import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { Ionicons } from '../components/Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { formatCurrency } from '../utils/formatters';
import { Header } from '../components/Header';
import { CustomButton } from '../components/CustomButton';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useUser } from '../context/UserContext';

const DELIVERY_METHODS = [
  {
    id: 'standard',
    title: 'Standard Delivery',
    subtitle: '3 - 5 business days',
    price: 0,
    icon: 'cube-outline',
  },
  {
    id: 'express',
    title: 'Express Priority',
    subtitle: '1 - 2 business days',
    price: 9.99,
    icon: 'flash-outline',
  },
];

const PAYMENT_METHODS = [
  {
    id: 'card',
    title: 'Credit / Debit Card',
    subtitle: 'Visa ending in 4242',
    icon: 'card-outline',
  },
  {
    id: 'apple_pay',
    title: 'Apple Pay',
    subtitle: 'Fast and secure',
    icon: 'logo-apple',
  },
  {
    id: 'cod',
    title: 'Cash on Delivery',
    subtitle: 'Pay upon receiving your books',
    icon: 'cash-outline',
  },
];

export const CheckoutScreen = ({ navigation }) => {
  const { user } = useUser();
  const { cartItems, subtotal, discountAmount, tax, clearCart } = useCart();
  const { placeOrder } = useOrders();

  const [selectedAddressId, setSelectedAddressId] = useState(
    user.savedAddresses.find((a) => a.isDefault)?.id || user.savedAddresses[0]?.id
  );
  const [selectedDelivery, setSelectedDelivery] = useState('standard');
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedAddress =
    user.savedAddresses.find((a) => a.id === selectedAddressId) ||
    user.savedAddresses[0];

  const deliveryOption = DELIVERY_METHODS.find((d) => d.id === selectedDelivery);
  const shippingCost = deliveryOption?.price || 0;
  const finalTotal = subtotal - discountAmount + shippingCost + tax;

  const handlePlaceOrder = () => {
    setIsSubmitting(true);

    setTimeout(() => {
      const order = placeOrder({
        items: cartItems,
        shippingAddress: selectedAddress,
        paymentMethod: PAYMENT_METHODS.find((p) => p.id === selectedPayment)?.title,
        subtotal,
        discountAmount,
        shippingFee: shippingCost,
        tax,
        totalAmount: finalTotal,
      });

      clearCart();
      setIsSubmitting(false);

      navigation.replace('OrderSuccess', {
        orderId: order.id,
        order,
      });
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Checkout" showBack={true} showCart={false} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Step 1: Shipping Address */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionHeaderLeft}>
              <Ionicons name="location-outline" size={20} color={colors.primary} />
              <Text style={styles.sectionTitle}>Shipping Address</Text>
            </View>
          </View>

          {user.savedAddresses.map((addr) => {
            const isSelected = addr.id === selectedAddressId;
            return (
              <TouchableOpacity
                key={addr.id}
                style={[
                  styles.addressCard,
                  isSelected && styles.addressCardSelected,
                ]}
                onPress={() => setSelectedAddressId(addr.id)}
                activeOpacity={0.8}
              >
                <View style={styles.radioCircle}>
                  {isSelected && <View style={styles.radioInnerCircle} />}
                </View>

                <View style={styles.addressInfo}>
                  <View style={styles.addressLabelRow}>
                    <Text style={styles.addressName}>{addr.fullName}</Text>
                    <View style={styles.pillBadge}>
                      <Text style={styles.pillText}>{addr.label}</Text>
                    </View>
                  </View>
                  <Text style={styles.addressStreet}>{addr.street}</Text>
                  <Text style={styles.addressCity}>
                    {addr.city}, {addr.state} {addr.zipCode}
                  </Text>
                  <Text style={styles.addressPhone}>{addr.phone}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Step 2: Delivery Speed */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionHeaderLeft}>
              <Ionicons name="airplane-outline" size={20} color={colors.primary} />
              <Text style={styles.sectionTitle}>Delivery Speed</Text>
            </View>
          </View>

          {DELIVERY_METHODS.map((method) => {
            const isSelected = method.id === selectedDelivery;
            return (
              <TouchableOpacity
                key={method.id}
                style={[
                  styles.optionCard,
                  isSelected && styles.optionCardSelected,
                ]}
                onPress={() => setSelectedDelivery(method.id)}
                activeOpacity={0.8}
              >
                <View style={styles.radioCircle}>
                  {isSelected && <View style={styles.radioInnerCircle} />}
                </View>

                <Ionicons
                  name={method.icon}
                  size={22}
                  color={isSelected ? colors.primary : colors.textSecondary}
                  style={styles.optionIcon}
                />

                <View style={styles.optionDetails}>
                  <Text style={styles.optionTitle}>{method.title}</Text>
                  <Text style={styles.optionSubtitle}>{method.subtitle}</Text>
                </View>

                <Text style={styles.optionPrice}>
                  {method.price === 0 ? 'FREE' : formatCurrency(method.price)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Step 3: Payment Method */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionHeaderLeft}>
              <Ionicons name="card-outline" size={20} color={colors.primary} />
              <Text style={styles.sectionTitle}>Payment Method</Text>
            </View>
          </View>

          {PAYMENT_METHODS.map((pm) => {
            const isSelected = pm.id === selectedPayment;
            return (
              <TouchableOpacity
                key={pm.id}
                style={[
                  styles.optionCard,
                  isSelected && styles.optionCardSelected,
                ]}
                onPress={() => setSelectedPayment(pm.id)}
                activeOpacity={0.8}
              >
                <View style={styles.radioCircle}>
                  {isSelected && <View style={styles.radioInnerCircle} />}
                </View>

                <Ionicons
                  name={pm.icon}
                  size={22}
                  color={isSelected ? colors.primary : colors.textSecondary}
                  style={styles.optionIcon}
                />

                <View style={styles.optionDetails}>
                  <Text style={styles.optionTitle}>{pm.title}</Text>
                  <Text style={styles.optionSubtitle}>{pm.subtitle}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Order Items Preview */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Items ({cartItems.length})</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.previewScroll}>
            {cartItems.map((item) => (
              <View key={item.book.id} style={styles.previewItem}>
                <Image
                  source={{ uri: item.book.coverImage }}
                  style={styles.previewImage}
                  resizeMode="cover"
                />
                <Text style={styles.previewQuantity}>x{item.quantity}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Delivery Instructions / Notes */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Delivery Notes (Optional)</Text>
          <TextInput
            style={styles.notesInput}
            placeholder="e.g. Leave package by the front door..."
            placeholderTextColor={colors.textMuted}
            value={orderNotes}
            onChangeText={setOrderNotes}
            multiline
            numberOfLines={2}
          />
        </View>

        {/* Final Price Breakdown */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryVal}>{formatCurrency(subtotal)}</Text>
          </View>
          {discountAmount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.success }]}>Discount Savings</Text>
              <Text style={[styles.summaryVal, { color: colors.success }]}>
                -{formatCurrency(discountAmount)}
              </Text>
            </View>
          )}
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Shipping</Text>
            <Text style={styles.summaryVal}>
              {shippingCost === 0 ? 'FREE' : formatCurrency(shippingCost)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax (8%)</Text>
            <Text style={styles.summaryVal}>{formatCurrency(tax)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Grand Total</Text>
            <Text style={styles.totalVal}>{formatCurrency(finalTotal)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Place Order Sticky Bottom */}
      <View style={styles.footerContainer}>
        <CustomButton
          title={isSubmitting ? 'Processing Order...' : `Pay ${formatCurrency(finalTotal)}`}
          icon="shield-checkmark-outline"
          loading={isSubmitting}
          size="large"
          onPress={handlePlaceOrder}
        />
      </View>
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
  sectionCard: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  addressCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 10,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1.5,
    borderColor: 'transparent',
    marginBottom: 8,
  },
  addressCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
    marginRight: 12,
  },
  radioInnerCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  addressInfo: {
    flex: 1,
  },
  addressLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  addressName: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  pillBadge: {
    backgroundColor: colors.cardBorder,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
  },
  pillText: {
    fontSize: 10,
    color: colors.textSecondary,
    fontWeight: typography.weights.semiBold,
  },
  addressStreet: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  addressCity: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
  },
  addressPhone: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    marginTop: 4,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1.5,
    borderColor: 'transparent',
    marginBottom: 8,
  },
  optionCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  optionIcon: {
    marginRight: 10,
  },
  optionDetails: {
    flex: 1,
  },
  optionTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  optionSubtitle: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 1,
  },
  optionPrice: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  previewScroll: {
    marginTop: 10,
  },
  previewItem: {
    marginRight: 10,
    position: 'relative',
  },
  previewImage: {
    width: 50,
    height: 70,
    borderRadius: 6,
    backgroundColor: colors.surfaceAlt,
  },
  previewQuantity: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: colors.primary,
    color: colors.textLight,
    fontSize: 10,
    fontWeight: typography.weights.bold,
    paddingHorizontal: 4,
    borderRadius: 4,
    overflow: 'hidden',
  },
  notesInput: {
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: 8,
    padding: 10,
    marginTop: 8,
    fontSize: typography.sizes.sm,
    color: colors.textPrimary,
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
    paddingVertical: 5,
  },
  summaryLabel: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  summaryVal: {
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
  },
  totalLabel: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  totalVal: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
  },
});
