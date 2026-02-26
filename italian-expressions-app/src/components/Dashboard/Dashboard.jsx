import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProgressContext } from '../../contexts/ProgressContext';
import { useFavoriteContext } from '../../contexts/FavoriteContext';
import ProgressCard from './ProgressCard';
import SessionList from './SessionList';
import FavoriteSection from './FavoriteSection';

const Dashboard = () => {
  const navigate = useNavigate();
  const { progress, getCompletedCount, getNextIncompleteSession } = useProgressContext();
  const { getFavoriteCount } = useFavoriteContext();

  const completedSessions = getCompletedCount();
  const nextSession = getNextIncompleteSession();
  const favoriteCount = getFavoriteCount();

  return (
    <div className="min-h-screen bg-background-primary">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">
            Italian Expressions Learning App
          </h1>
          <p className="text-gray-400">
            イタリア語表現学習アプリ
          </p>
        </motion.div>

        <ProgressCard
          completedSessions={completedSessions}
          totalSessions={25}
        />

        <FavoriteSection favoriteCount={favoriteCount} />

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-6"
        >
          <button
            onClick={() => navigate(`/session/${nextSession}`)}
            className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-lg transition-colors text-lg"
          >
            Continue Learning →
          </button>
          <p className="text-center text-gray-400 text-sm mt-2">
            Start Session {nextSession}
          </p>
        </motion.div>

        <SessionList progress={progress} />
      </div>
    </div>
  );
};

export default Dashboard;
