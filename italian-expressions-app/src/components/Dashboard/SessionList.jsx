import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const SessionList = ({ progress }) => {
  const navigate = useNavigate();
  const totalSessions = 25;

  const getSessionInfo = (sessionNumber) => {
    const sessionData = progress[sessionNumber];
    const startId = (sessionNumber - 1) * 20 + 1;
    const endId = sessionNumber * 20;

    let status = 'Not Started';
    let buttonText = 'Start';
    let buttonColor = 'bg-primary hover:bg-primary-dark';

    if (sessionData) {
      if (sessionData.completed) {
        status = 'Completed';
        buttonText = 'Retry';
        buttonColor = 'bg-green-600 hover:bg-green-700';
      } else {
        status = 'In Progress';
        buttonText = 'Continue';
        buttonColor = 'bg-yellow-600 hover:bg-yellow-700';
      }
    }

    return {
      startId,
      endId,
      status,
      buttonText,
      buttonColor,
      score: sessionData?.score,
    };
  };

  return (
    <div className="bg-background-secondary rounded-lg p-6">
      <h2 className="text-xl font-bold text-white mb-4">Sessions</h2>
      <div className="space-y-3">
        {Array.from({ length: totalSessions }, (_, i) => i + 1).map((sessionNumber) => {
          const info = getSessionInfo(sessionNumber);

          return (
            <motion.div
              key={sessionNumber}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: sessionNumber * 0.02 }}
              className="bg-background-primary rounded-lg p-4 flex items-center justify-between hover:bg-gray-800 transition-colors"
            >
              <div className="flex-1">
                <h3 className="text-white font-semibold">
                  Session {sessionNumber}
                </h3>
                <p className="text-gray-400 text-sm">
                  #{info.startId} - #{info.endId}
                </p>
                <div className="flex items-center gap-3 mt-1">
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      info.status === 'Completed'
                        ? 'bg-green-600/20 text-green-400'
                        : info.status === 'In Progress'
                        ? 'bg-yellow-600/20 text-yellow-400'
                        : 'bg-gray-700 text-gray-400'
                    }`}
                  >
                    {info.status}
                  </span>
                  {info.score !== undefined && (
                    <span className="text-xs text-gray-400">
                      Score: {info.score}%
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={() => navigate(`/session/${sessionNumber}`)}
                className={`px-4 py-2 rounded-lg font-semibold text-white transition-colors ${info.buttonColor}`}
              >
                {info.buttonText}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default SessionList;
