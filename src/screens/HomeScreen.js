import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '../components/Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { books } from '../data/booksData';
import { categories } from '../data/categoriesData';
import { banners } from '../data/bannersData';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { CategoryPill } from '../components/CategoryPill';
import { BannerCarousel } from '../components/BannerCarousel';
import { HorizontalBookList } from '../components/HorizontalBookList';
import { SectionTitle } from '../components/SectionTitle';
import { BookCard } from '../components/BookCard';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';

export const HomeScreen = ({ navigation }) => {
  const { user } = useUser();
  const { applyCoupon } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const bestsellers = books.filter((b) => b.isBestseller);
  const featured = books.filter((b) => b.isFeatured);
  const techBooks = books.filter((b) => b.category === 'tech');
  const selfHelpBooks = books.filter((b) => b.category === 'self_help');

  const filteredBooks = selectedCategory === 'all'
    ? books
    : books.filter((b) => b.category === selectedCategory);

  const handleBookPress = (book) => {
    navigation.navigate('BookDetail', { bookId: book.id, book });
  };

  const handleSeeAll = (categoryTitle, categoryFilter = 'all') => {
    navigation.navigate('Explore', {
      initialCategory: categoryFilter,
      title: categoryTitle,
    });
  };

  const handleApplyBanner = (banner) => {
    applyCoupon(banner.code);
    navigation.navigate('Cart');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      {/* Header */}
      <Header
        title={`Hello, ${user.name.split(' ')[0]} 👋`}
        subtitle="What would you like to read today?"
        showBack={false}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search Bar Trigger */}
        <View style={styles.searchContainer}>
          <SearchBar
            editable={false}
            onPress={() => navigation.navigate('Explore')}
            placeholder="Search thousands of books..."
          />
        </View>

        {/* Promo Banners */}
        <BannerCarousel
          banners={banners}
          onApplyBanner={handleApplyBanner}
        />

        {/* Category Pills */}
        <View style={styles.categoriesSection}>
          <SectionTitle
            title="Categories"
            onActionPress={() => navigation.navigate('Explore')}
            style={styles.sectionTitlePadding}
          />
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
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* If category is filtered, show direct grid of that category */}
        {selectedCategory !== 'all' ? (
          <View style={styles.filteredSection}>
            <SectionTitle
              title={`${categories.find((c) => c.id === selectedCategory)?.name || ''} Books`}
              subtitle={`${filteredBooks.length} titles available`}
              style={styles.sectionTitlePadding}
            />
            <View style={styles.gridWrapper}>
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onPress={() => handleBookPress(book)}
                  style={styles.gridCard}
                />
              ))}
            </View>
          </View>
        ) : (
          <>
            {/* Bestsellers Section */}
            <HorizontalBookList
              title="🔥 Bestsellers"
              subtitle="Most popular books this month"
              books={bestsellers}
              onSeeAllPress={() => handleSeeAll('Bestsellers')}
              onBookPress={handleBookPress}
            />

            {/* Featured Section */}
            <HorizontalBookList
              title="✨ Staff Picks & Featured"
              subtitle="Hand-curated recommendations"
              books={featured}
              onSeeAllPress={() => handleSeeAll('Featured Books')}
              onBookPress={handleBookPress}
            />

            {/* Tech Books */}
            <HorizontalBookList
              title="💻 Technology & Coding"
              subtitle="Level up your development skills"
              books={techBooks}
              onSeeAllPress={() => handleSeeAll('Technology', 'tech')}
              onBookPress={handleBookPress}
            />

            {/* Self-Help */}
            <HorizontalBookList
              title="🌱 Self-Improvement & Growth"
              subtitle="Build positive habits and mindset"
              books={selfHelpBooks}
              onSeeAllPress={() => handleSeeAll('Self-Help', 'self_help')}
              onBookPress={handleBookPress}
            />
          </>
        )}

        <View style={styles.bottomSpacer} />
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
    paddingBottom: 24,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  categoriesSection: {
    marginVertical: 10,
  },
  sectionTitlePadding: {
    paddingHorizontal: 16,
  },
  categoriesList: {
    paddingRight: 16,
  },
  filteredSection: {
    marginTop: 16,
  },
  gridWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    gap: 12,
  },
  gridCard: {
    width: '48%',
    marginBottom: 8,
  },
  bottomSpacer: {
    height: 30,
  },
});
