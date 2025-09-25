import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import ResourceCard from './components/ResourceCard';
import ProjectScopeCalculator from './components/ProjectScopeCalculator';
import InteractiveChecklist from './components/InteractiveChecklist';
import IndustryGuide from './components/IndustryGuide';
import FAQSection from './components/FAQSection';

const ClientResourcesProjectPreparation = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [completedChecklists, setCompletedChecklists] = useState([]);

  // Mock data for resources
  const resources = [
    {
      id: 1,
      title: "Project Brief Template",
      description: "Comprehensive template to outline your project requirements, goals, and expectations. Includes sections for target audience, functionality needs, and success metrics.",
      type: "template",
      downloadUrl: "/downloads/project-brief-template.pdf",
      estimatedTime: "15-20 min",
      difficulty: "beginner",
      tags: ["Planning", "Requirements", "Documentation"]
    },
    {
      id: 2,
      title: "Content Organization Worksheet",
      description: "Step-by-step guide to organize your website content, including page structure, navigation flow, and content hierarchy planning.",
      type: "worksheet",
      downloadUrl: "/downloads/content-worksheet.pdf",
      estimatedTime: "30-45 min",
      difficulty: "beginner",
      tags: ["Content", "Structure", "Planning"]
    },
    {
      id: 3,
      title: "Technical Requirements Checklist",
      description: "Detailed checklist covering hosting needs, integrations, security requirements, and performance expectations for your project.",
      type: "checklist",
      downloadUrl: "/downloads/technical-checklist.pdf",
      estimatedTime: "20-30 min",
      difficulty: "intermediate",
      tags: ["Technical", "Requirements", "Infrastructure"]
    },
    {
      id: 4,
      title: "Budget Planning Calculator",
      description: "Interactive tool to help estimate project costs based on features, complexity, and timeline. Includes cost breakdown by category.",
      type: "calculator",
      downloadUrl: "/tools/budget-calculator",
      estimatedTime: "10-15 min",
      difficulty: "beginner",
      tags: ["Budget", "Planning", "Estimation"]
    },
    {
      id: 5,
      title: "SEO Preparation Guide",
      description: "Complete guide to preparing your content and strategy for search engine optimization, including keyword research and content planning.",
      type: "guide",
      downloadUrl: "/downloads/seo-guide.pdf",
      estimatedTime: "45-60 min",
      difficulty: "intermediate",
      tags: ["SEO", "Marketing", "Content"]
    },
    {
      id: 6,
      title: "Launch Readiness Checklist",
      description: "Final preparation checklist to ensure your project is ready for launch, covering testing, content review, and go-live procedures.",
      type: "checklist",
      downloadUrl: "/downloads/launch-checklist.pdf",
      estimatedTime: "25-35 min",
      difficulty: "advanced",
      tags: ["Launch", "Testing", "Quality Assurance"]
    }
  ];

  // Mock data for checklists
  const planningChecklist = [
    {
      id: 'p1',
      title: 'Define Project Goals',
      description: 'Clearly articulate what you want to achieve with your project',
      tips: 'Write specific, measurable goals that align with your business objectives'
    },
    {
      id: 'p2',
      title: 'Identify Target Audience',
      description: 'Define who will be using your website or application',
      tips: 'Create user personas to better understand your audience needs'
    },
    {
      id: 'p3',
      title: 'Research Competitors',
      description: 'Analyze similar projects in your industry for inspiration and differentiation',
      tips: 'Focus on what works well and what could be improved in competitor solutions'
    },
    {
      id: 'p4',
      title: 'Set Realistic Timeline',
      description: 'Establish project milestones and deadlines',
      tips: 'Allow buffer time for revisions and unexpected challenges'
    },
    {
      id: 'p5',
      title: 'Determine Budget Range',
      description: 'Establish a realistic budget for your project scope',
      tips: 'Consider ongoing costs like hosting, maintenance, and updates'
    }
  ];

  const contentChecklist = [
    {
      id: 'c1',
      title: 'Gather Existing Content',
      description: 'Collect all text, images, and media you want to include',
      tips: 'Organize content by page or section for easier implementation'
    },
    {
      id: 'c2',
      title: 'Create Content Outline',
      description: 'Plan the structure and flow of information on each page',
      tips: 'Think about user journey and logical information hierarchy'
    },
    {
      id: 'c3',
      title: 'Prepare High-Quality Images',
      description: 'Source or create professional images for your project',
      tips: 'Ensure images are high resolution and properly licensed'
    },
    {
      id: 'c4',
      title: 'Write Compelling Copy',
      description: 'Create engaging, clear text that speaks to your audience',
      tips: 'Focus on benefits rather than features, use active voice'
    },
    {
      id: 'c5',
      title: 'Plan Call-to-Actions',
      description: 'Define what actions you want users to take on each page',
      tips: 'Make CTAs clear, compelling, and strategically placed'
    }
  ];

  // Mock data for industry guides
  const healthcareGuide = {
    industry: 'Healthcare',
    challenges: [
      {
        title: 'HIPAA Compliance Requirements',
        description: 'Healthcare websites must comply with strict privacy and security regulations to protect patient information.',
        impact: 'High - Legal and financial consequences'
      },
      {
        title: 'Patient Trust and Credibility',
        description: 'Building trust through professional design and clear communication of credentials and expertise.',
        impact: 'High - Affects patient acquisition'
      },
      {
        title: 'Complex Service Communication',
        description: 'Explaining medical services and procedures in accessible, non-technical language.',
        impact: 'Medium - Impacts user understanding'
      }
    ],
    solutions: [
      {
        title: 'HIPAA-Compliant Infrastructure',
        description: 'Secure hosting, encrypted communications, and compliant contact forms to protect patient data.',
        technologies: ['SSL Certificates', 'Encrypted Forms', 'Secure Hosting']
      },
      {
        title: 'Professional Design System',
        description: 'Clean, trustworthy design with clear navigation and professional imagery.',
        technologies: ['Responsive Design', 'Professional Photography', 'Accessibility Features']
      },
      {
        title: 'Patient Education Resources',
        description: 'Clear, accessible content that educates patients about services and procedures.',
        technologies: ['Content Management', 'Video Integration', 'FAQ Systems']
      }
    ],
    caseStudy: {
      client: 'Regional Medical Center',
      industry: 'Healthcare',
      size: 'Mid-size practice',
      metrics: {
        timeline: '8 weeks',
        improvement: '150%',
        satisfaction: '98%'
      },
      description: 'We helped a regional medical center create a HIPAA-compliant website that improved patient engagement and streamlined appointment booking. The new site features secure patient portals, online scheduling, and comprehensive service information.',
      deliverables: [
        'HIPAA-compliant website design',
        'Secure patient portal integration',
        'Online appointment scheduling',
        'Mobile-responsive design',
        'SEO optimization for local search',
        'Content management system training'
      ]
    },
    bestPractices: [
      {
        title: 'Mobile-First Patient Experience',
        description: 'Ensure all patient interactions work seamlessly on mobile devices.',
        roi: '40% increase in mobile bookings'
      },
      {
        title: 'Local SEO Optimization',
        description: 'Optimize for local search to help patients find your practice.',
        roi: '60% increase in local visibility'
      },
      {
        title: 'Patient Review Integration',
        description: 'Showcase patient testimonials and reviews to build trust.',
        roi: '25% increase in new patient inquiries'
      }
    ]
  };

  // Mock data for FAQ sections
  const pricingFAQs = [
    {
      id: 'p1',
      question: 'How do you determine project pricing?',
      answer: `Our pricing is based on several key factors:\n\n• Project complexity and scope\n• Required features and functionality\n• Design complexity and custom requirements\n• Timeline and urgency\n• Ongoing maintenance needs\n\nWe provide detailed estimates after understanding your specific requirements through our consultation process.`,
      tags: ['pricing', 'estimation', 'consultation'],
      relatedLinks: [
        { title: 'Project Scope Calculator', url: '#calculator' },
        { title: 'Contact for Quote', url: '/interactive-contact-terminal-homepage' }
      ]
    },
    {
      id: 'p2',
      question: 'Do you offer payment plans or milestone-based billing?',
      answer: `Yes, we offer flexible payment options:\n\n• 50% upfront, 50% on completion (standard)\n• Milestone-based payments for larger projects\n• Monthly payment plans for ongoing projects\n• Custom arrangements for enterprise clients\n\nPayment terms are discussed and agreed upon before project start.`,
      tags: ['payment', 'billing', 'milestones'],
      relatedLinks: []
    },
    {
      id: 'p3',
      question: 'Are there any hidden costs or additional fees?',
      answer: `We believe in transparent pricing with no hidden costs. Our quotes include:\n\n• All development work specified in the scope\n• Basic testing and quality assurance\n• Initial content upload and setup\n• 30 days of post-launch support\n\nAdditional costs may apply for:\n• Scope changes or additions\n• Third-party services (hosting, premium plugins)\n• Extended support beyond 30 days\n• Rush delivery requests`,
      tags: ['transparency', 'hidden costs', 'inclusions'],
      relatedLinks: []
    }
  ];

  const timelineFAQs = [
    {
      id: 't1',
      question: 'How long does a typical project take?',
      answer: `Project timelines vary based on complexity:\n\n• Simple websites: 2-4 weeks\n• Business websites: 4-8 weeks\n• E-commerce sites: 6-12 weeks\n• Custom web applications: 8-16 weeks\n• Enterprise solutions: 12+ weeks\n\nTimelines include design, development, testing, and revisions.`,
      tags: ['timeline', 'duration', 'complexity'],
      relatedLinks: [
        { title: 'Project Scope Calculator', url: '#calculator' }
      ]
    },
    {
      id: 't2',
      question: 'What factors can affect project timeline?',
      answer: `Several factors can impact project duration:\n\n• Content readiness and quality\n• Number of revision rounds\n• Third-party integrations complexity\n• Client feedback and approval speed\n• Scope changes during development\n• Technical challenges or requirements\n\nWe work closely with clients to minimize delays and keep projects on track.`,
      tags: ['timeline', 'delays', 'factors'],
      relatedLinks: []
    }
  ];

  const handleResourceDownload = (resource) => {
    // Simulate download
    console.log(`Downloading: ${resource?.title}`);
    // In real implementation, this would trigger actual download
  };

  const handleResourcePreview = (resource) => {
    // Simulate preview
    console.log(`Previewing: ${resource?.title}`);
    // In real implementation, this would open preview modal
  };

  const handleChecklistComplete = (category) => {
    if (!completedChecklists?.includes(category)) {
      setCompletedChecklists(prev => [...prev, category]);
    }
  };

  const sections = [
    { id: 'overview', label: 'Overview', icon: 'Home' },
    { id: 'resources', label: 'Resources', icon: 'Download' },
    { id: 'calculator', label: 'Scope Calculator', icon: 'Calculator' },
    { id: 'checklists', label: 'Checklists', icon: 'CheckSquare' },
    { id: 'guides', label: 'Industry Guides', icon: 'BookOpen' },
    { id: 'faq', label: 'FAQ', icon: 'HelpCircle' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Icon name="Lightbulb" size={16} />
                <span>Client Resources & Project Preparation</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Prepare for Project
                <span className="text-primary block">Success</span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Access comprehensive resources, interactive tools, and expert guidance to ensure your project starts strong and delivers exceptional results.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Button
                variant="default"
                size="lg"
                iconName="Calculator"
                iconPosition="left"
                onClick={() => setActiveSection('calculator')}
              >
                Calculate Project Scope
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                iconName="Download"
                iconPosition="left"
                onClick={() => setActiveSection('resources')}
              >
                Browse Resources
              </Button>
              
              <Link to="/interactive-contact-terminal-homepage">
                <Button
                  variant="ghost"
                  size="lg"
                  iconName="Terminal"
                  iconPosition="left"
                >
                  Start Project Inquiry
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <section className="bg-card border-b border-border sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex overflow-x-auto">
              {sections?.map((section) => (
                <button
                  key={section?.id}
                  onClick={() => setActiveSection(section?.id)}
                  className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-smooth whitespace-nowrap ${
                    activeSection === section?.id
                      ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  <Icon name={section?.icon} size={16} />
                  <span>{section?.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            {activeSection === 'overview' && (
              <div className="space-y-12">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    Everything You Need for Project Success
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                    Our comprehensive resource center provides tools, templates, and guidance to help you prepare for a successful project collaboration.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="bg-card border border-border rounded-lg p-6 text-center hover-lift">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon name="Download" size={32} className="text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">Resource Library</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Templates, checklists, and guides to streamline your project preparation process.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveSection('resources')}
                    >
                      Browse Resources
                    </Button>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-6 text-center hover-lift">
                    <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon name="Calculator" size={32} className="text-accent" />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">Scope Calculator</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Interactive tool to estimate project complexity, timeline, and budget requirements.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveSection('calculator')}
                    >
                      Calculate Scope
                    </Button>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-6 text-center hover-lift">
                    <div className="w-16 h-16 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon name="CheckSquare" size={32} className="text-success" />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">Interactive Checklists</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Step-by-step preparation checklists to ensure nothing is overlooked.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveSection('checklists')}
                    >
                      View Checklists
                    </Button>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-6 text-center hover-lift">
                    <div className="w-16 h-16 bg-warning/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon name="BookOpen" size={32} className="text-warning" />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">Industry Guides</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Specialized insights and best practices for different industry sectors.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveSection('guides')}
                    >
                      Explore Guides
                    </Button>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-6 text-center hover-lift">
                    <div className="w-16 h-16 bg-destructive/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon name="HelpCircle" size={32} className="text-destructive" />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">FAQ Center</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Answers to common questions about pricing, timelines, and processes.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveSection('faq')}
                    >
                      Browse FAQ
                    </Button>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-6 text-center hover-lift">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon name="Terminal" size={32} className="text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">Ready to Start?</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Use our interactive terminal to begin your project inquiry process.
                    </p>
                    <Link to="/interactive-contact-terminal-homepage">
                      <Button
                        variant="default"
                        size="sm"
                      >
                        Start Project
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'resources' && (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    Resource Library
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Download templates, worksheets, and guides to streamline your project preparation.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {resources?.map((resource) => (
                    <ResourceCard
                      key={resource?.id}
                      {...resource}
                      onDownload={() => handleResourceDownload(resource)}
                      onPreview={() => handleResourcePreview(resource)}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'calculator' && (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    Project Scope Calculator
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Get an estimated timeline and budget for your project based on complexity and features.
                  </p>
                </div>

                <div className="max-w-4xl mx-auto">
                  <ProjectScopeCalculator />
                </div>
              </div>
            )}

            {activeSection === 'checklists' && (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    Interactive Preparation Checklists
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Follow our step-by-step checklists to ensure comprehensive project preparation.
                  </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <InteractiveChecklist
                    title="Project Planning Checklist"
                    items={planningChecklist}
                    category="planning"
                    onComplete={handleChecklistComplete}
                  />
                  
                  <InteractiveChecklist
                    title="Content Preparation Checklist"
                    items={contentChecklist}
                    category="content"
                    onComplete={handleChecklistComplete}
                  />
                </div>

                {completedChecklists?.length > 0 && (
                  <div className="bg-success/10 border border-success/20 rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <Icon name="Trophy" size={24} className="text-success" />
                      <h3 className="font-semibold text-success text-lg">Great Progress!</h3>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      You've completed {completedChecklists?.length} checklist{completedChecklists?.length > 1 ? 's' : ''}. 
                      You're well-prepared for your project!
                    </p>
                    <Link to="/interactive-contact-terminal-homepage">
                      <Button
                        variant="default"
                        iconName="Terminal"
                        iconPosition="left"
                      >
                        Start Your Project Inquiry
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {activeSection === 'guides' && (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    Industry-Specific Guides
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Specialized insights and solutions tailored to different industry requirements.
                  </p>
                </div>

                <div className="max-w-5xl mx-auto">
                  <IndustryGuide {...healthcareGuide} />
                </div>

                <div className="bg-muted/50 rounded-lg p-6 text-center">
                  <h3 className="font-semibold text-foreground mb-2">Need a Different Industry Guide?</h3>
                  <p className="text-muted-foreground mb-4">
                    We have specialized expertise across multiple industries including finance, education, retail, and more.
                  </p>
                  <Link to="/interactive-contact-terminal-homepage">
                    <Button
                      variant="outline"
                      iconName="MessageCircle"
                      iconPosition="left"
                    >
                      Request Industry-Specific Guidance
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {activeSection === 'faq' && (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    Frequently Asked Questions
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Find answers to common questions about our process, pricing, and project management.
                  </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <FAQSection
                    faqs={pricingFAQs}
                    category="pricing"
                  />
                  
                  <FAQSection
                    faqs={timelineFAQs}
                    category="timeline"
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Use our interactive terminal to begin your project inquiry with all the preparation you've completed.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/interactive-contact-terminal-homepage">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Terminal"
                  iconPosition="left"
                >
                  Launch Terminal Interface
                </Button>
              </Link>
              
              <Link to="/provider-profile-credentials">
                <Button
                  variant="outline"
                  size="lg"
                  iconName="User"
                  iconPosition="left"
                >
                  View Provider Profile
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-terminal-bg rounded border border-primary/20 flex items-center justify-center">
                  <span className="text-primary font-mono text-sm font-bold">CB</span>
                </div>
                <span className="font-mono font-medium text-foreground">Contact Bridge</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Professional contact & project inquiry platform with terminal-inspired interface.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => setActiveSection('resources')} className="hover:text-primary">Download Templates</button></li>
                <li><button onClick={() => setActiveSection('calculator')} className="hover:text-primary">Scope Calculator</button></li>
                <li><button onClick={() => setActiveSection('checklists')} className="hover:text-primary">Preparation Checklists</button></li>
                <li><button onClick={() => setActiveSection('guides')} className="hover:text-primary">Industry Guides</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => setActiveSection('faq')} className="hover:text-primary">FAQ</button></li>
                <li><Link to="/interactive-contact-terminal-homepage" className="hover:text-primary">Contact Terminal</Link></li>
                <li><Link to="/project-status-dashboard" className="hover:text-primary">Project Status</Link></li>
                <li><Link to="/provider-profile-credentials" className="hover:text-primary">Provider Profile</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Connect</h4>
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-muted rounded flex items-center justify-center hover:bg-primary/10 transition-smooth cursor-pointer">
                  <Icon name="Github" size={16} className="text-muted-foreground hover:text-primary" />
                </div>
                <div className="w-8 h-8 bg-muted rounded flex items-center justify-center hover:bg-primary/10 transition-smooth cursor-pointer">
                  <Icon name="Twitter" size={16} className="text-muted-foreground hover:text-primary" />
                </div>
                <div className="w-8 h-8 bg-muted rounded flex items-center justify-center hover:bg-primary/10 transition-smooth cursor-pointer">
                  <Icon name="Linkedin" size={16} className="text-muted-foreground hover:text-primary" />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} Contact Bridge. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ClientResourcesProjectPreparation;