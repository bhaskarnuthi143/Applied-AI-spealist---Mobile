import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Ionicons } from '../components/Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { books } from '../data/booksData';
import { categories } from '../data/categoriesData';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { CategoryPill } from '../components/CategoryPill';
import { BookCard } from '../components/BookCard';
import { EmptyState } from '../components/EmptyState';

const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'rating', label: 'Highest Rated' },
  { id: 'price_low', label: 'Price: Low to High' },
  { id: 'price_high', label: 'Price: High to Low' },
  { id: 'reviews', label: 'Most Reviews' },
];

export const ExploreScreen = ({ route, navigation }) => {
  const initialCategory = route?.params?.initialCategory || 'all';
  const initialTitle = route?.params?.title;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSort, setSelectedSort] = useState('featured');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [isSortModalVisible, setIsSortModalVisible] = useState(false);

  const filteredAndSortedBooks = useMemo(() => {
    let result = [...books];

    // Search query filter
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          (b.isbn && b.isbn.toLowerCase().includes(q)) ||
          (b.publisher && b.publisher.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter((b) => b.category === selectedCategory);
    }

    // Sort
    switch (selectedSort) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'price_low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'reviews':
        result.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, selectedSort]);

  const handleBookPress = (book) => {
    navigation.navigate('BookDetail', { bookId: book.id, book });
  };

  const currentSortLabel =
    SORT_OPTIONS.find((s) => s.id === selectedSort)?.label || 'Featured';

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title={initialTitle || 'Explore Bookstore'}
        subtitle="Discover your next favorite book"
        showBack={!!initialTitle}
      />

      {/* Search Input Bar */}
      <View style={styles.searchSection}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onClear={() => setSearchQuery('')}
          placeholder="Search by title, author, or ISBN..."
        />
      </View>

      {/* Category Pills */}
      <View style={styles.categoriesWrapper}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <CategoryPill
              category={item}
              isSelected={selectedCategory === item.id}
              onSelect={(id) => setSelectedCategory(id)}
              style={[
                index === 0 && { marginLeft: 16 },
                index === categories.length - 1 && { marginRight: 16 },
              ]}
            />
          )}
        />
      </View>

      {/* Control Bar: Filter/Sort Info & View Mode Toggle */}
      <View style={styles.controlsBar}>
        <Text style={styles.resultsCount}>
          {filteredAndSortedBooks.length}{' '}
          {filteredAndSortedBooks.length === 1 ? 'book found' : 'books found'}
        </Text>

        <View style={styles.controlsRight}>
          <TouchableOpacity
            style={styles.sortButton}
            onPress={() => setIsSortModalVisible(true)}
            activeOpacity={0.7}
          >
            <Ionicons name="swap-vertical" size={14} color={colors.primary} />
            <Text style={styles.sortButtonText}>{currentSortLabel}</Text>
          </TouchableOpacity>

          <View style={styles.viewToggleGroup}>
            <TouchableOpacity
              onPress={() => setViewMode('grid')}
              style={[
                styles.toggleBtn,
                viewMode === 'grid' && styles.toggleBtnActive,
              ]}
            >
              <Ionicons
                name="grid"
                size={16}
                color={viewMode === 'grid' ? colors.primary : colors.textMuted}
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setViewMode('list')}
              style={[
                styles.toggleBtn,
                viewMode === 'list' && styles.toggleBtnActive,
              ]}
            >
              <Ionicons
                name="list"
                size={16}
                color={viewMode === 'list' ? colors.primary : colors.textMuted}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Book Results List / Grid */}
      {filteredAndSortedBooks.length === 0 ? (
        <EmptyState
          icon="search-outline"
          title="No books found"
          message={`We couldn't find any match for "${searchQuery || 'selected filter'}". Try different keywords or reset filters.`}
          buttonText="Reset Filters"
          onButtonPress={() => {
            setSearchQuery('');
            setSelectedCategory('all');
            setSelectedSort('featured');
          }}
        />
      ) : viewMode === 'grid' ? (
        <FlatList
          key="grid-list"
          data={filteredAndSortedBooks}
          numColumns={2}
          keyExtractor={(item) => item.id}
          columnWrapperStyle={styles.gridColumnWrapper}
          contentContainerStyle={styles.gridContentContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <BookCard
              book={item}
              variant="grid"
              onPress={() => handleBookPress(item)}
              style={styles.gridItemCard}
            />
          )}
        />
      ) : (
        <FlatList
          key="list-view"
          data={filteredAndSortedBooks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContentContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <BookCard
              book={item}
              variant="list"
              onPress={() => handleBookPress(item)}
            />
          )}
        />
      )}

      {/* Sort Options Modal */}
      <Modal
        visible={isSortModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsSortModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsSortModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Sort Books By</Text>
              <TouchableOpacity onPress={() => setIsSortModalVisible(false)}>
                <Ionicons name="close" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {SORT_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.id}
                style={[
                  styles.sortOptionItem,
                  selectedSort === opt.id && styles.sortOptionSelected,
                ]}
                onPress={() => {
                  setSelectedSort(opt.id);
                  setIsSortModalVisible(false);
                }}
              >
                <Text
                  style={[
                    styles.sortOptionText,
                    selectedSort === opt.id && styles.sortOptionTextSelected,
                  ]}
                >
                  {opt.label}
                </Text>
                {selectedSort === opt.id && (
                  <Ionicons name="checkmark" size={18} color={colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  categoriesWrapper: {
    marginBottom: 8,
  },
  controlsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
    backgroundColor: colors.surface,
  },
  resultsCount: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    fontWeight: typography.weights.medium,
  },
  controlsRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 4,
  },
  sortButtonText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold,
    color: colors.primary,
  },
  viewToggleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 8,
    padding: 2,
  },
  toggleBtn: {
    padding: 5,
    borderRadius: 6,
  },
  toggleBtnActive: {
    backgroundColor: colors.surface,
  },
  gridContentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  gridColumnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  gridItemCard: {
    width: '48%',
  },
  listContentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 36,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  sortOptionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  sortOptionSelected: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  sortOptionText: {
    fontSize: typography.sizes.md,
    color: colors.textPrimary,
  },
  sortOptionTextSelected: {
    color: colors.primary,
    fontWeight: typography.weights.bold,
  },
});
