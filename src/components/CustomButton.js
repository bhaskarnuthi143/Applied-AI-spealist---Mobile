import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, View } from 'react-native';
import { Ionicons } from './Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';

export const CustomButton = ({
  title,
  onPress,
  variant = 'primary', // primary | secondary | outline | danger | ghost
  size = 'medium', // small | medium | large
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  const getButtonStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          container: styles.btnSecondary,
          text: styles.textSecondary,
          iconColor: colors.textPrimary,
        };
      case 'outline':
        return {
          container: styles.btnOutline,
          text: styles.textOutline,
          iconColor: colors.primary,
        };
      case 'danger':
        return {
          container: styles.btnDanger,
          text: styles.textWhite,
          iconColor: colors.textLight,
        };
      case 'ghost':
        return {
          container: styles.btnGhost,
          text: styles.textPrimary,
          iconColor: colors.primary,
        };
      case 'primary':
      default:
        return {
          container: styles.btnPrimary,
          text: styles.textWhite,
          iconColor: colors.textLight,
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          paddingVertical: 8,
          paddingHorizontal: 12,
          fontSize: typography.sizes.xs,
          iconSize: 14,
        };
      case 'large':
        return {
          paddingVertical: 16,
          paddingHorizontal: 24,
          fontSize: typography.sizes.base,
          iconSize: 20,
        };
      case 'medium':
      default:
        return {
          paddingVertical: 12,
          paddingHorizontal: 18,
          fontSize: typography.sizes.sm,
          iconSize: 16,
        };
    }
  };

  const buttonStyle = getButtonStyles();
  const sizeStyle = getSizeStyles();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.baseButton,
        buttonStyle.container,
        {
          paddingVertical: sizeStyle.paddingVertical,
          paddingHorizontal: sizeStyle.paddingHorizontal,
        },
        disabled && styles.btnDisabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' || variant === 'ghost' ? colors.primary : colors.textLight}
        />
      ) : (
        <View style={styles.contentRow}>
          {icon && iconPosition === 'left' && (
            <Ionicons
              name={icon}
              size={sizeStyle.iconSize}
              color={buttonStyle.iconColor}
              style={styles.iconLeft}
            />
          )}
          <Text
            style={[
              styles.baseText,
              buttonStyle.text,
              { fontSize: sizeStyle.fontSize },
              disabled && styles.textDisabled,
              textStyle,
            ]}
          >
            {title}
          </Text>
          {icon && iconPosition === 'right' && (
            <Ionicons
              name={icon}
              size={sizeStyle.iconSize}
              color={buttonStyle.iconColor}
              style={styles.iconRight}
            />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  baseText: {
    fontWeight: typography.weights.semiBold,
    textAlign: 'center',
  },
  btnPrimary: {
    backgroundColor: colors.primary,
  },
  btnSecondary: {
    backgroundColor: colors.surfaceAlt,
  },
  btnOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  btnDanger: {
    backgroundColor: colors.danger,
  },
  btnGhost: {
    backgroundColor: 'transparent',
  },
  btnDisabled: {
    opacity: 0.5,
  },
  textWhite: {
    color: colors.textLight,
  },
  textPrimary: {
    color: colors.primary,
  },
  textSecondary: {
    color: colors.textPrimary,
  },
  textOutline: {
    color: colors.primary,
  },
  textDisabled: {
    color: colors.textMuted,
  },
  iconLeft: {
    marginRight: 6,
  },
  iconRight: {
    marginLeft: 6,
  },
});
