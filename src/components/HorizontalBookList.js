import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { SectionTitle } from './SectionTitle';
import { BookCard } from './BookCard';

export const HorizontalBookList = ({
  title,
  subtitle,
  books = [],
  onSeeAllPress,
  onBookPress,
  style,
}) => {
  if (!books || books.length === 0) return null;

  return (
    <View style={[styles.container, style]}>
      <SectionTitle
        title={title}
        subtitle={subtitle}
        onActionPress={onSeeAllPress}
        style={styles.sectionHeader}
      />
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={books}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <BookCard
            book={item}
            onPress={() => onBookPress(item)}
            style={[
              styles.cardSpacing,
              index === 0 && styles.firstCard,
              index === books.length - 1 && styles.lastCard,
            ]}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  sectionHeader: {
    paddingHorizontal: 16,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  cardSpacing: {
    marginRight: 12,
  },
  firstCard: {},
  lastCard: {
    marginRight: 0,
  },
});
