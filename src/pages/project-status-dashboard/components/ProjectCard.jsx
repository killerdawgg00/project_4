import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectCard = ({ project, onViewDetails }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'In Progress':
        return 'text-primary bg-primary/10 border-primary/20';
      case 'Completed':
        return 'text-success bg-success/10 border-success/20';
      case 'On Hold':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'Review':
        return 'text-accent bg-accent/10 border-accent/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-success';
    if (progress >= 50) return 'bg-primary';
    if (progress >= 25) return 'bg-warning';
    return 'bg-error';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover-lift transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-foreground text-lg mb-2">{project?.name}</h3>
          <p className="text-muted-foreground text-sm mb-3">{project?.description}</p>
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project?.status)}`}>
            <div className="w-2 h-2 rounded-full bg-current mr-2 status-pulse"></div>
            {project?.status}
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-mono font-bold text-foreground">{project?.progress}%</div>
          <div className="text-xs text-muted-foreground">Complete</div>
        </div>
      </div>
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
          <span>Progress</span>
          <span>{project?.progress}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(project?.progress)}`}
            style={{ width: `${project?.progress}%` }}
          ></div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <div className="text-muted-foreground">Start Date</div>
          <div className="font-medium text-foreground">{project?.startDate}</div>
        </div>
        <div>
          <div className="text-muted-foreground">Due Date</div>
          <div className="font-medium text-foreground">{project?.dueDate}</div>
        </div>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={14} />
            <span>{project?.timeRemaining}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="FileText" size={14} />
            <span>{project?.deliverables} deliverables</span>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewDetails(project)}
          className="font-mono text-xs"
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default ProjectCard;