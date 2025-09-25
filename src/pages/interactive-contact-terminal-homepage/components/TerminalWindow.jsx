import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';

const TerminalWindow = ({ onCommandExecute, isTyping, currentLine }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const terminalRef = useRef(null);

  useEffect(() => {
    if (terminalRef?.current) {
      terminalRef.current.scrollTop = terminalRef?.current?.scrollHeight;
    }
  }, [currentLine]);

  return (
    <div className="terminal-window w-full max-w-4xl mx-auto">
      {/* Terminal Header */}
      <div className="terminal-header flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="terminal-dots">
            <div className="terminal-dot red"></div>
            <div className="terminal-dot yellow"></div>
            <div className="terminal-dot green"></div>
          </div>
          <span className="text-terminal-text text-sm font-mono">
            contact-bridge — Terminal
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="text-terminal-comment hover:text-terminal-text transition-colors"
          >
            <Icon name={isMinimized ? "Maximize2" : "Minimize2"} size={14} />
          </button>
        </div>
      </div>

      {/* Terminal Content */}
      {!isMinimized && (
        <div 
          ref={terminalRef}
          className="p-6 h-96 overflow-y-auto bg-terminal-bg text-terminal-text font-mono text-sm leading-relaxed"
        >
          {/* Welcome Message */}
          <div className="mb-4">
            <div className="text-primary mb-2">
              ╭─ Contact Bridge Terminal v2.1.0
            </div>
            <div className="text-terminal-comment mb-1">
              │ Professional project inquiries made simple
            </div>
            <div className="text-terminal-comment mb-4">
              ╰─ Type 'help' for available commands
            </div>
          </div>

          {/* Current Prompt */}
          <div className="flex items-center">
            <span className="text-primary mr-2">contact-bridge:~$</span>
            <span className="text-terminal-text">
              {currentLine}
              {isTyping && (
                <span className="terminal-cursor text-primary">▋</span>
              )}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TerminalWindow;