import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFavoriteContext } from '../../contexts/FavoriteContext';
import { useSpeech } from '../../hooks/useSpeech';
import expressionsData from '../../data/expressions.json';
import AudioButton from '../Session/AudioButton';
import FavoriteButton from '../Session/FavoriteButton';

const FavoriteList = () => {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useFavoriteContext();
  const { speak, isSpeaking } = useSpeech();

  const favoriteExpressions = expressionsData.expressions.filter(expr =>
    favorites.includes(expr.id)
  );

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-background-primary">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl font-bold text-white mb-4">Favorites</h1>
            <p className="text-gray-400 mb-6">
              You haven't added any favorites yet.
            </p>
            <button
              onClick={() => navigate('/')}
              className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold"
            >
              Back to Dashboard
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-primary">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">Favorites</h1>
          <p className="text-gray-400">
            {favorites.length} expression{favorites.length !== 1 ? 's' : ''} saved
          </p>
        </motion.div>

        <div className="space-y-4 mb-6">
          {favoriteExpressions.map((expression, index) => (
            <motion.div
              key={expression.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-background-secondary rounded-lg p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {expression.expression}
                  </h3>
                  <p className="text-primary text-sm">
                    {expression.grammarNote}
                  </p>
                </div>
                <FavoriteButton
                  isFavorite={true}
                  onClick={() => toggleFavorite(expression.id)}
                />
              </div>

              <div className="bg-background-primary rounded-lg p-4">
                <div className="flex items-start gap-3 mb-3">
                  <AudioButton
                    onClick={() => speak(expression.example)}
                    isSpeaking={isSpeaking}
                  />
                  <p className="text-white italic flex-1">{expression.example}</p>
                </div>
                <p className="text-gray-400 text-sm pl-12">
                  {expression.translation}
                </p>
              </div>

              <div className="mt-3 text-xs text-gray-500">
                Session {expression.session} • Expression #{expression.id}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-colors"
          >
            Back to Dashboard
          </button>
          <button
            onClick={() => navigate('/session/favorites')}
            disabled={favorites.length < 4}
            className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
              favorites.length >= 4
                ? 'bg-primary hover:bg-primary-dark text-white'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            Quiz Favorites
          </button>
        </div>
      </div>
    </div>
  );
};

export default FavoriteList;
