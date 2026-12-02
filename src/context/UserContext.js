import React, { createContext, useContext, useState } from 'react';
import { initialUser } from '../data/userData';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(initialUser);

  const updateProfile = (updatedFields) => {
    setUser((prev) => ({
      ...prev,
      ...updatedFields,
    }));
  };

  const addAddress = (newAddress) => {
    const addressWithId = {
      id: `addr-${Date.now()}`,
      isDefault: user.savedAddresses.length === 0,
      ...newAddress,
    };
    setUser((prev) => ({
      ...prev,
      savedAddresses: [...prev.savedAddresses, addressWithId],
    }));
  };

  const setDefaultAddress = (addressId) => {
    setUser((prev) => ({
      ...prev,
      savedAddresses: prev.savedAddresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === addressId,
      })),
    }));
  };

  return (
    <UserContext.Provider
      value={{
        user,
        updateProfile,
        addAddress,
        setDefaultAddress,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
