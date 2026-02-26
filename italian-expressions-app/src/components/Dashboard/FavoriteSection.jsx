import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const FavoriteSection = ({ favoriteCount }) => {
  const navigate = useNavigate();
  const canQuizFavorites = favoriteCount >= 4;

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-background-secondary rounded-lg p-6 mb-6"
    >
      <h2 className="text-xl font-bold text-white mb-4">Favorites</h2>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-3xl font-bold text-favorite mb-2">
            ❤️ {favoriteCount}
          </p>
          <p className="text-gray-400 text-sm">expressions favorited</p>
        </div>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => navigate('/favorites')}
            disabled={favoriteCount === 0}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              favoriteCount === 0
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-favorite hover:bg-red-600 text-white'
            }`}
          >
            View Favorites
          </button>
          <button
            onClick={() => navigate('/session/favorites')}
            disabled={!canQuizFavorites}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              !canQuizFavorites
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-primary hover:bg-primary-dark text-white'
            }`}
            title={!canQuizFavorites ? 'Add at least 4 favorites to start quiz' : ''}
          >
            Quiz Favorites
          </button>
        </div>
      </div>
      {!canQuizFavorites && favoriteCount > 0 && (
        <p className="text-yellow-500 text-sm mt-4">
          ⚠️ Add at least {4 - favoriteCount} more favorite(s) to enable quiz mode
        </p>
      )}
    </motion.div>
  );
};

export default FavoriteSection;
