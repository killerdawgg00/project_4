import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ProfileHero from './components/ProfileHero';
import SkillsMatrix from './components/SkillsMatrix';
import CareerTimeline from './components/CareerTimeline';
import ClientTestimonials from './components/ClientTestimonials';
import ProfessionalPhilosophy from './components/ProfessionalPhilosophy';
import SocialProofSection from './components/SocialProofSection';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const ProviderProfileCredentials = () => {
  const handleContactClick = () => {
    // Navigate to contact terminal
    window.location.href = '/interactive-contact-terminal-homepage';
  };

  const handleDownloadResume = () => {
    // Mock resume download
    const link = document.createElement('a');
    link.href = '/assets/documents/alex-rodriguez-resume.pdf';
    link.download = 'Alex-Rodriguez-Resume.pdf';
    link?.click();
  };

  return (
    <>
      <Helmet>
        <title>Alex Rodriguez - Senior Full Stack Developer | Contact Bridge</title>
        <meta 
          name="description" 
          content="Experienced full-stack developer specializing in React, Node.js, and cloud architecture. 8+ years experience, 150+ projects completed, 98% client satisfaction." 
        />
        <meta name="keywords" content="full stack developer, react developer, node.js, aws, web development, freelancer" />
        <meta property="og:title" content="Alex Rodriguez - Senior Full Stack Developer" />
        <meta property="og:description" content="Professional web developer with proven track record of delivering scalable solutions" />
        <meta property="og:type" content="profile" />
        <link rel="canonical" href="https://contactbridge.dev/provider-profile-credentials" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Main Content */}
        <main className="pt-16">
          {/* Profile Hero Section */}
          <ProfileHero />

          {/* Skills Matrix Section */}
          <SkillsMatrix />

          {/* Career Timeline Section */}
          <CareerTimeline />

          {/* Client Testimonials Section */}
          <ClientTestimonials />

          {/* Professional Philosophy Section */}
          <ProfessionalPhilosophy />

          {/* Social Proof Section */}
          <SocialProofSection />

          {/* Call to Action Section */}
          <section className="bg-background py-16">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <div className="bg-card rounded-lg p-12 border border-border hover-lift">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon name="Terminal" size={32} className="text-primary" />
                </div>
                
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Ready to Start Your Project?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Let's discuss how I can help bring your vision to life. Use our interactive terminal 
                  to share your project details and get a personalized response within 2 hours.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button
                    variant="default"
                    size="lg"
                    onClick={handleContactClick}
                    iconName="Terminal"
                    iconPosition="left"
                    className="min-w-48"
                  >
                    Start Project Discussion
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handleDownloadResume}
                    iconName="Download"
                    iconPosition="left"
                    className="min-w-48"
                  >
                    Download Resume
                  </Button>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={16} className="text-primary" />
                    <span>Response within 2 hours</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Shield" size={16} className="text-primary" />
                    <span>Free consultation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="CheckCircle" size={16} className="text-primary" />
                    <span>No commitment required</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-card border-t border-border py-12">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="md:col-span-1">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-terminal-bg rounded border border-primary/20 flex items-center justify-center">
                    <span className="text-primary font-mono text-sm font-bold">CB</span>
                  </div>
                  <span className="font-mono font-medium text-foreground">Contact Bridge</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Professional contact platform connecting clients with expert developers.
                </p>
                <div className="flex space-x-3">
                  <a href="mailto:alex@contactbridge.dev" className="text-muted-foreground hover:text-primary transition-smooth">
                    <Icon name="Mail" size={18} />
                  </a>
                  <a href="https://linkedin.com/in/alexrodriguez" className="text-muted-foreground hover:text-primary transition-smooth">
                    <Icon name="Linkedin" size={18} />
                  </a>
                  <a href="https://github.com/alexrodriguez" className="text-muted-foreground hover:text-primary transition-smooth">
                    <Icon name="Github" size={18} />
                  </a>
                </div>
              </div>

              {/* Services */}
              <div>
                <h3 className="font-medium text-foreground mb-4">Services</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition-smooth">Full Stack Development</a></li>
                  <li><a href="#" className="hover:text-primary transition-smooth">React Applications</a></li>
                  <li><a href="#" className="hover:text-primary transition-smooth">Cloud Architecture</a></li>
                  <li><a href="#" className="hover:text-primary transition-smooth">API Development</a></li>
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h3 className="font-medium text-foreground mb-4">Resources</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="/client-resources-project-preparation" className="hover:text-primary transition-smooth">Project Preparation</a></li>
                  <li><a href="/project-status-dashboard" className="hover:text-primary transition-smooth">Project Dashboard</a></li>
                  <li><a href="#" className="hover:text-primary transition-smooth">FAQ</a></li>
                  <li><a href="#" className="hover:text-primary transition-smooth">Blog</a></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h3 className="font-medium text-foreground mb-4">Contact</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center space-x-2">
                    <Icon name="Mail" size={14} />
                    <span>alex@contactbridge.dev</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Icon name="MapPin" size={14} />
                    <span>San Francisco, CA</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Icon name="Clock" size={14} />
                    <span>PST (UTC-8)</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
              <p className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} Contact Bridge. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 sm:mt-0">
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-smooth">Privacy Policy</a>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-smooth">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ProviderProfileCredentials;