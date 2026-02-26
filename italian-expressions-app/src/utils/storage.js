// LocalStorage utility functions with 'italian-app-' prefix

const STORAGE_PREFIX = 'italian-app-';

export const STORAGE_KEYS = {
  PROGRESS: `${STORAGE_PREFIX}progress`,
  HISTORY: `${STORAGE_PREFIX}history`,
  LAST_SESSION: `${STORAGE_PREFIX}lastSession`,
  FAVORITES: `${STORAGE_PREFIX}favorites`,
};

// Get item from localStorage
export const getStorageItem = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return null;
  }
};

// Set item in localStorage
export const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
  }
};

// Remove item from localStorage
export const removeStorageItem = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing from localStorage (${key}):`, error);
  }
};

// Clear all app data
export const clearAllData = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};

// Get progress data
export const getProgress = () => {
  return getStorageItem(STORAGE_KEYS.PROGRESS) || {};
};

// Save progress data
export const saveProgress = (sessionId, data) => {
  const progress = getProgress();
  progress[sessionId] = {
    ...progress[sessionId],
    ...data,
    lastAttempt: new Date().toISOString().split('T')[0],
  };
  setStorageItem(STORAGE_KEYS.PROGRESS, progress);
};

// Get favorites
export const getFavorites = () => {
  return getStorageItem(STORAGE_KEYS.FAVORITES) || [];
};

// Save favorites
export const saveFavorites = (favorites) => {
  setStorageItem(STORAGE_KEYS.FAVORITES, favorites);
};

// Toggle favorite
export const toggleFavorite = (expressionId) => {
  const favorites = getFavorites();
  const index = favorites.indexOf(expressionId);

  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(expressionId);
  }

  saveFavorites(favorites);
  return favorites;
};

// Get last session
export const getLastSession = () => {
  return getStorageItem(STORAGE_KEYS.LAST_SESSION) || 1;
};

// Save last session
export const saveLastSession = (sessionId) => {
  setStorageItem(STORAGE_KEYS.LAST_SESSION, sessionId);
};

// Get study history
export const getHistory = () => {
  return getStorageItem(STORAGE_KEYS.HISTORY) || [];
};

// Add to history
export const addToHistory = (sessionId, score) => {
  const history = getHistory();
  history.push({
    date: new Date().toISOString().split('T')[0],
    session: sessionId,
    score: score,
    timestamp: Date.now(),
  });
  setStorageItem(STORAGE_KEYS.HISTORY, history);
};
