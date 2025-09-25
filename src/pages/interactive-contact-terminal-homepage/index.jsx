import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';

import WelcomeSequence from './components/WelcomeSequence';
import CommandInput from './components/CommandInput';
import CommandSuggestions from './components/CommandSuggestions';
import CommandResponse from './components/CommandResponse';

const InteractiveContactTerminalHomepage = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [showCommandInput, setShowCommandInput] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [currentCommand, setCurrentCommand] = useState('');
  const [commandResponse, setCommandResponse] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Auto-show suggestions after welcome sequence
    const timer = setTimeout(() => {
      if (!showWelcome) {
        setShowSuggestions(true);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [showWelcome]);

  const handleWelcomeComplete = () => {
    setShowWelcome(false);
    setShowCommandInput(true);
  };

  const handleCommandSubmit = async (command) => {
    setIsProcessing(true);
    setCurrentCommand(command);
    setShowSuggestions(false);

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Handle navigation commands
    const navigationCommands = {
      'view-services': '/provider-profile-credentials',
      'learn-more': '/client-resources-project-preparation',
      'portfolio': '/project-status-dashboard',
      'dashboard': '/project-status-dashboard'
    };

    if (navigationCommands?.[command]) {
      window.location.href = navigationCommands?.[command];
      return;
    }

    // Set response for display commands
    setCommandResponse(getCommandResponse(command));
    setIsProcessing(false);
  };

  const handleCommandSelect = (command) => {
    handleCommandSubmit(command);
  };

  const getCommandResponse = (command) => {
    const responses = {
      'help': 'Available commands displayed',
      'start-project': 'Project inquiry form ready',
      'contact': 'Contact information displayed',
      'about': 'Contact Bridge is a professional project inquiry platform that streamlines the client onboarding process through an intuitive terminal interface.',
      'process': 'Our development process follows agile methodologies with clear milestones, regular communication, and transparent progress tracking.',
      'pricing': 'Pricing varies by project scope and complexity. Contact us for a detailed quote based on your specific requirements.',
      'clear': 'Terminal cleared'
    };
    return responses?.[command] || `Command "${command}" executed successfully.`;
  };

  const handleCloseResponse = () => {
    setCurrentCommand('');
    setCommandResponse('');
    setShowSuggestions(true);
  };

  const stats = [
    { label: 'Projects Completed', value: '150+', icon: 'CheckCircle' },
    { label: 'Happy Clients', value: '98%', icon: 'Heart' },
    { label: 'Response Time', value: '<2hrs', icon: 'Clock' },
    { label: 'Success Rate', value: '99.5%', icon: 'TrendingUp' }
  ];

  const features = [
    {
      title: 'Terminal Interface',
      description: 'Familiar command-line experience for developers',
      icon: 'Terminal',
      color: 'text-primary'
    },
    {
      title: 'Smart Suggestions',
      description: 'Auto-complete and contextual help',
      icon: 'Lightbulb',
      color: 'text-accent-foreground'
    },
    {
      title: 'Quick Response',
      description: 'Fast project inquiry processing',
      icon: 'Zap',
      color: 'text-warning-foreground'
    },
    {
      title: 'Professional Service',
      description: 'Enterprise-grade project management',
      icon: 'Shield',
      color: 'text-success'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-20 px-6 bg-gradient-to-br from-background via-background to-muted/20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          
          <div className="relative max-w-7xl mx-auto">
            {/* Welcome Sequence */}
            {showWelcome && (
              <WelcomeSequence onSequenceComplete={handleWelcomeComplete} />
            )}

            {/* Command Input */}
            {showCommandInput && !currentCommand && (
              <div className="space-y-6">
                <CommandInput
                  onCommandSubmit={handleCommandSubmit}
                  isProcessing={isProcessing}
                />
                
                <CommandSuggestions
                  onCommandSelect={handleCommandSelect}
                  isVisible={showSuggestions}
                />
              </div>
            )}

            {/* Command Response */}
            {currentCommand && (
              <CommandResponse
                command={currentCommand}
                response={commandResponse}
                onClose={handleCloseResponse}
              />
            )}

            {/* Quick Stats */}
            {!showWelcome && !currentCommand && (
              <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats?.map((stat) => (
                  <div
                    key={stat?.label}
                    className="text-center p-4 rounded-lg border border-border hover:border-primary/50 transition-smooth hover-lift"
                  >
                    <div className="flex items-center justify-center mb-2">
                      <Icon name={stat?.icon} size={20} className="text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground font-mono">
                      {stat?.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat?.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Features Section */}
        {!showWelcome && !currentCommand && (
          <section className="py-20 px-6 bg-muted/30">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Why Choose Contact Bridge?
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Experience a new way to connect with professional service providers
                  through our innovative terminal interface.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features?.map((feature) => (
                  <div
                    key={feature?.title}
                    className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-smooth hover-lift"
                  >
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                      <Icon name={feature?.icon} size={24} className={feature?.color} />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature?.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature?.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Navigation Section */}
        {!showWelcome && !currentCommand && (
          <section className="py-20 px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Explore More
                </h2>
                <p className="text-muted-foreground">
                  Discover our services, process, and portfolio
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link
                  to="/provider-profile-credentials"
                  className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-smooth hover-lift"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon name="User" size={24} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    Provider Profile
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Learn about our credentials, experience, and expertise
                  </p>
                </Link>

                <Link
                  to="/client-resources-project-preparation"
                  className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-smooth hover-lift"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 mb-4 group-hover:bg-accent/20 transition-colors">
                    <Icon name="BookOpen" size={24} className="text-accent-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent-foreground transition-colors">
                    Client Resources
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Project preparation guides and helpful resources
                  </p>
                </Link>

                <Link
                  to="/project-status-dashboard"
                  className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-smooth hover-lift"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-success/10 mb-4 group-hover:bg-success/20 transition-colors">
                    <Icon name="BarChart3" size={24} className="text-success" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-success transition-colors">
                    Project Dashboard
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Track project status and communication
                  </p>
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="py-12 px-6 bg-terminal-bg text-terminal-text">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-primary/20 rounded border border-primary/40 flex items-center justify-center">
                  <span className="text-primary font-mono text-sm font-bold">CB</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono font-medium text-sm">Contact Bridge</span>
                  <span className="font-mono text-xs text-terminal-comment">
                    Professional project inquiries made simple
                  </span>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm">
                <span className="text-terminal-comment">
                  © {new Date()?.getFullYear()} Contact Bridge. All rights reserved.
                </span>
                <div className="flex items-center space-x-4">
                  <a href="#" className="text-terminal-comment hover:text-primary transition-colors">
                    Privacy
                  </a>
                  <a href="#" className="text-terminal-comment hover:text-primary transition-colors">
                    Terms
                  </a>
                  <a href="#" className="text-terminal-comment hover:text-primary transition-colors">
                    Support
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default InteractiveContactTerminalHomepage;