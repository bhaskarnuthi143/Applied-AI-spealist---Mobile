import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Image,
} from 'react-native';
import { Ionicons } from '../components/Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { formatCurrency, formatDate } from '../utils/formatters';
import { CustomButton } from '../components/CustomButton';

export const OrderSuccessScreen = ({ route, navigation }) => {
  const { order } = route.params;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Celebration Header */}
        <View style={styles.headerSection}>
          <View style={styles.successIconCircle}>
            <Ionicons name="checkmark" size={48} color={colors.textLight} />
          </View>
          <Text style={styles.congratsTitle}>Thank You for Your Order!</Text>
          <Text style={styles.orderSubtitle}>
            Your books are being prepared for shipment.
          </Text>
        </View>

        {/* Order Details Card */}
        <View style={styles.infoCard}>
          <View style={styles.orderMetaRow}>
            <View>
              <Text style={styles.metaLabel}>Order Number</Text>
              <Text style={styles.metaValue}>{order.id}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.metaLabel}>Order Date</Text>
              <Text style={styles.metaValue}>{formatDate(order.date)}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.metaRow}>
            <Ionicons name="cube-outline" size={18} color={colors.primary} />
            <View style={{ marginLeft: 10, flex: 1 }}>
              <Text style={styles.metaSubLabel}>Tracking Number</Text>
              <Text style={styles.metaSubValue}>{order.trackingNumber}</Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={18} color={colors.primary} />
            <View style={{ marginLeft: 10, flex: 1 }}>
              <Text style={styles.metaSubLabel}>Delivering To</Text>
              <Text style={styles.metaSubValue}>
                {order.shippingAddress?.fullName},{' '}
                {order.shippingAddress?.street}, {order.shippingAddress?.city}
              </Text>
            </View>
          </View>
        </View>

        {/* Purchased Books Preview */}
        <View style={styles.itemsCard}>
          <Text style={styles.itemsCardTitle}>
            Ordered Items ({order.items.length})
          </Text>
          {order.items.map((item, index) => (
            <View key={`item-${index}`} style={styles.itemRow}>
              <Image
                source={{ uri: item.coverImage }}
                style={styles.itemImage}
                resizeMode="cover"
              />
              <View style={styles.itemDetails}>
                <Text style={styles.itemTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.itemAuthor}>{item.author}</Text>
                <Text style={styles.itemQtyPrice}>
                  Qty: {item.quantity} × {formatCurrency(item.price)}
                </Text>
              </View>
              <Text style={styles.itemTotalPrice}>
                {formatCurrency(item.price * item.quantity)}
              </Text>
            </View>
          ))}

          <View style={styles.divider} />

          <View style={styles.summaryTotalRow}>
            <Text style={styles.summaryTotalLabel}>Total Paid</Text>
            <Text style={styles.summaryTotalValue}>
              {formatCurrency(order.totalAmount)}
            </Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <CustomButton
            title="View Order History"
            icon="receipt-outline"
            variant="outline"
            style={styles.actionBtn}
            onPress={() => navigation.navigate('OrdersTab')}
          />

          <CustomButton
            title="Continue Shopping"
            icon="arrow-forward"
            iconPosition="right"
            variant="primary"
            style={styles.actionBtn}
            onPress={() => navigation.navigate('HomeTab')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  headerSection: {
    alignItems: 'center',
    marginVertical: 20,
  },
  successIconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  congratsTitle: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  orderSubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
  },
  infoCard: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  orderMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaLabel: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
  },
  metaValue: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 6,
  },
  metaSubLabel: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  metaSubValue: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium,
    color: colors.textPrimary,
    marginTop: 1,
  },
  divider: {
    height: 1,
    backgroundColor: colors.cardBorder,
    marginVertical: 12,
  },
  itemsCard: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  itemsCardTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemImage: {
    width: 45,
    height: 65,
    borderRadius: 6,
    backgroundColor: colors.surfaceAlt,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  itemTitle: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  itemAuthor: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  itemQtyPrice: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  itemTotalPrice: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  summaryTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryTotalLabel: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  summaryTotalValue: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  actionsContainer: {
    gap: 12,
  },
  actionBtn: {
    width: '100%',
  },
});
