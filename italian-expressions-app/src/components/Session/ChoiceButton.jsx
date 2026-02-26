import React from 'react';
import { motion } from 'framer-motion';

const ChoiceButton = ({ choice, onClick, isSelected, isCorrect, isWrong, disabled }) => {
  let buttonClass = 'bg-background-primary hover:bg-gray-700 text-white border-2 border-gray-600';

  if (isSelected) {
    if (isCorrect) {
      buttonClass = 'bg-green-600 text-white border-2 border-green-400';
    } else if (isWrong) {
      buttonClass = 'bg-red-600 text-white border-2 border-red-400';
    }
  } else if (disabled && isCorrect) {
    // Show correct answer even if not selected
    buttonClass = 'bg-green-600/50 text-white border-2 border-green-400';
  }

  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      onClick={onClick}
      disabled={disabled}
      className={`w-full p-4 rounded-lg font-medium transition-all text-left ${buttonClass} ${
        disabled ? 'cursor-default' : 'cursor-pointer'
      }`}
    >
      {choice}
    </motion.button>
  );
};

export default ChoiceButton;
