import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';

// Custom hook for managing favorites
export const useFavorites = () => {
  const [favorites, setFavorites] = useLocalStorage(STORAGE_KEYS.FAVORITES, []);

  // Toggle favorite status
  const toggleFavorite = (expressionId) => {
    const index = favorites.indexOf(expressionId);
    let newFavorites;

    if (index > -1) {
      // Remove from favorites
      newFavorites = favorites.filter(id => id !== expressionId);
    } else {
      // Add to favorites
      newFavorites = [...favorites, expressionId];
    }

    setFavorites(newFavorites);
    return newFavorites;
  };

  // Check if expression is favorited
  const isFavorite = (expressionId) => {
    return favorites.includes(expressionId);
  };

  // Get favorite count
  const getFavoriteCount = () => {
    return favorites.length;
  };

  // Clear all favorites
  const clearFavorites = () => {
    setFavorites([]);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    getFavoriteCount,
    clearFavorites,
  };
};

export default useFavorites;
