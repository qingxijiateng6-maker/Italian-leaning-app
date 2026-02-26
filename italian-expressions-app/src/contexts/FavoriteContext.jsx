import React, { createContext, useContext } from 'react';
import { useFavorites } from '../hooks/useFavorites';

const FavoriteContext = createContext(null);

export const FavoriteProvider = ({ children }) => {
  const favoriteData = useFavorites();

  return (
    <FavoriteContext.Provider value={favoriteData}>
      {children}
    </FavoriteContext.Provider>
  );
};

export const useFavoriteContext = () => {
  const context = useContext(FavoriteContext);
  if (!context) {
    throw new Error('useFavoriteContext must be used within FavoriteProvider');
  }
  return context;
};

export default FavoriteContext;
