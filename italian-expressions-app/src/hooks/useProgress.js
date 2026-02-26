import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';

// Custom hook for managing progress
export const useProgress = () => {
  const [progress, setProgress] = useLocalStorage(STORAGE_KEYS.PROGRESS, {});
  const [lastSession, setLastSession] = useLocalStorage(STORAGE_KEYS.LAST_SESSION, 1);
  const [history, setHistory] = useLocalStorage(STORAGE_KEYS.HISTORY, []);

  // Update session progress
  const updateSessionProgress = (sessionId, data) => {
    const newProgress = {
      ...progress,
      [sessionId]: {
        ...progress[sessionId],
        ...data,
        lastAttempt: new Date().toISOString().split('T')[0],
      },
    };
    setProgress(newProgress);
    setLastSession(sessionId);

    // Add to history if score is provided
    if (data.score !== undefined) {
      const newHistory = [
        ...history,
        {
          date: new Date().toISOString().split('T')[0],
          session: sessionId,
          score: data.score,
          timestamp: Date.now(),
        },
      ];
      setHistory(newHistory);
    }
  };

  // Get session status
  const getSessionStatus = (sessionId) => {
    const sessionData = progress[sessionId];
    if (!sessionData) return 'Not Started';
    if (sessionData.completed) return 'Completed';
    return 'In Progress';
  };

  // Get completed sessions count
  const getCompletedCount = () => {
    return Object.values(progress).filter(p => p.completed).length;
  };

  // Get next incomplete session
  const getNextIncompleteSession = (totalSessions = 25) => {
    for (let i = 1; i <= totalSessions; i++) {
      if (!progress[i] || !progress[i].completed) {
        return i;
      }
    }
    return 1; // Return to first if all completed
  };

  return {
    progress,
    lastSession,
    history,
    updateSessionProgress,
    getSessionStatus,
    getCompletedCount,
    getNextIncompleteSession,
  };
};

export default useProgress;
