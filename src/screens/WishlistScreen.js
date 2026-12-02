import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { Header } from '../components/Header';
import { BookCard } from '../components/BookCard';
import { EmptyState } from '../components/EmptyState';
import { useWishlist } from '../context/WishlistContext';

export const WishlistScreen = ({ navigation }) => {
  const { wishlistItems, wishlistCount, clearWishlist } = useWishlist();

  const handleClearWishlist = () => {
    Alert.alert(
      'Clear Wishlist',
      'Are you sure you want to remove all saved books from your wishlist?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear All', style: 'destructive', onPress: clearWishlist },
      ]
    );
  };

  const handleBookPress = (book) => {
    navigation.navigate('BookDetail', { bookId: book.id, book });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title={`My Wishlist (${wishlistCount})`}
        showBack={false}
        rightAction={
          wishlistCount > 0 ? (
            <TouchableOpacity onPress={handleClearWishlist} style={styles.clearBtn}>
              <Text style={styles.clearBtnText}>Clear</Text>
            </TouchableOpacity>
          ) : null
        }
      />

      {wishlistCount === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="Your Wishlist is Empty"
          message="Save books you love by tapping the heart icon on any book."
          buttonText="Discover Books"
          onButtonPress={() => navigation.navigate('Home')}
        />
      ) : (
        <FlatList
          data={wishlistItems}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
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
  clearBtn: {
    padding: 6,
  },
  clearBtnText: {
    color: colors.danger,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold,
  },
});
