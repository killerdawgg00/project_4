import React from 'react';
import Icon from '../../../components/AppIcon';

const CommandSuggestions = ({ onCommandSelect, isVisible }) => {
  const commands = [
    {
      command: 'start-project',
      description: 'Begin a new project inquiry',
      icon: 'Play',
      category: 'action'
    },
    {
      command: 'view-services',
      description: 'Explore available services',
      icon: 'Briefcase',
      category: 'info'
    },
    {
      command: 'learn-more',
      description: 'About Contact Bridge process',
      icon: 'BookOpen',
      category: 'info'
    },
    {
      command: 'portfolio',
      description: 'View past project examples',
      icon: 'FolderOpen',
      category: 'info'
    },
    {
      command: 'contact',
      description: 'Direct contact information',
      icon: 'Mail',
      category: 'action'
    },
    {
      command: 'help',
      description: 'Show all available commands',
      icon: 'HelpCircle',
      category: 'system'
    }
  ];

  if (!isVisible) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mt-6">
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Terminal" size={16} className="text-primary" />
          <h3 className="text-sm font-mono font-medium text-foreground">
            Quick Commands
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {commands?.map((cmd) => (
            <button
              key={cmd?.command}
              onClick={() => onCommandSelect(cmd?.command)}
              className="flex items-center space-x-3 p-3 rounded-md border border-border hover:border-primary/50 hover:bg-primary/5 transition-smooth text-left group"
            >
              <div className={`p-2 rounded ${
                cmd?.category === 'action' ? 'bg-primary/10 text-primary' :
                cmd?.category === 'info' ? 'bg-accent/10 text-accent-foreground' :
                'bg-muted text-muted-foreground'
              }`}>
                <Icon name={cmd?.icon} size={14} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-mono text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {cmd?.command}
                </div>
                <div className="text-xs text-muted-foreground truncate">
                  {cmd?.description}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono">
              Tip: Type any command or click to execute
            </span>
            <div className="flex items-center space-x-1">
              <Icon name="Keyboard" size={12} />
              <span>Tab for autocomplete</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandSuggestions;