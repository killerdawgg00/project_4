import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TutorialCard = ({ tutorial, onStart }) => {
  const getTypeIcon = (type) => {
    switch (type) {
      case 'video':
        return 'Play';
      case 'interactive':
        return 'MousePointer';
      case 'guide':
        return 'BookOpen';
      default:
        return 'FileText';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'video':
        return 'bg-red-500';
      case 'interactive':
        return 'bg-blue-500';
      case 'guide':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-700';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-700';
      case 'Advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        {tutorial?.thumbnail && (
          <img
            src={tutorial?.thumbnail}
            alt={tutorial?.title}
            className="w-full h-48 object-cover"
          />
        )}
        <div className="absolute top-4 left-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getTypeColor(tutorial?.type)}`}>
            <Icon name={getTypeIcon(tutorial?.type)} size={20} className="text-white" />
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(tutorial?.difficulty)}`}>
            {tutorial?.difficulty}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-black/60 backdrop-blur-sm rounded px-3 py-2 text-white text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={14} />
              <span>{tutorial?.duration}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-foreground">{tutorial?.title}</h3>
          <Icon name="ExternalLink" size={16} className="text-muted-foreground flex-shrink-0 ml-2" />
        </div>
        
        <p className="text-muted-foreground text-sm mb-4">{tutorial?.description}</p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={14} />
              <span>{tutorial?.completionRate} completion</span>
            </div>
            <span className="capitalize">{tutorial?.type}</span>
          </div>
        </div>
        
        <Button
          onClick={() => onStart?.(tutorial)}
          className="w-full"
          iconName={getTypeIcon(tutorial?.type)}
          iconPosition="left"
        >
          Start Tutorial
        </Button>
      </div>
    </div>
  );
};

export default TutorialCard;