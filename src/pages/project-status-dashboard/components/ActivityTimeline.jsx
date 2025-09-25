import React from 'react';
import Icon from '../../../components/AppIcon';

const ActivityTimeline = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'milestone':
        return 'Flag';
      case 'delivery':
        return 'Package';
      case 'feedback':
        return 'MessageSquare';
      case 'approval':
        return 'CheckCircle';
      case 'revision':
        return 'Edit';
      case 'meeting':
        return 'Video';
      default:
        return 'Circle';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'milestone':
        return 'text-primary bg-primary/10 border-primary/20';
      case 'delivery':
        return 'text-success bg-success/10 border-success/20';
      case 'feedback':
        return 'text-accent bg-accent/10 border-accent/20';
      case 'approval':
        return 'text-success bg-success/10 border-success/20';
      case 'revision':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'meeting':
        return 'text-secondary bg-secondary/10 border-secondary/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-terminal-bg rounded border border-primary/20 flex items-center justify-center">
          <Icon name="Activity" size={16} className="text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Recent Activity</h3>
          <p className="text-sm text-muted-foreground">Latest project updates and milestones</p>
        </div>
      </div>
      <div className="space-y-4">
        {activities?.map((activity, index) => (
          <div key={activity?.id} className="flex items-start space-x-4">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${getActivityColor(activity?.type)}`}>
                <Icon name={getActivityIcon(activity?.type)} size={14} />
              </div>
              {index < activities?.length - 1 && (
                <div className="w-px h-8 bg-border mt-2"></div>
              )}
            </div>
            
            <div className="flex-1 pb-4">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-medium text-foreground text-sm">{activity?.title}</h4>
                <span className="text-xs text-muted-foreground font-mono">{activity?.time}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{activity?.description}</p>
              
              {activity?.attachments && activity?.attachments?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {activity?.attachments?.map((attachment, idx) => (
                    <div key={idx} className="flex items-center space-x-2 bg-muted/50 rounded px-2 py-1 text-xs">
                      <Icon name="Paperclip" size={12} />
                      <span className="text-muted-foreground">{attachment}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <button className="flex items-center space-x-2 text-sm text-primary hover:text-primary/80 transition-smooth">
          <Icon name="MoreHorizontal" size={16} />
          <span>View all activity</span>
        </button>
      </div>
    </div>
  );
};

export default ActivityTimeline;