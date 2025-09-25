import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const CommandInput = ({ onCommandSubmit, suggestions = [], isProcessing = false }) => {
  const [input, setInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1);
  const inputRef = useRef(null);

  const availableCommands = [
    'start-project',
    'view-services', 
    'learn-more',
    'portfolio',
    'contact',
    'help',
    'clear',
    'about',
    'process',
    'pricing'
  ];

  const filteredSuggestions = availableCommands?.filter(cmd => 
    cmd?.toLowerCase()?.includes(input?.toLowerCase()) && input?.length > 0
  );

  useEffect(() => {
    if (inputRef?.current) {
      inputRef?.current?.focus();
    }
  }, []);

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    setInput(value);
    setShowSuggestions(value?.length > 0);
    setSelectedSuggestion(-1);
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Enter') {
      e?.preventDefault();
      if (selectedSuggestion >= 0) {
        executeCommand(filteredSuggestions?.[selectedSuggestion]);
      } else if (input?.trim()) {
        executeCommand(input?.trim());
      }
    } else if (e?.key === 'ArrowDown') {
      e?.preventDefault();
      setSelectedSuggestion(prev => 
        prev < filteredSuggestions?.length - 1 ? prev + 1 : prev
      );
    } else if (e?.key === 'ArrowUp') {
      e?.preventDefault();
      setSelectedSuggestion(prev => prev > 0 ? prev - 1 : -1);
    } else if (e?.key === 'Tab') {
      e?.preventDefault();
      if (filteredSuggestions?.length > 0) {
        const suggestion = selectedSuggestion >= 0 
          ? filteredSuggestions?.[selectedSuggestion] 
          : filteredSuggestions?.[0];
        setInput(suggestion);
        setShowSuggestions(false);
      }
    } else if (e?.key === 'Escape') {
      setShowSuggestions(false);
      setSelectedSuggestion(-1);
    }
  };

  const executeCommand = (command) => {
    setInput('');
    setShowSuggestions(false);
    setSelectedSuggestion(-1);
    onCommandSubmit(command);
  };

  const handleSuggestionClick = (suggestion) => {
    executeCommand(suggestion);
  };

  return (
    <div className="w-full max-w-4xl mx-auto relative">
      <div className="terminal-window">
        <div className="terminal-header flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="terminal-dots">
              <div className="terminal-dot red"></div>
              <div className="terminal-dot yellow"></div>
              <div className="terminal-dot green"></div>
            </div>
            <span className="text-terminal-text text-sm font-mono">
              contact-bridge — Command Interface
            </span>
          </div>
          <div className="flex items-center space-x-2">
            {isProcessing && (
              <div className="flex items-center space-x-1 text-primary text-xs">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <span className="font-mono">Processing...</span>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 bg-terminal-bg">
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-primary font-mono text-sm">contact-bridge:~$</span>
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Type a command..."
                disabled={isProcessing}
                className="w-full bg-transparent text-terminal-text font-mono text-sm border-none outline-none placeholder-terminal-comment"
              />
              {!input && !isProcessing && (
                <div className="absolute left-0 top-0 text-terminal-comment font-mono text-sm pointer-events-none">
                  <span className="terminal-cursor text-primary">▋</span>
                </div>
              )}
            </div>
            <button
              onClick={() => input?.trim() && executeCommand(input?.trim())}
              disabled={!input?.trim() || isProcessing}
              className="p-2 rounded bg-primary/10 text-primary hover:bg-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Icon name="Send" size={14} />
            </button>
          </div>

          {/* Auto-suggestions */}
          {showSuggestions && filteredSuggestions?.length > 0 && (
            <div className="bg-terminal-bg border border-primary/20 rounded-md mt-2 max-h-32 overflow-y-auto">
              {filteredSuggestions?.map((suggestion, index) => (
                <button
                  key={suggestion}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className={`w-full text-left px-4 py-2 font-mono text-sm transition-colors ${
                    index === selectedSuggestion
                      ? 'bg-primary/20 text-primary' :'text-terminal-text hover:bg-primary/10 hover:text-primary'
                  }`}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {/* Help text */}
          <div className="mt-4 pt-4 border-t border-primary/20">
            <div className="flex items-center justify-between text-xs text-terminal-comment">
              <div className="flex items-center space-x-4">
                <span className="flex items-center space-x-1">
                  <Icon name="CornerDownLeft" size={10} />
                  <span>Enter to execute</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Icon name="ArrowUp" size={10} />
                  <Icon name="ArrowDown" size={10} />
                  <span>Navigate</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="px-1 py-0.5 bg-terminal-comment/20 rounded text-xs">Tab</span>
                  <span>Autocomplete</span>
                </span>
              </div>
              <span>Type 'help' for available commands</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandInput;