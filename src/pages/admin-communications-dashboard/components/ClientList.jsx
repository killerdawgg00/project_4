import React from 'react';
import Icon from '../../../components/AppIcon';

const ClientList = ({ clients, selectedClient, onSelectClient, onMarkAsRead }) => {
  const formatTime = (timestamp) => {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffMs = now - messageTime;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-500/5';
      case 'medium': return 'border-l-yellow-500 bg-yellow-500/5';
      default: return 'border-l-green-500 bg-green-500/5';
    }
  };

  return (
    <div className="flex-1 overflow-y-auto">
      {clients?.map((client) => (
        <button
          key={client?.id}
          onClick={() => onSelectClient(client)}
          className={`w-full p-4 border-b border-border text-left hover:bg-muted/50 transition-smooth ${
            selectedClient?.id === client?.id ? 'bg-muted border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'
          } ${getPriorityColor(client?.priority)}`}
        >
          <div className="flex items-start space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-border">
                <img 
                  src={client?.avatar} 
                  alt={client?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {client?.status === 'active' && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-background"></div>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-semibold text-foreground text-sm truncate font-mono">{client?.name}</h4>
                <div className="flex items-center space-x-1">
                  {client?.unreadCount > 0 && (
                    <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full font-mono">
                      {client?.unreadCount}
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground font-mono">
                    {formatTime(client?.lastMessageTime)}
                  </span>
                </div>
              </div>
              
              <p className="text-xs text-muted-foreground mb-1 font-mono">{client?.company}</p>
              
              <p className="text-sm text-muted-foreground truncate font-mono">
                {client?.lastMessage}
              </p>
              
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    client?.projectPhase === 'development' ? 'bg-blue-500' :
                    client?.projectPhase === 'design' ? 'bg-purple-500' :
                    client?.projectPhase === 'completed'? 'bg-success' : 'bg-muted-foreground'
                  }`}></div>
                  <span className="text-xs text-muted-foreground font-mono capitalize">
                    {client?.projectPhase}
                  </span>
                </div>
                
                <div className="flex items-center space-x-1">
                  {client?.priority === 'high' && (
                    <Icon name="AlertTriangle" size={12} className="text-red-500" />
                  )}
                  {client?.unreadCount > 0 && (
                    <button
                      onClick={(e) => {
                        e?.stopPropagation();
                        onMarkAsRead(client?.id);
                      }}
                      className="hover:text-primary transition-smooth"
                    >
                      <Icon name="Check" size={12} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </button>
      ))}
      
      {clients?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Users" size={32} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground font-mono">No clients found</p>
        </div>
      )}
    </div>
  );
};

export default ClientList;