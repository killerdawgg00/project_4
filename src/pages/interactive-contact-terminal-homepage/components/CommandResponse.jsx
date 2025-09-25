import React from 'react';

import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommandResponse = ({ command, response, onClose }) => {
  const getCommandIcon = (cmd) => {
    const iconMap = {
      'start-project': 'Play',
      'view-services': 'Briefcase',
      'learn-more': 'BookOpen',
      'portfolio': 'FolderOpen',
      'contact': 'Mail',
      'help': 'HelpCircle',
      'about': 'Info',
      'process': 'GitBranch',
      'pricing': 'DollarSign'
    };
    return iconMap?.[cmd] || 'Terminal';
  };

  const getResponseContent = () => {
    switch (command) {
      case 'help':
        return (
          <div className="space-y-4">
            <div className="text-primary font-bold">Available Commands:</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              {[
                { cmd: 'start-project', desc: 'Begin a new project inquiry' },
                { cmd: 'view-services', desc: 'Explore available services' },
                { cmd: 'learn-more', desc: 'About Contact Bridge process' },
                { cmd: 'portfolio', desc: 'View past project examples' },
                { cmd: 'contact', desc: 'Direct contact information' },
                { cmd: 'about', desc: 'Company information' },
                { cmd: 'process', desc: 'Our development methodology' },
                { cmd: 'pricing', desc: 'Service pricing information' }
              ]?.map(({ cmd, desc }) => (
                <div key={cmd} className="flex items-start space-x-2">
                  <span className="text-primary font-mono">{cmd}</span>
                  <span className="text-terminal-comment">- {desc}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'start-project':
        return (
          <div className="space-y-4">
            <div className="text-primary font-bold">Ready to start your project?</div>
            <div className="text-terminal-text">
              Let's gather some information about your project requirements.
              This will help us provide you with the most accurate timeline and quote.
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <Button variant="default" className="font-mono">
                <Icon name="Play" size={14} className="mr-2" />
                Start Project Form
              </Button>
              <Button variant="outline" className="font-mono">
                <Icon name="Calendar" size={14} className="mr-2" />
                Schedule Consultation
              </Button>
            </div>
          </div>
        );

      case 'view-services':
        return (
          <div className="space-y-4">
            <div className="text-primary font-bold">Our Services:</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'Web Development', desc: 'Custom websites and web applications' },
                { name: 'Mobile Apps', desc: 'iOS and Android applications' },
                { name: 'E-commerce', desc: 'Online stores and marketplaces' },
                { name: 'API Development', desc: 'Backend services and integrations' },
                { name: 'UI/UX Design', desc: 'User interface and experience design' },
                { name: 'Consulting', desc: 'Technical consultation and planning' }
              ]?.map((service) => (
                <div key={service?.name} className="border border-primary/20 rounded p-3">
                  <div className="text-primary font-medium">{service?.name}</div>
                  <div className="text-terminal-comment text-sm">{service?.desc}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-4">
            <div className="text-primary font-bold">Contact Information:</div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <Icon name="Mail" size={16} className="text-primary" />
                <span className="text-terminal-text">hello@contactbridge.dev</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Phone" size={16} className="text-primary" />
                <span className="text-terminal-text">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="MapPin" size={16} className="text-primary" />
                <span className="text-terminal-text">San Francisco, CA</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Clock" size={16} className="text-primary" />
                <span className="text-terminal-text">Mon-Fri, 9AM-6PM PST</span>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-2">
            <div className="text-primary">Command executed: {command}</div>
            <div className="text-terminal-text">{response || "Command processed successfully."}</div>
          </div>
        );
    }
  };

  if (!command) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mt-6">
      <div className="terminal-window">
        <div className="terminal-header flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="terminal-dots">
              <div className="terminal-dot red"></div>
              <div className="terminal-dot yellow"></div>
              <div className="terminal-dot green"></div>
            </div>
            <span className="text-terminal-text text-sm font-mono">
              contact-bridge — {command}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-terminal-comment hover:text-terminal-text transition-colors"
          >
            <Icon name="X" size={14} />
          </button>
        </div>

        <div className="p-6 bg-terminal-bg text-terminal-text font-mono text-sm leading-relaxed">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name={getCommandIcon(command)} size={16} className="text-primary" />
            <span className="text-primary">$ {command}</span>
          </div>
          
          <div className="ml-6">
            {getResponseContent()}
          </div>

          <div className="mt-6 pt-4 border-t border-primary/20 flex items-center justify-between">
            <div className="text-xs text-terminal-comment">
              Command completed successfully
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="font-mono text-xs text-terminal-comment hover:text-terminal-text"
              >
                Close
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-xs"
              >
                <Icon name="Copy" size={12} className="mr-1" />
                Copy
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandResponse;