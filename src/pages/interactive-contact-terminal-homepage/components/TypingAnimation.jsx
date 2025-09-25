import React, { useState, useEffect } from 'react';

const TypingAnimation = ({ 
  text, 
  speed = 50, 
  onComplete, 
  className = "",
  showCursor = true 
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (currentIndex < text?.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + text?.[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    } else if (!isComplete) {
      setIsComplete(true);
      if (onComplete) {
        setTimeout(onComplete, 500);
      }
    }
  }, [currentIndex, text, speed, onComplete, isComplete]);

  return (
    <span className={className}>
      {displayedText}
      {showCursor && !isComplete && (
        <span className="terminal-cursor text-primary">▋</span>
      )}
    </span>
  );
};

export default TypingAnimation;