import { useState, useCallback, useEffect, useRef } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

const voiceCommands = [
  'More information about BigEBrains',
  'IT Strategy & Consulting',
  'Connect me with Sales',
  'Industry Solutions',
  'Value Propositions'
];

export const useVoiceRecognition = (onResult: (text: string) => void) => {
  const [isListening, setIsListening] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();
  
  const {
    transcript,
    resetTranscript,
    browserSupportsSpeechRecognition,
    isMicrophoneAvailable
  } = useSpeechRecognition({
    commands: [
      {
        command: voiceCommands,
        callback: (command: string) => handleSpeechEnd(command),
        isFuzzyMatch: true,
        fuzzyMatchingThreshold: 0.8
      },
      {
        command: '*',
        callback: (text: string) => handleSpeechEnd(text)
      }
    ]
  });

  const handleSpeechEnd = useCallback((text: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      if (text.trim()) {
        onResult(text);
        stopListening();
      }
    }, 1000); // Wait 1 second after speech ends before processing
  }, [onResult]);

  useEffect(() => {
    if (transcript) {
      handleSpeechEnd(transcript);
    }
  }, [transcript, handleSpeechEnd]);

  const startListening = useCallback(async () => {
    try {
      resetTranscript();
      await SpeechRecognition.startListening({ 
        continuous: false // Changed to false to auto-stop after speech
      });
      setIsListening(true);
    } catch (error) {
      console.error('Error starting voice recognition:', error);
      setIsListening(false);
    }
  }, [resetTranscript]);

  const stopListening = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    SpeechRecognition.stopListening();
    setIsListening(false);
    resetTranscript();
  }, [resetTranscript]);

  return {
    isListening,
    startListening,
    stopListening,
    browserSupportsSpeechRecognition: browserSupportsSpeechRecognition && isMicrophoneAvailable
  };
};
