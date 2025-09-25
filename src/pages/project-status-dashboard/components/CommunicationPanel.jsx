import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CommunicationPanel = ({ messages, onSendMessage }) => {
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (newMessage?.trim()) {
      onSendMessage(newMessage);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg flex flex-col h-96">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-terminal-bg rounded border border-primary/20 flex items-center justify-center">
            <Icon name="MessageSquare" size={16} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Project Communication</h3>
            <p className="text-sm text-muted-foreground">Direct line with your project team</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full status-pulse"></div>
          <span className="text-xs text-muted-foreground">Online</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages?.map((message, index) => {
          const isCurrentUser = message?.sender === 'You';
          const showDate = index === 0 || 
            formatDate(message?.timestamp) !== formatDate(messages?.[index - 1]?.timestamp);

          return (
            <div key={message?.id}>
              {showDate && (
                <div className="text-center mb-4">
                  <span className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full">
                    {formatDate(message?.timestamp)}
                  </span>
                </div>
              )}
              <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs lg:max-w-md ${isCurrentUser ? 'order-2' : 'order-1'}`}>
                  {!isCurrentUser && (
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                        <Icon name="User" size={12} className="text-primary" />
                      </div>
                      <span className="text-xs font-medium text-foreground">{message?.sender}</span>
                    </div>
                  )}
                  
                  <div className={`rounded-lg px-4 py-2 ${
                    isCurrentUser 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted text-foreground'
                  }`}>
                    <p className="text-sm">{message?.content}</p>
                    {message?.attachment && (
                      <div className="mt-2 p-2 bg-black/10 rounded border">
                        <div className="flex items-center space-x-2">
                          <Icon name="Paperclip" size={14} />
                          <span className="text-xs">{message?.attachment?.name}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className={`text-xs text-muted-foreground mt-1 ${
                    isCurrentUser ? 'text-right' : 'text-left'
                  }`}>
                    {formatTime(message?.timestamp)}
                    {isCurrentUser && message?.read && (
                      <Icon name="CheckCheck" size={12} className="inline ml-1" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex justify-start">
            <div className="max-w-xs">
              <div className="flex items-center space-x-2 mb-1">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon name="User" size={12} className="text-primary" />
                </div>
                <span className="text-xs font-medium text-foreground">Project Manager</span>
              </div>
              <div className="bg-muted rounded-lg px-4 py-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="p-4 border-t border-border">
        <div className="flex items-end space-x-2">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e?.target?.value)}
              onKeyPress={handleKeyPress}
              className="resize-none"
            />
          </div>
          <Button
            variant="default"
            size="sm"
            onClick={handleSendMessage}
            disabled={!newMessage?.trim()}
            iconName="Send"
            className="font-mono"
          >
          </Button>
        </div>
        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
          <span>Press Enter to send, Shift+Enter for new line</span>
          <div className="flex items-center space-x-2">
            <button className="hover:text-foreground transition-smooth">
              <Icon name="Paperclip" size={14} />
            </button>
            <button className="hover:text-foreground transition-smooth">
              <Icon name="Smile" size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunicationPanel;