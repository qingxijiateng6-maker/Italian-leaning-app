import { useState, useEffect } from 'react';
import { speakItalian, stopSpeech, isSpeechSupported } from '../utils/speechSynthesis';

// Custom hook for speech synthesis
export const useSpeech = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported(isSpeechSupported());

    // Cleanup on unmount
    return () => {
      stopSpeech();
    };
  }, []);

  // Speak text
  const speak = (text) => {
    if (!isSupported) {
      console.warn('Speech synthesis not supported');
      return false;
    }

    setIsSpeaking(true);
    const success = speakItalian(text, () => {
      setIsSpeaking(false);
    });

    if (!success) {
      setIsSpeaking(false);
    }

    return success;
  };

  // Stop speaking
  const stop = () => {
    stopSpeech();
    setIsSpeaking(false);
  };

  return {
    speak,
    stop,
    isSpeaking,
    isSupported,
  };
};

export default useSpeech;
