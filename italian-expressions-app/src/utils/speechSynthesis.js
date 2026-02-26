// Speech synthesis utility for Italian text-to-speech

// Check if speech synthesis is available
export const isSpeechSupported = () => {
  return 'speechSynthesis' in window;
};

// Speak Italian text
export const speakItalian = (text, onEnd = null) => {
  if (!isSpeechSupported()) {
    console.warn('Speech synthesis not supported in this browser');
    return false;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'it-IT';
  utterance.rate = 0.9; // Slightly slower for learning
  utterance.pitch = 1.0;
  utterance.volume = 1.0;

  if (onEnd) {
    utterance.onend = onEnd;
  }

  utterance.onerror = (event) => {
    console.error('Speech synthesis error:', event);
  };

  window.speechSynthesis.speak(utterance);
  return true;
};

// Stop current speech
export const stopSpeech = () => {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
};

// Get Italian voices (if available)
export const getItalianVoices = () => {
  if (!isSpeechSupported()) {
    return [];
  }

  const voices = window.speechSynthesis.getVoices();
  return voices.filter(voice => voice.lang.startsWith('it'));
};
