import React, { createContext, useContext, useState } from 'react';
import { initialOrders } from '../data/userData';

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(initialOrders);

  const placeOrder = ({ items, shippingAddress, paymentMethod, subtotal, discountAmount, shippingFee, tax, totalAmount }) => {
    const newOrder = {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString(),
      status: 'Processing',
      trackingNumber: `TRK${Math.floor(10000000 + Math.random() * 90000000)}`,
      items: items.map((item) => ({
        id: item.book.id,
        title: item.book.title,
        author: item.book.author,
        price: item.book.price,
        quantity: item.quantity,
        coverImage: item.book.coverImage,
      })),
      shippingAddress,
      paymentMethod,
      subtotal,
      discountAmount,
      shippingFee,
      tax,
      totalAmount,
    };

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const getOrderById = (orderId) => {
    return orders.find((order) => order.id === orderId);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        orderCount: orders.length,
        placeOrder,
        getOrderById,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
