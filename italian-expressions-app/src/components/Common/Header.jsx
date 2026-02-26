import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Header = ({ title = 'Italian Expressions Learning App' }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-background-secondary border-b border-gray-800 sticky top-0 z-50"
    >
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1
          className={`text-xl font-bold text-white ${!isHome ? 'cursor-pointer hover:text-primary transition-colors' : ''}`}
          onClick={() => !isHome && navigate('/')}
        >
          {title}
        </h1>
        {!isHome && (
          <button
            onClick={() => navigate('/')}
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            ← ダッシュボード
          </button>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
