import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const MessageThread = ({ messages, currentUser, onSendMessage }) => {
  const [newMessage, setNewMessage] = useState('');
  const [attachments, setAttachments] = useState([]);

  const handleSendMessage = () => {
    if (newMessage?.trim() || attachments?.length > 0) {
      onSendMessage({
        content: newMessage,
        attachments: attachments
      });
      setNewMessage('');
      setAttachments([]);
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e?.target?.files || []);
    const newAttachments = files?.map(file => ({
      name: file?.name,
      size: `${(file?.size / 1024)?.toFixed(1)} KB`,
      type: file?.type
    }));
    setAttachments([...attachments, ...newAttachments]);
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
    <div className="bg-card border border-border rounded-lg flex flex-col" style={{ height: '500px' }}>
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-terminal-bg rounded border border-primary/20 flex items-center justify-center">
            <Icon name="MessageSquare" size={16} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground font-mono">Thread View</h3>
            <p className="text-sm text-muted-foreground font-mono">Real-time client communication</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-xs text-muted-foreground font-mono">Live</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages?.map((message, index) => {
          const isAdmin = message?.senderType === 'admin';
          const showDate = index === 0 || 
            formatDate(message?.timestamp) !== formatDate(messages?.[index - 1]?.timestamp);

          return (
            <div key={message?.id}>
              {showDate && (
                <div className="text-center mb-4">
                  <span className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full font-mono">
                    {formatDate(message?.timestamp)}
                  </span>
                </div>
              )}
              
              <div className={`flex ${isAdmin ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs lg:max-w-md ${isAdmin ? 'order-2' : 'order-1'}`}>
                  {!isAdmin && (
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center border border-border">
                        <Icon name="User" size={12} className="text-muted-foreground" />
                      </div>
                      <span className="text-xs font-medium text-foreground font-mono">{message?.sender}</span>
                    </div>
                  )}
                  
                  <div className={`rounded-lg px-4 py-2 ${
                    isAdmin 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted text-foreground'
                  }`}>
                    <p className="text-sm font-mono">{message?.content}</p>
                    
                    {message?.attachments?.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {message?.attachments?.map((attachment, idx) => (
                          <div key={idx} className="flex items-center space-x-2 p-2 bg-black/10 rounded border">
                            <Icon name="Paperclip" size={12} />
                            <span className="text-xs font-mono">{attachment?.name}</span>
                            <span className="text-xs text-muted-foreground font-mono">({attachment?.size})</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className={`text-xs text-muted-foreground mt-1 font-mono ${
                    isAdmin ? 'text-right' : 'text-left'
                  }`}>
                    {formatTime(message?.timestamp)}
                    {isAdmin && (
                      <Icon name="Check" size={12} className="inline ml-1 text-success" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4 border-t border-border">
        {/* Attachments Preview */}
        {attachments?.length > 0 && (
          <div className="mb-3 space-y-2">
            {attachments?.map((attachment, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                <div className="flex items-center space-x-2">
                  <Icon name="Paperclip" size={14} className="text-muted-foreground" />
                  <span className="text-sm font-mono">{attachment?.name}</span>
                  <span className="text-xs text-muted-foreground font-mono">({attachment?.size})</span>
                </div>
                <button
                  onClick={() => setAttachments(attachments?.filter((_, i) => i !== index))}
                  className="text-muted-foreground hover:text-destructive transition-smooth"
                >
                  <Icon name="X" size={14} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-end space-x-2">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Type your admin response..."
              value={newMessage}
              onChange={(e) => setNewMessage(e?.target?.value)}
              onKeyPress={handleKeyPress}
              className="resize-none font-mono"
            />
          </div>
          <div className="flex space-x-1">
            <input
              type="file"
              multiple
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="p-2 text-muted-foreground hover:text-foreground cursor-pointer transition-smooth"
            >
              <Icon name="Paperclip" size={16} />
            </label>
            <Button
              variant="default"
              size="sm"
              onClick={handleSendMessage}
              disabled={!newMessage?.trim() && attachments?.length === 0}
              iconName="Send"
              className="font-mono"
            >
            </Button>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground font-mono">
          <span>Enter to send • Shift+Enter for new line</span>
          <div className="flex items-center space-x-2">
            <span>{newMessage?.length}/500</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageThread;