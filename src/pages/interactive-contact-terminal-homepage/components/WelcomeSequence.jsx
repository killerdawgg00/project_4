import React, { useState, useEffect } from 'react';
import TypingAnimation from './TypingAnimation';

const WelcomeSequence = ({ onSequenceComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const welcomeMessages = [
    "Welcome to Contact Bridge",
    "Professional project inquiries made simple",
    "Ready to start your next project?",
    "Type a command or select from suggestions below..."
  ];

  const handleStepComplete = () => {
    if (currentStep < welcomeMessages?.length - 1) {
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 800);
    } else {
      setTimeout(() => {
        setIsVisible(false);
        if (onSequenceComplete) {
          onSequenceComplete();
        }
      }, 1500);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="terminal-window">
        <div className="terminal-header flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="terminal-dots">
              <div className="terminal-dot red"></div>
              <div className="terminal-dot yellow"></div>
              <div className="terminal-dot green"></div>
            </div>
            <span className="text-terminal-text text-sm font-mono">
              contact-bridge — Welcome
            </span>
          </div>
        </div>

        <div className="p-6 bg-terminal-bg text-terminal-text font-mono text-sm leading-relaxed min-h-48">
          <div className="space-y-4">
            {welcomeMessages?.slice(0, currentStep + 1)?.map((message, index) => (
              <div key={index} className="flex items-start">
                <span className="text-primary mr-2 flex-shrink-0">
                  {index === 0 ? '╭─' : index === welcomeMessages?.length - 1 ? '╰─' : '│'}
                </span>
                {index === currentStep ? (
                  <TypingAnimation
                    text={message}
                    speed={30}
                    onComplete={handleStepComplete}
                    className={index === 0 ? 'text-primary font-bold' : 'text-terminal-text'}
                  />
                ) : (
                  <span className={index === 0 ? 'text-primary font-bold' : 'text-terminal-text'}>
                    {message}
                  </span>
                )}
              </div>
            ))}
          </div>

          {currentStep === welcomeMessages?.length - 1 && (
            <div className="mt-6 pt-4 border-t border-primary/20">
              <div className="flex items-center space-x-2 text-terminal-comment text-xs">
                <span>●</span>
                <span>System initialized successfully</span>
              </div>
              <div className="flex items-center space-x-2 text-terminal-comment text-xs mt-1">
                <span>●</span>
                <span>Ready for user input</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WelcomeSequence;