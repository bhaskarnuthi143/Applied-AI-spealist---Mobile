import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from './Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { formatCurrency } from '../utils/formatters';

export const CartItem = ({
  item,
  onIncrement,
  onDecrement,
  onRemove,
  onPressItem,
}) => {
  const { book, quantity } = item;
  const itemTotal = book.price * quantity;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPressItem}
        style={styles.imageContainer}
      >
        <Image
          source={{ uri: book.coverImage }}
          style={styles.coverImage}
          resizeMode="cover"
        />
      </TouchableOpacity>

      <View style={styles.detailsContainer}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPressItem}
            style={styles.titleWrapper}
          >
            <Text style={styles.title} numberOfLines={2}>
              {book.title}
            </Text>
            <Text style={styles.author} numberOfLines={1}>
              {book.author}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onRemove}
            style={styles.removeButton}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="trash-outline" size={18} color={colors.danger} />
          </TouchableOpacity>
        </View>

        <View style={styles.footerRow}>
          <View>
            <Text style={styles.unitPrice}>{formatCurrency(book.price)} each</Text>
            <Text style={styles.itemTotal}>{formatCurrency(itemTotal)}</Text>
          </View>

          <View style={styles.stepperContainer}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onDecrement}
              style={styles.stepperButton}
            >
              <Ionicons
                name={quantity === 1 ? 'trash-outline' : 'remove'}
                size={14}
                color={quantity === 1 ? colors.danger : colors.textPrimary}
              />
            </TouchableOpacity>

            <Text style={styles.quantityText}>{quantity}</Text>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onIncrement}
              disabled={quantity >= (book.stock || 99)}
              style={[
                styles.stepperButton,
                quantity >= (book.stock || 99) && styles.stepperButtonDisabled,
              ]}
            >
              <Ionicons
                name="add"
                size={14}
                color={quantity >= (book.stock || 99) ? colors.textMuted : colors.textPrimary}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  imageContainer: {
    width: 75,
    height: 105,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: colors.surfaceAlt,
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  detailsContainer: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleWrapper: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    lineHeight: 18,
  },
  author: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  removeButton: {
    padding: 4,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 8,
  },
  unitPrice: {
    fontSize: 10,
    color: colors.textSecondary,
  },
  itemTotal: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: 2,
  },
  stepperButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    backgroundColor: colors.surface,
  },
  stepperButtonDisabled: {
    opacity: 0.4,
  },
  quantityText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    minWidth: 28,
    textAlign: 'center',
  },
});
