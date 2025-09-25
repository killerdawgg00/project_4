import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickHelpWidget = () => {
  const quickLinks = [
    {
      id: 'start-guide',
      title: 'Getting Started Guide',
      description: 'New to the platform? Start here',
      icon: 'Rocket',
      color: 'text-green-600'
    },
    {
      id: 'video-tutorials',
      title: 'Video Tutorials',
      description: 'Step-by-step visual guides',
      icon: 'PlayCircle',
      color: 'text-blue-600'
    },
    {
      id: 'contact-support',
      title: 'Contact Support',
      description: 'Get help from our team',
      icon: 'MessageCircle',
      color: 'text-purple-600'
    },
    {
      id: 'system-status',
      title: 'System Status',
      description: 'Check service availability',
      icon: 'Activity',
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-foreground mb-3">Quick Help</h4>
        <div className="space-y-2">
          {quickLinks?.map((link) => (
            <button
              key={link?.id}
              className="w-full text-left p-3 rounded-lg hover:bg-muted transition-colors group"
            >
              <div className="flex items-start space-x-3">
                <Icon name={link?.icon} size={16} className={link?.color} />
                <div className="flex-1">
                  <div className="font-medium text-foreground text-sm group-hover:text-primary transition-colors">
                    {link?.title}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {link?.description}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      <div className="border-t border-border pt-6">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="Lightbulb" size={16} className="text-white" />
            </div>
            <div>
              <h5 className="font-medium text-blue-900 mb-1">Need Help?</h5>
              <p className="text-blue-700 text-sm mb-3">
                Can't find what you're looking for? Our support team is here to help.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="border-blue-300 text-blue-700 hover:bg-blue-100"
                iconName="MessageCircle"
                iconPosition="left"
              >
                Get Support
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-border pt-6">
        <h5 className="font-medium text-foreground mb-3">Popular This Week</h5>
        <div className="space-y-3">
          {[
            'How to set up notifications',
            'Managing project deliverables',
            'Billing and payment issues',
            'Account security settings'
          ]?.map((item, index) => (
            <button
              key={index}
              className="w-full text-left text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickHelpWidget;