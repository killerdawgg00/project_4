import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { 
      name: 'Terminal', 
      path: '/interactive-contact-terminal-homepage',
      icon: 'Terminal'
    },
    { 
      name: 'Profile', 
      path: '/provider-profile-credentials',
      icon: 'User'
    },
    { 
      name: 'Resources', 
      path: '/client-resources-project-preparation',
      icon: 'BookOpen'
    },
    { 
      name: 'Dashboard', 
      path: '/project-status-dashboard',
      icon: 'BarChart3'
    }
  ];

  const moreItems = [
    { name: 'Settings', path: '/settings', icon: 'Settings' },
    { name: 'Help', path: '/help', icon: 'HelpCircle' },
    { name: 'Admin', path: '/admin', icon: 'Shield' }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover-lift">
            <div className="relative">
              <div className="w-8 h-8 bg-terminal-bg rounded border border-primary/20 flex items-center justify-center">
                <span className="text-primary font-mono text-sm font-bold">CB</span>
              </div>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full animate-pulse-dot"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-mono font-medium text-foreground text-sm">Contact Bridge</span>
              <span className="font-mono text-xs text-muted-foreground">Terminal Interface</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth hover-lift ${
                  isActivePath(item?.path)
                    ? 'bg-primary/10 text-primary border border-primary/20' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.name}</span>
                {isActivePath(item?.path) && (
                  <div className="w-1 h-1 bg-primary rounded-full animate-pulse-dot"></div>
                )}
              </Link>
            ))}

            {/* More Menu */}
            <div className="relative group">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center space-x-2 text-muted-foreground hover:text-foreground"
              >
                <Icon name="MoreHorizontal" size={16} />
                <span>More</span>
              </Button>
              
              <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-md shadow-card opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-smooth">
                <div className="py-2">
                  {moreItems?.map((item) => (
                    <Link
                      key={item?.path}
                      to={item?.path}
                      className="flex items-center space-x-3 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-smooth"
                    >
                      <Icon name={item?.icon} size={14} />
                      <span>{item?.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="font-mono text-xs"
            >
              <Icon name="Terminal" size={14} className="mr-2" />
              Start Project
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={toggleMobileMenu}
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-6 py-4 space-y-2">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-md text-sm font-medium transition-smooth ${
                    isActivePath(item?.path)
                      ? 'bg-primary/10 text-primary border border-primary/20' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.name}</span>
                  {isActivePath(item?.path) && (
                    <div className="ml-auto w-2 h-2 bg-primary rounded-full animate-pulse-dot"></div>
                  )}
                </Link>
              ))}
              
              <div className="border-t border-border pt-4 mt-4">
                {moreItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center space-x-3 px-4 py-3 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-smooth"
                  >
                    <Icon name={item?.icon} size={18} />
                    <span>{item?.name}</span>
                  </Link>
                ))}
              </div>

              <div className="border-t border-border pt-4 mt-4">
                <Button
                  variant="default"
                  size="sm"
                  fullWidth
                  className="font-mono text-xs"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Icon name="Terminal" size={14} className="mr-2" />
                  Start Project
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;