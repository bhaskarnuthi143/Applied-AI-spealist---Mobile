import React, { createContext, useContext, useState, useMemo } from 'react';

const CartContext = createContext();

const COUPONS = {
  SPRING30: { discountPercent: 30, description: '30% off your entire order' },
  DEV20: { discountPercent: 20, description: '20% developer discount' },
  WELCOME10: { fixedDiscount: 10, minSpend: 40, description: '$10 off orders over $40' },
  BOOKLOVER15: { discountPercent: 15, description: '15% book lover discount' },
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState(null);

  const addToCart = (book, quantity = 1) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.book.id === book.id);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(newQty, book.stock || 99),
        };
        return updated;
      }
      return [...prevItems, { book, quantity: Math.min(quantity, book.stock || 99) }];
    });
  };

  const removeFromCart = (bookId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.book.id !== bookId));
  };

  const updateQuantity = (bookId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(bookId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.book.id === bookId) {
          const maxStock = item.book.stock || 99;
          return {
            ...item,
            quantity: Math.min(newQuantity, maxStock),
          };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
    setCouponError(null);
  };

  const applyCoupon = (code) => {
    setCouponError(null);
    if (!code || typeof code !== 'string') {
      setCouponError('Please enter a valid coupon code.');
      return false;
    }

    const cleanCode = code.trim().toUpperCase();
    const coupon = COUPONS[cleanCode];

    if (!coupon) {
      setCouponError('Invalid coupon code. Try SPRING30, DEV20 or WELCOME10.');
      return false;
    }

    if (coupon.minSpend && subtotal < coupon.minSpend) {
      setCouponError(`Minimum spend of $${coupon.minSpend} required for this code.`);
      return false;
    }

    setAppliedCoupon({ code: cleanCode, ...coupon });
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponError(null);
  };

  const itemCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.book.price * item.quantity, 0);
  }, [cartItems]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.discountPercent) {
      return (subtotal * appliedCoupon.discountPercent) / 100;
    }
    if (appliedCoupon.fixedDiscount) {
      return Math.min(appliedCoupon.fixedDiscount, subtotal);
    }
    return 0;
  }, [subtotal, appliedCoupon]);

  const shippingFee = useMemo(() => {
    if (cartItems.length === 0) return 0;
    return subtotal >= 35 ? 0 : 4.99;
  }, [cartItems, subtotal]);

  const tax = useMemo(() => {
    const taxableAmount = Math.max(0, subtotal - discountAmount);
    return taxableAmount * 0.08; // 8% sales tax
  }, [subtotal, discountAmount]);

  const total = useMemo(() => {
    if (cartItems.length === 0) return 0;
    return Math.max(0, subtotal - discountAmount + shippingFee + tax);
  }, [cartItems, subtotal, discountAmount, shippingFee, tax]);

  const getItemQuantity = (bookId) => {
    const item = cartItems.find((i) => i.book.id === bookId);
    return item ? item.quantity : 0;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        itemCount,
        subtotal,
        discountAmount,
        shippingFee,
        tax,
        total,
        appliedCoupon,
        couponError,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
