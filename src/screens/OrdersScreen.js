import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '../components/Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { formatCurrency, formatDate } from '../utils/formatters';
import { Header } from '../components/Header';
import { Badge } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';
import { useOrders } from '../context/OrderContext';
import { useCart } from '../context/CartContext';
import { books } from '../data/booksData';

export const OrdersScreen = ({ navigation }) => {
  const { orders, orderCount } = useOrders();
  const { addToCart } = useCart();
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const toggleExpand = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  const handleReorder = (item) => {
    const originalBook = books.find((b) => b.id === item.id) || {
      id: item.id,
      title: item.title,
      author: item.author,
      price: item.price,
      coverImage: item.coverImage,
    };
    addToCart(originalBook, item.quantity);
    navigation.navigate('Cart');
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Delivered':
        return 'success';
      case 'Processing':
        return 'warning';
      case 'Shipped':
        return 'info';
      case 'Cancelled':
        return 'danger';
      default:
        return 'primary';
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title={`My Orders (${orderCount})`} showBack={false} />

      {orderCount === 0 ? (
        <EmptyState
          icon="receipt-outline"
          title="No Orders Yet"
          message="When you purchase books, your order history and live shipment tracking will appear here."
          buttonText="Explore Books"
          onButtonPress={() => navigation.navigate('Home')}
        />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const isExpanded = expandedOrderId === item.id;
            return (
              <View style={styles.orderCard}>
                {/* Header Row */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => toggleExpand(item.id)}
                  style={styles.orderCardHeader}
                >
                  <View style={styles.orderInfo}>
                    <View style={styles.orderIdRow}>
                      <Text style={styles.orderId}>{item.id}</Text>
                      <Badge
                        label={item.status}
                        variant={getStatusVariant(item.status)}
                      />
                    </View>
                    <Text style={styles.orderDate}>{formatDate(item.date)}</Text>
                  </View>

                  <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={colors.textSecondary}
                  />
                </TouchableOpacity>

                {/* Tracking & Payment Info */}
                <View style={styles.metaRow}>
                  <Text style={styles.metaText}>
                    Tracking: <Text style={styles.metaBold}>{item.trackingNumber}</Text>
                  </Text>
                  <Text style={styles.metaText}>
                    Items: <Text style={styles.metaBold}>{item.items.length}</Text>
                  </Text>
                </View>

                {/* Collapsed Preview: horizontal covers */}
                {!isExpanded && (
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.coversScroll}
                  >
                    {item.items.map((bookItem, idx) => (
                      <Image
                        key={`thumb-${idx}`}
                        source={{ uri: bookItem.coverImage }}
                        style={styles.coverThumbnail}
                        resizeMode="cover"
                      />
                    ))}
                  </ScrollView>
                )}

                {/* Expanded Items Breakdown */}
                {isExpanded && (
                  <View style={styles.expandedContent}>
                    <View style={styles.divider} />
                    <Text style={styles.expandedTitle}>Ordered Books</Text>

                    {item.items.map((bookItem, idx) => (
                      <View key={`exp-${idx}`} style={styles.expandedItemRow}>
                        <Image
                          source={{ uri: bookItem.coverImage }}
                          style={styles.itemImage}
                          resizeMode="cover"
                        />
                        <View style={styles.itemDetails}>
                          <Text style={styles.itemTitle} numberOfLines={1}>
                            {bookItem.title}
                          </Text>
                          <Text style={styles.itemAuthor}>{bookItem.author}</Text>
                          <Text style={styles.itemQtyPrice}>
                            Qty: {bookItem.quantity} × {formatCurrency(bookItem.price)}
                          </Text>
                        </View>
                        <TouchableOpacity
                          style={styles.reorderBtn}
                          onPress={() => handleReorder(bookItem)}
                        >
                          <Text style={styles.reorderText}>Reorder</Text>
                        </TouchableOpacity>
                      </View>
                    ))}

                    <View style={styles.divider} />

                    {/* Delivery & Payment details */}
                    <View style={styles.deliveryDetails}>
                      <Text style={styles.deliveryHeader}>Shipping To:</Text>
                      <Text style={styles.deliveryText}>
                        {item.shippingAddress?.fullName},{' '}
                        {item.shippingAddress?.street}, {item.shippingAddress?.city}
                      </Text>
                    </View>
                  </View>
                )}

                {/* Footer Total */}
                <View style={styles.orderFooter}>
                  <Text style={styles.totalLabel}>Total Paid:</Text>
                  <Text style={styles.totalValue}>{formatCurrency(item.totalAmount)}</Text>
                </View>
              </View>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  orderCard: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  orderCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderInfo: {
    flex: 1,
  },
  orderIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  orderId: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  orderDate: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    backgroundColor: colors.surfaceAlt,
    padding: 8,
    borderRadius: 8,
  },
  metaText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  metaBold: {
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  coversScroll: {
    marginTop: 12,
  },
  coverThumbnail: {
    width: 44,
    height: 64,
    borderRadius: 6,
    marginRight: 8,
    backgroundColor: colors.surfaceAlt,
  },
  expandedContent: {
    marginTop: 12,
  },
  divider: {
    height: 1,
    backgroundColor: colors.cardBorder,
    marginVertical: 10,
  },
  expandedTitle: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  expandedItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemImage: {
    width: 40,
    height: 58,
    borderRadius: 4,
    backgroundColor: colors.surfaceAlt,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 10,
  },
  itemTitle: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  itemAuthor: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 1,
  },
  itemQtyPrice: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
  reorderBtn: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  reorderText: {
    fontSize: 11,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  deliveryDetails: {
    marginTop: 4,
  },
  deliveryHeader: {
    fontSize: 11,
    fontWeight: typography.weights.bold,
    color: colors.textSecondary,
  },
  deliveryText: {
    fontSize: 11,
    color: colors.textPrimary,
    marginTop: 2,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
  },
  totalLabel: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    fontWeight: typography.weights.medium,
  },
  totalValue: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
});
