import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResourceCard = ({ 
  title, 
  description, 
  type, 
  downloadUrl, 
  estimatedTime, 
  difficulty, 
  tags = [],
  onDownload,
  onPreview 
}) => {
  const getTypeIcon = (type) => {
    switch (type) {
      case 'checklist': return 'CheckSquare';
      case 'template': return 'FileText';
      case 'guide': return 'BookOpen';
      case 'calculator': return 'Calculator';
      case 'worksheet': return 'Edit3';
      default: return 'File';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-600 bg-green-50';
      case 'intermediate': return 'text-yellow-600 bg-yellow-50';
      case 'advanced': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover-lift transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={getTypeIcon(type)} size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-lg">{title}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(difficulty)}`}>
                {difficulty}
              </span>
              {estimatedTime && (
                <span className="text-xs text-muted-foreground flex items-center">
                  <Icon name="Clock" size={12} className="mr-1" />
                  {estimatedTime}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
        {description}
      </p>
      {tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {tags?.map((tag, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-muted rounded-full text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="flex items-center space-x-2">
        {onPreview && (
          <Button
            variant="outline"
            size="sm"
            onClick={onPreview}
            iconName="Eye"
            iconPosition="left"
            className="flex-1"
          >
            Preview
          </Button>
        )}
        <Button
          variant="default"
          size="sm"
          onClick={onDownload}
          iconName="Download"
          iconPosition="left"
          className="flex-1"
        >
          Download
        </Button>
      </div>
    </div>
  );
};

export default ResourceCard;