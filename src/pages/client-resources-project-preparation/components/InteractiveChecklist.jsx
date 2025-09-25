import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const InteractiveChecklist = ({ title, items, category, onComplete }) => {
  const [checkedItems, setCheckedItems] = useState({});
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const completedCount = Object.values(checkedItems)?.filter(Boolean)?.length;
    const progressPercent = (completedCount / items?.length) * 100;
    setProgress(progressPercent);
    
    if (progressPercent === 100 && onComplete) {
      onComplete(category);
    }
  }, [checkedItems, items?.length, category, onComplete]);

  const handleItemCheck = (itemId, checked) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: checked
    }));
  };

  const resetChecklist = () => {
    setCheckedItems({});
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'planning': return 'Target';
      case 'content': return 'FileText';
      case 'technical': return 'Settings';
      case 'design': return 'Palette';
      case 'launch': return 'Rocket';
      default: return 'CheckSquare';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'planning': return 'text-blue-600 bg-blue-50';
      case 'content': return 'text-green-600 bg-green-50';
      case 'technical': return 'text-purple-600 bg-purple-50';
      case 'design': return 'text-pink-600 bg-pink-50';
      case 'launch': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getCategoryColor(category)}`}>
            <Icon name={getCategoryIcon(category)} size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-lg">{title}</h3>
            <p className="text-sm text-muted-foreground">
              {Object.values(checkedItems)?.filter(Boolean)?.length} of {items?.length} completed
            </p>
          </div>
        </div>
        
        {progress > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetChecklist}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset
          </Button>
        )}
      </div>
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Progress</span>
          <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary rounded-full h-2 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      {/* Checklist Items */}
      <div className="space-y-3">
        {items?.map((item) => (
          <div 
            key={item?.id}
            className={`border border-border rounded-lg p-4 transition-smooth ${
              checkedItems?.[item?.id] ? 'bg-primary/5 border-primary/20' : 'bg-background'
            }`}
          >
            <div className="flex items-start space-x-3">
              <Checkbox
                checked={checkedItems?.[item?.id] || false}
                onChange={(e) => handleItemCheck(item?.id, e?.target?.checked)}
                className="mt-1"
              />
              <div className="flex-1">
                <h4 className={`font-medium ${checkedItems?.[item?.id] ? 'text-primary line-through' : 'text-foreground'}`}>
                  {item?.title}
                </h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {item?.description}
                </p>
                {item?.tips && (
                  <div className="mt-2 p-2 bg-accent/10 rounded border-l-2 border-accent">
                    <p className="text-xs text-muted-foreground flex items-start">
                      <Icon name="Lightbulb" size={12} className="mr-1 mt-0.5 text-accent flex-shrink-0" />
                      {item?.tips}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Completion Message */}
      {progress === 100 && (
        <div className="mt-6 p-4 bg-success/10 border border-success/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={20} className="text-success" />
            <div>
              <h4 className="font-medium text-success">Checklist Complete!</h4>
              <p className="text-sm text-muted-foreground">
                Great job! You've completed all items in this checklist.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveChecklist;