import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import SearchBar from './components/SearchBar';
import CategoryGrid from './components/CategoryGrid';
import FAQSection from './components/FAQSection';
import TutorialCard from './components/TutorialCard';
import QuickHelpWidget from './components/QuickHelpWidget';


const HelpDocumentationCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeSection, setActiveSection] = useState('overview');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock help content data
  const categories = [
    {
      id: 'getting-started',
      name: 'Getting Started',
      description: 'Basic setup and initial configuration',
      icon: 'Rocket',
      articleCount: 12,
      color: 'bg-green-500'
    },
    {
      id: 'client-management',
      name: 'Client Management',
      description: 'Managing clients and customer relationships',
      icon: 'Users',
      articleCount: 18,
      color: 'bg-blue-500'
    },
    {
      id: 'project-workflow',
      name: 'Project Workflow',
      description: 'Understanding project processes and deliverables',
      icon: 'GitBranch',
      articleCount: 24,
      color: 'bg-purple-500'
    },
    {
      id: 'communication',
      name: 'Communication',
      description: 'Messages, notifications, and team collaboration',
      icon: 'MessageSquare',
      articleCount: 15,
      color: 'bg-orange-500'
    },
    {
      id: 'billing-payments',
      name: 'Billing & Payments',
      description: 'Payment processing and invoice management',
      icon: 'CreditCard',
      articleCount: 8,
      color: 'bg-emerald-500'
    },
    {
      id: 'troubleshooting',
      name: 'Troubleshooting',
      description: 'Common issues and technical solutions',
      icon: 'Wrench',
      articleCount: 22,
      color: 'bg-red-500'
    },
    {
      id: 'integrations',
      name: 'Integrations',
      description: 'Third-party tools and API connections',
      icon: 'Plug',
      articleCount: 10,
      color: 'bg-indigo-500'
    },
    {
      id: 'security',
      name: 'Security & Privacy',
      description: 'Account security and privacy settings',
      icon: 'Shield',
      articleCount: 7,
      color: 'bg-slate-500'
    }
  ];

  const popularArticles = [
    {
      id: 'art-001',
      title: 'How to Set Up Your First Project',
      description: 'Step-by-step guide to creating and configuring your first project with all essential settings.',
      category: 'getting-started',
      readTime: '5 min read',
      views: 2847,
      lastUpdated: '2024-09-18',
      difficulty: 'Beginner'
    },
    {
      id: 'art-002',
      title: 'Understanding Communication Workflows',
      description: 'Learn how messages flow between clients and team members, and how to customize notification settings.',
      category: 'communication',
      readTime: '8 min read',
      views: 1923,
      lastUpdated: '2024-09-15',
      difficulty: 'Intermediate'
    },
    {
      id: 'art-003',
      title: 'Managing Client Deliverables and Approvals',
      description: 'Complete workflow for handling deliverable submissions, client reviews, and approval processes.',
      category: 'project-workflow',
      readTime: '12 min read',
      views: 1654,
      lastUpdated: '2024-09-12',
      difficulty: 'Intermediate'
    },
    {
      id: 'art-004',
      title: 'Troubleshooting Login Issues',
      description: 'Common authentication problems and their solutions, including password resets and account recovery.',
      category: 'troubleshooting',
      readTime: '4 min read',
      views: 1432,
      lastUpdated: '2024-09-20',
      difficulty: 'Beginner'
    }
  ];

  const tutorials = [
    {
      id: 'tut-001',
      title: 'Platform Overview Tour',
      description: 'Interactive walkthrough of all main features and navigation',
      type: 'interactive',
      duration: '10 minutes',
      thumbnail: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=300&h=200&fit=crop',
      difficulty: 'Beginner',
      completionRate: '94%'
    },
    {
      id: 'tut-002',
      title: 'Advanced Project Management',
      description: 'Deep dive into complex project workflows and customizations',
      type: 'video',
      duration: '25 minutes',
      thumbnail: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=300&h=200&fit=crop',
      difficulty: 'Advanced',
      completionRate: '78%'
    },
    {
      id: 'tut-003',
      title: 'Client Communication Best Practices',
      description: 'Strategies for effective client engagement and relationship building',
      type: 'guide',
      duration: '15 minutes',
      thumbnail: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=300&h=200&fit=crop',
      difficulty: 'Intermediate',
      completionRate: '88%'
    }
  ];

  const faqs = [
    {
      id: 'faq-001',
      category: 'getting-started',
      question: 'How do I create my first project?',
      answer: 'To create your first project, navigate to the dashboard and click the "New Project" button. Fill in the project details including name, description, timeline, and budget. Once created, you can invite team members and start adding deliverables.',
      helpful: 45,
      notHelpful: 3,
      relatedTopics: ['project-setup', 'team-management', 'deliverables']
    },
    {
      id: 'faq-002',
      category: 'communication',
      question: 'How do I receive notifications for new messages?',
      answer: 'Notifications can be configured in your account settings. You can choose to receive notifications via email, browser push notifications, or both. Real-time notifications appear in the top-right corner of your dashboard.',
      helpful: 38,
      notHelpful: 7,
      relatedTopics: ['notifications', 'settings', 'messages']
    },
    {
      id: 'faq-003',
      category: 'troubleshooting',
      question: 'Why can\'t I upload large files?',
      answer: 'File upload limits depend on your subscription plan. Free plans support files up to 10MB, while premium plans allow files up to 100MB. For larger files, consider using external storage services with links.',
      helpful: 52,
      notHelpful: 8,
      relatedTopics: ['file-uploads', 'storage-limits', 'subscription-plans']
    },
    {
      id: 'faq-004',
      category: 'billing-payments',
      question: 'How do I update my payment method?',
      answer: 'Go to Account Settings > Billing & Payments. Click "Update Payment Method" and enter your new card details. Changes take effect immediately for future billing cycles.',
      helpful: 31,
      notHelpful: 2,
      relatedTopics: ['billing', 'payment-methods', 'account-settings']
    }
  ];

  // Search functionality
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query?.trim()) {
      setIsLoading(true);
      // Simulate search delay
      setTimeout(() => {
        const results = popularArticles?.filter(article =>
          article?.title?.toLowerCase()?.includes(query?.toLowerCase()) ||
          article?.description?.toLowerCase()?.includes(query?.toLowerCase())
        );
        setSearchResults(results);
        setIsLoading(false);
        setActiveSection('search-results');
      }, 500);
    } else {
      setSearchResults([]);
      setActiveSection('overview');
    }
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setActiveSection('category-articles');
  };

  const handleFeedback = (articleId, isHelpful) => {
    console.log('Feedback submitted:', articleId, isHelpful);
    // Implementation for feedback submission
  };

  const navigation = [
    { id: 'overview', name: 'Overview', icon: 'Home' },
    { id: 'search-results', name: 'Search Results', icon: 'Search', hidden: !searchQuery },
    { id: 'tutorials', name: 'Tutorials', icon: 'PlayCircle' },
    { id: 'faqs', name: 'FAQs', icon: 'HelpCircle' },
    { id: 'contact', name: 'Contact Support', icon: 'MessageSquare' }
  ]?.filter(item => !item?.hidden);

  return (
    <>
      <Helmet>
        <title>Help & Documentation Center - Contact Bridge</title>
        <meta name="description" content="Comprehensive support resources, user guides, troubleshooting information, and tutorials for Contact Bridge platform." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Hero Section */}
          <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white">
            <div className="max-w-6xl mx-auto px-6 py-16">
              <div className="text-center mb-12">
                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/20">
                  <Icon name="BookOpen" size={32} className="text-white" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Help & Documentation Center
                </h1>
                <p className="text-xl text-white/90 max-w-3xl mx-auto">
                  Find answers, learn best practices, and master every feature with our comprehensive support resources
                </p>
              </div>
              
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={handleSearch}
                isLoading={isLoading}
                placeholder="Search for guides, tutorials, troubleshooting..."
              />
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                {['Quick Start', 'Video Tutorials', 'API Docs', 'Contact Support']?.map((item, index) => (
                  <button
                    key={index}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 text-sm font-medium text-white hover:bg-white/20 transition-all duration-200"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-6 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar Navigation */}
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
                  <h3 className="font-semibold text-foreground mb-4">Navigation</h3>
                  <nav className="space-y-2">
                    {navigation?.map((item) => (
                      <button
                        key={item?.id}
                        onClick={() => setActiveSection(item?.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                          activeSection === item?.id
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                        }`}
                      >
                        <Icon name={item?.icon} size={16} />
                        <span>{item?.name}</span>
                        {item?.id === 'search-results' && searchResults?.length > 0 && (
                          <span className="ml-auto bg-primary/20 text-primary px-2 py-1 rounded-full text-xs">
                            {searchResults?.length}
                          </span>
                        )}
                      </button>
                    ))}
                  </nav>
                  
                  <div className="mt-8">
                    <QuickHelpWidget />
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                {activeSection === 'overview' && (
                  <div className="space-y-12">
                    {/* Categories Grid */}
                    <div>
                      <h2 className="text-2xl font-bold text-foreground mb-6">Browse by Category</h2>
                      <CategoryGrid
                        categories={categories}
                        onCategorySelect={handleCategorySelect}
                      />
                    </div>

                    {/* Popular Articles */}
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-foreground">Popular Articles</h2>
                        <Button variant="outline" size="sm" iconName="ArrowRight" iconPosition="right">
                          View All Articles
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {popularArticles?.map((article) => (
                          <div key={article?.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center space-x-2">
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                  article?.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                                  article?.difficulty === 'Intermediate'? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                                }`}>
                                  {article?.difficulty}
                                </span>
                                <span className="text-sm text-muted-foreground">{article?.readTime}</span>
                              </div>
                              <Icon name="ExternalLink" size={16} className="text-muted-foreground" />
                            </div>
                            
                            <h3 className="font-semibold text-foreground mb-2">{article?.title}</h3>
                            <p className="text-muted-foreground text-sm mb-4">{article?.description}</p>
                            
                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                  <Icon name="Eye" size={14} />
                                  <span>{article?.views?.toLocaleString()}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Icon name="Calendar" size={14} />
                                  <span>{new Date(article?.lastUpdated)?.toLocaleDateString()}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Featured Tutorials */}
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-foreground">Featured Tutorials</h2>
                        <Button variant="outline" size="sm" iconName="PlayCircle" iconPosition="left">
                          All Tutorials
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {tutorials?.map((tutorial) => (
                          <TutorialCard
                            key={tutorial?.id}
                            tutorial={tutorial}
                            onStart={() => console.log('Starting tutorial:', tutorial?.id)}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeSection === 'search-results' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-bold text-foreground">
                        Search Results for "{searchQuery}"
                      </h2>
                      <span className="text-muted-foreground">
                        {searchResults?.length} result{searchResults?.length !== 1 ? 's' : ''} found
                      </span>
                    </div>
                    
                    {searchResults?.length > 0 ? (
                      <div className="space-y-4">
                        {searchResults?.map((article) => (
                          <div key={article?.id} className="bg-card border border-border rounded-lg p-6">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="font-semibold text-foreground text-lg">{article?.title}</h3>
                              <Icon name="ExternalLink" size={16} className="text-muted-foreground" />
                            </div>
                            <p className="text-muted-foreground mb-4">{article?.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span className={`px-2 py-1 rounded-full ${
                                article?.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                                article?.difficulty === 'Intermediate'? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                              }`}>
                                {article?.difficulty}
                              </span>
                              <span>{article?.readTime}</span>
                              <div className="flex items-center space-x-1">
                                <Icon name="Eye" size={14} />
                                <span>{article?.views?.toLocaleString()}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-foreground mb-2">No results found</h3>
                        <p className="text-muted-foreground mb-6">
                          Try adjusting your search terms or browse our categories
                        </p>
                        <Button variant="outline" onClick={() => setActiveSection('overview')}>
                          Browse Categories
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {activeSection === 'tutorials' && (
                  <div className="space-y-8">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-bold text-foreground">All Tutorials</h2>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" iconName="Filter">
                          Filter
                        </Button>
                        <Button variant="outline" size="sm" iconName="SortAsc">
                          Sort
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {tutorials?.map((tutorial) => (
                        <TutorialCard
                          key={tutorial?.id}
                          tutorial={tutorial}
                          onStart={() => console.log('Starting tutorial:', tutorial?.id)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {activeSection === 'faqs' && (
                  <div className="space-y-8">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
                      <Input
                        type="text"
                        placeholder="Filter FAQs..."
                        className="w-64"
                      />
                    </div>
                    
                    <FAQSection
                      faqs={faqs}
                      categories={categories}
                      selectedCategory={selectedCategory}
                      onCategoryChange={setSelectedCategory}
                      onFeedback={handleFeedback}
                    />
                  </div>
                )}

                {activeSection === 'contact' && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-foreground">Contact Support</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="bg-card border border-border rounded-lg p-8">
                        <div className="text-center mb-6">
                          <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Icon name="MessageCircle" size={24} className="text-white" />
                          </div>
                          <h3 className="text-xl font-semibold text-foreground mb-2">Live Chat</h3>
                          <p className="text-muted-foreground">
                            Get instant help from our support team
                          </p>
                        </div>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Average Response</span>
                            <span className="font-medium text-foreground">2-5 minutes</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Availability</span>
                            <span className="font-medium text-success">Online Now</span>
                          </div>
                          <Button className="w-full" iconName="MessageCircle" iconPosition="left">
                            Start Live Chat
                          </Button>
                        </div>
                      </div>
                      
                      <div className="bg-card border border-border rounded-lg p-8">
                        <div className="text-center mb-6">
                          <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Icon name="Mail" size={24} className="text-white" />
                          </div>
                          <h3 className="text-xl font-semibold text-foreground mb-2">Email Support</h3>
                          <p className="text-muted-foreground">
                            Send us a detailed message about your issue
                          </p>
                        </div>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Response Time</span>
                            <span className="font-medium text-foreground">Within 24 hours</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Best for</span>
                            <span className="font-medium text-foreground">Complex Issues</span>
                          </div>
                          <Button variant="outline" className="w-full" iconName="Mail" iconPosition="left">
                            Send Email
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-lg p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon name="AlertTriangle" size={20} className="text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-orange-900 mb-2">Before Contacting Support</h3>
                          <p className="text-orange-700 mb-4">
                            Please check our FAQ section and documentation for quick answers to common questions.
                          </p>
                          <div className="flex space-x-3">
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-orange-300 text-orange-700 hover:bg-orange-100"
                              onClick={() => setActiveSection('faqs')}
                            >
                              Browse FAQs
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-orange-300 text-orange-700 hover:bg-orange-100"
                              onClick={() => setActiveSection('overview')}
                            >
                              View Documentation
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default HelpDocumentationCenter;