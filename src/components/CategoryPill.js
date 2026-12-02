import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Feather } from './Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';

export const CategoryPill = ({
  category,
  isSelected,
  onSelect,
  style,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onSelect(category.id)}
      style={[
        styles.pill,
        isSelected && styles.pillSelected,
        style,
      ]}
    >
      {category.icon && (
        <Feather
          name={category.icon}
          size={14}
          color={isSelected ? colors.textLight : colors.textSecondary}
          style={styles.icon}
        />
      )}
      <Text
        style={[
          styles.label,
          isSelected && styles.labelSelected,
        ]}
      >
        {category.name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginRight: 8,
  },
  pillSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  icon: {
    marginRight: 6,
  },
  label: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    color: colors.textSecondary,
  },
  labelSelected: {
    color: colors.textLight,
    fontWeight: typography.weights.semiBold,
  },
});
