import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from './Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';

export const SearchBar = ({
  value,
  onChangeText,
  placeholder = 'Search by title, author, or ISBN...',
  onClear,
  onSubmit,
  editable = true,
  onPress,
  autoFocus = false,
  style,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={editable ? 1 : 0.8}
      onPress={onPress}
      style={[styles.container, style]}
    >
      <Ionicons name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        style={styles.input}
        editable={editable}
        autoFocus={autoFocus}
        onSubmitEditing={onSubmit}
        returnKeyType="search"
        pointerEvents={editable ? 'auto' : 'none'}
      />
      {value && value.length > 0 && editable ? (
        <TouchableOpacity onPress={onClear} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
        </TouchableOpacity>
      ) : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 46,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: typography.sizes.md,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
});
