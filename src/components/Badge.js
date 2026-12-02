import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';

export const Badge = ({ label, variant = 'primary', style, textStyle }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return {
          bg: colors.successLight,
          color: colors.success,
        };
      case 'warning':
        return {
          bg: colors.warningLight,
          color: colors.accentDark,
        };
      case 'danger':
        return {
          bg: colors.dangerLight,
          color: colors.danger,
        };
      case 'info':
        return {
          bg: colors.infoLight,
          color: colors.info,
        };
      case 'accent':
        return {
          bg: '#FEF3C7',
          color: '#92400E',
        };
      case 'primary':
      default:
        return {
          bg: colors.primaryLight,
          color: colors.primary,
        };
    }
  };

  const currentVariant = getVariantStyles();

  return (
    <View style={[styles.badge, { backgroundColor: currentVariant.bg }, style]}>
      <Text style={[styles.badgeText, { color: currentVariant.color }, textStyle]}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
});
