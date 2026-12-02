import React, { createContext, useContext, useState } from 'react';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  const isInWishlist = (bookId) => {
    return wishlistItems.some((item) => item.id === bookId);
  };

  const toggleWishlist = (book) => {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === book.id);
      if (exists) {
        return prev.filter((item) => item.id !== book.id);
      }
      return [book, ...prev];
    });
  };

  const addToWishlist = (book) => {
    setWishlistItems((prev) => {
      if (!prev.some((item) => item.id === book.id)) {
        return [book, ...prev];
      }
      return prev;
    });
  };

  const removeFromWishlist = (bookId) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== bookId));
  };

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        isInWishlist,
        toggleWishlist,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
