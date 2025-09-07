import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface TypewriterTextProps {
  text: string;
  delay?: number;
  speed?: number;
  className?: string;
  showCursor?: boolean;
  cursorChar?: string;
}

export function TypewriterText({ 
  text, 
  delay = 0, 
  speed = 50, 
  className = '', 
  showCursor = true, 
  cursorChar = '|' 
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [showCursorBlink, setShowCursorBlink] = useState(true);
  const previousText = useRef(text);
  const timersRef = useRef<(NodeJS.Timeout | number)[]>([]);

  // Clear all timers function
  const clearAllTimers = () => {
    timersRef.current.forEach(timer => clearTimeout(timer));
    timersRef.current = [];
  };

  // Reset component state when text changes (language switch)
  useEffect(() => {
    if (previousText.current !== text) {
      clearAllTimers();
      setDisplayedText('');
      setCurrentIndex(0);
      setIsTyping(false);
      setShowCursorBlink(true);
      previousText.current = text;
    }
  }, [text]);

  useEffect(() => {
    // Clear existing timers
    clearAllTimers();

    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        if (!isTyping) {
          const delayTimer = setTimeout(() => {
            setIsTyping(true);
          }, delay);
          timersRef.current.push(delayTimer);
        } else {
          setDisplayedText(text.slice(0, currentIndex + 1));
          setCurrentIndex(currentIndex + 1);
        }
      }, isTyping ? speed : 0);

      timersRef.current.push(timer);
    } else {
      // Typing completed, start cursor blinking
      if (showCursor) {
        const cursorTimer = setInterval(() => {
          setShowCursorBlink((prev) => !prev);
        }, 530);
        timersRef.current.push(cursorTimer);
      }
    }

    // Cleanup function
    return () => clearAllTimers();
  }, [currentIndex, text, delay, speed, isTyping, showCursor]);

  return (
    <motion.div 
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <span className="text-foreground font-bold">{displayedText}</span>
      {showCursor && isTyping && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
          className="text-[var(--theme-primary)] font-bold"
        >
          {cursorChar}
        </motion.span>
      )}
      {showCursor && !isTyping && currentIndex >= text.length && (
        <span 
          className={`text-[var(--theme-primary)] font-bold ${showCursorBlink ? 'opacity-100' : 'opacity-0'} transition-opacity duration-100`}
        >
          {cursorChar}
        </span>
      )}
    </motion.div>
  );
}