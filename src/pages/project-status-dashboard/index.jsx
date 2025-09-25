import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ProjectCard from './components/ProjectCard';
import ActivityTimeline from './components/ActivityTimeline';
import DeliverablesList from './components/DeliverablesList';
import CommunicationPanel from './components/CommunicationPanel';
import ProjectMetrics from './components/ProjectMetrics';
import QuickActions from './components/QuickActions';

const ProjectStatusDashboard = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);

  // Mock authentication check
  useEffect(() => {
    const checkAuth = () => {
      // Simulate auth check
      const mockUser = {
        id: 'client-001',
        name: 'Sarah Johnson',
        email: 'sarah.johnson@techstartup.com',
        company: 'TechStartup Inc.',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
      };
      setCurrentUser(mockUser);
      setIsLoading(false);
    };

    setTimeout(checkAuth, 1000);
  }, []);

  // Mock data
  const mockProjects = [
    {
      id: 'proj-001',
      name: 'E-commerce Platform Redesign',
      description: 'Complete UI/UX overhaul of the existing e-commerce platform with modern design principles and improved user experience.',
      status: 'In Progress',
      progress: 75,
      startDate: 'Sep 1, 2024',
      dueDate: 'Oct 15, 2024',
      timeRemaining: '12 days',
      deliverables: 8,
      projectManager: 'Alex Rodriguez',
      budget: '$15,000',
      hoursLogged: 120
    },
    {
      id: 'proj-002',
      name: 'Mobile App Development',
      description: 'Native iOS and Android app development for customer engagement and loyalty program management.',
      status: 'Review',
      progress: 90,
      startDate: 'Aug 15, 2024',
      dueDate: 'Sep 30, 2024',
      timeRemaining: 'Overdue by 2 days',
      deliverables: 12,
      projectManager: 'Maria Chen',
      budget: '$25,000',
      hoursLogged: 200
    },
    {
      id: 'proj-003',
      name: 'Brand Identity Package',
      description: 'Complete brand identity design including logo, color palette, typography, and brand guidelines.',
      status: 'Completed',
      progress: 100,
      startDate: 'Jul 1, 2024',
      dueDate: 'Aug 1, 2024',
      timeRemaining: 'Completed',
      deliverables: 6,
      projectManager: 'David Kim',
      budget: '$8,000',
      hoursLogged: 80
    }
  ];

  const mockActivities = [
    {
      id: 'act-001',
      type: 'delivery',
      title: 'Mobile App Beta Version Delivered',
      description: 'iOS and Android beta builds have been uploaded to TestFlight and Google Play Console for internal testing.',
      time: '2 hours ago',
      attachments: ['iOS_Beta_v1.2.ipa', 'Android_Beta_v1.2.apk']
    },
    {
      id: 'act-002',
      type: 'feedback',
      title: 'Client Feedback Received',
      description: 'Sarah provided detailed feedback on the e-commerce platform wireframes with suggestions for checkout flow improvements.',
      time: '5 hours ago',
      attachments: ['Feedback_Document.pdf']
    },
    {
      id: 'act-003',
      type: 'milestone',
      title: 'Design Phase Completed',
      description: 'All design mockups for the e-commerce platform have been finalized and approved by the client.',
      time: '1 day ago',
      attachments: []
    },
    {
      id: 'act-004',
      type: 'meeting',
      title: 'Weekly Project Review',
      description: 'Conducted weekly review meeting to discuss progress, address concerns, and plan upcoming deliverables.',
      time: '2 days ago',
      attachments: ['Meeting_Notes.pdf', 'Action_Items.xlsx']
    },
    {
      id: 'act-005',
      type: 'approval',
      title: 'Brand Guidelines Approved',
      description: 'Client approved the final brand guidelines document and all associated brand identity materials.',
      time: '3 days ago',
      attachments: ['Brand_Guidelines_Final.pdf']
    }
  ];

  const mockDeliverables = [
    {
      id: 'del-001',
      name: 'E-commerce Homepage Mockups',
      description: 'High-fidelity mockups for the new homepage design including desktop and mobile versions.',
      type: 'design',
      status: 'Approved',
      dueDate: 'Sep 15, 2024',
      deliveredDate: 'Sep 12, 2024',
      files: [
        { name: 'Homepage_Desktop.fig', size: '2.4 MB' },
        { name: 'Homepage_Mobile.fig', size: '1.8 MB' },
        { name: 'Assets_Export.zip', size: '15.2 MB' }
      ],
      feedback: 'Excellent work on the homepage design. The layout is clean and the user flow is intuitive. Approved for development.'
    },
    {
      id: 'del-002',
      name: 'Mobile App UI Components',
      description: 'Complete set of UI components for the mobile application including buttons, forms, and navigation elements.',
      type: 'design',
      status: 'In Review',
      dueDate: 'Sep 20, 2024',
      deliveredDate: 'Sep 18, 2024',
      files: [
        { name: 'UI_Components.sketch', size: '5.1 MB' },
        { name: 'Component_Library.pdf', size: '3.2 MB' }
      ]
    },
    {
      id: 'del-003',
      name: 'Backend API Documentation',
      description: 'Comprehensive API documentation including endpoints, authentication, and integration examples.',
      type: 'document',
      status: 'Completed',
      dueDate: 'Sep 25, 2024',
      deliveredDate: 'Sep 22, 2024',
      files: [
        { name: 'API_Documentation.pdf', size: '4.7 MB' },
        { name: 'Postman_Collection.json', size: '156 KB' }
      ]
    },
    {
      id: 'del-004',
      name: 'Frontend Code Implementation',
      description: 'React.js implementation of the approved designs with responsive layout and interactive components.',
      type: 'code',
      status: 'In Progress',
      dueDate: 'Oct 1, 2024',
      deliveredDate: null,
      files: []
    }
  ];

  const mockMessages = [
    {
      id: 'msg-001',
      sender: 'Alex Rodriguez',
      content: 'Hi Sarah! I wanted to update you on the e-commerce platform progress. We\'ve completed the homepage mockups and they\'re ready for your review.',
      timestamp: new Date(Date.now() - 3600000),
      read: true
    },
    {
      id: 'msg-002',
      sender: 'You',
      content: 'Thanks Alex! I\'ve reviewed the mockups and they look fantastic. I love the clean design and the improved user flow. Can we schedule a call to discuss the next phase?',
      timestamp: new Date(Date.now() - 3000000),
      read: true
    },
    {
      id: 'msg-003',
      sender: 'Alex Rodriguez',
      content: 'Absolutely! I\'m available tomorrow afternoon or Thursday morning. Which works better for you? We can discuss the product pages and checkout flow in detail.',
      timestamp: new Date(Date.now() - 2400000),
      read: true
    },
    {
      id: 'msg-004',
      sender: 'You',
      content: 'Thursday morning works perfectly. Let\'s say 10 AM EST? Also, I had a few minor suggestions for the mobile version that I\'ll send over before our call.',
      timestamp: new Date(Date.now() - 1800000),
      read: true
    },
    {
      id: 'msg-005',
      sender: 'Alex Rodriguez',
      content: 'Perfect! Thursday at 10 AM EST is confirmed. I\'ll send you a calendar invite shortly. Looking forward to your feedback on the mobile version.',
      timestamp: new Date(Date.now() - 900000),
      read: false
    },
    {
      id: 'msg-006',
      sender: 'Admin Team',
      content: 'Your project status has been updated with new deliverables. Please review the latest documentation and approve when ready.',
      timestamp: new Date(Date.now() - 1200000),
      read: false,
      isAdminMessage: true,
      priority: 'high'
    },
    {
      id: 'msg-007', 
      sender: 'Support Team',
      content: 'We have received your support request regarding billing inquiries. Our team will respond within 24 hours.',
      timestamp: new Date(Date.now() - 2100000),
      read: true,
      isAdminMessage: true,
      priority: 'medium'
    }
  ];

  const mockMetrics = {
    activeProjects: 2,
    completedTasks: 24,
    completionRate: 87,
    hoursLogged: 45,
    pendingReviews: 3
  };

  const handleViewProjectDetails = (project) => {
    setSelectedProject(project);
    setActiveTab('details');
  };

  const handleApproveDeliverable = (deliverableId) => {
    console.log('Approving deliverable:', deliverableId);
    // Implementation for approving deliverable
  };

  const handleRequestRevision = (deliverableId) => {
    console.log('Requesting revision for deliverable:', deliverableId);
    // Implementation for requesting revision
  };

  const handleDownloadFile = (file) => {
    console.log('Downloading file:', file?.name);
    // Implementation for file download
  };

  const handleSendMessage = (message) => {
    console.log('Sending message:', message);
    // Implementation for sending message
  };

  const handleQuickAction = (actionId) => {
    console.log('Quick action:', actionId);
    // Implementation for quick actions
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: 'LayoutDashboard' },
    { id: 'projects', name: 'Projects', icon: 'FolderOpen' },
    { id: 'deliverables', name: 'Deliverables', icon: 'Package' },
    { id: 'communication', name: 'Messages', icon: 'MessageSquare' },
    { id: 'details', name: 'Project Details', icon: 'FileText' }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground font-mono">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md">
          <Icon name="Lock" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Access Restricted</h2>
          <p className="text-muted-foreground mb-6">Please log in to view your project dashboard.</p>
          <Button variant="default" iconName="LogIn" iconPosition="left">
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Project Status Dashboard - Contact Bridge</title>
        <meta name="description" content="Track your project progress, communicate with your team, and manage deliverables in your personalized dashboard." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Dashboard Header */}
          <div className="bg-card border-b border-border">
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
                    <Icon name="User" size={24} className="text-primary" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">Welcome back, {currentUser?.name}</h1>
                    <p className="text-muted-foreground">{currentUser?.company} • {currentUser?.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Last login</div>
                    <div className="font-medium text-foreground">Today, 9:24 AM</div>
                  </div>
                  <div className="w-2 h-2 bg-success rounded-full status-pulse"></div>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="flex space-x-1 bg-muted/30 p-1 rounded-lg">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
                      activeTab === tab?.id
                        ? 'bg-background text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="max-w-7xl mx-auto px-6 py-8">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <ProjectMetrics metrics={mockMetrics} />
                
                {/* Admin Communications Alert */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                        <Icon name="Bell" size={20} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-blue-900">Admin Communications</h3>
                        <p className="text-blue-700 text-sm">
                          {mockMessages?.filter(m => m?.isAdminMessage && !m?.read)?.length} new messages from our team
                        </p>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-blue-300 text-blue-700 hover:bg-blue-100"
                      onClick={() => setActiveTab('communication')}
                    >
                      View Messages
                    </Button>
                  </div>
                  
                  <div className="mt-4 space-y-2">
                    {mockMessages?.filter(m => m?.isAdminMessage && !m?.read)?.slice(0, 2)?.map((msg) => (
                      <div key={msg?.id} className="bg-white/70 rounded p-3 border border-blue-100">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Icon name="MessageCircle" size={14} className="text-blue-500" />
                            <span className="text-sm font-medium text-blue-900">{msg?.sender}</span>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              msg?.priority === 'high' ? 'bg-red-100 text-red-700' :
                              msg?.priority === 'medium'? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'
                            }`}>
                              {msg?.priority || 'normal'}
                            </span>
                          </div>
                          <span className="text-xs text-blue-600">
                            {new Date(msg?.timestamp)?.toLocaleTimeString('en-US', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </span>
                        </div>
                        <p className="text-sm text-blue-800 mt-1 line-clamp-2">{msg?.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    <div>
                      <h2 className="text-xl font-semibold text-foreground mb-6">Active Projects</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {mockProjects?.filter(p => p?.status !== 'Completed')?.map((project) => (
                          <ProjectCard
                            key={project?.id}
                            project={project}
                            onViewDetails={handleViewProjectDetails}
                          />
                        ))}
                      </div>
                    </div>
                    
                    <ActivityTimeline activities={mockActivities?.slice(0, 5)} />
                  </div>
                  
                  <div className="space-y-8">
                    <QuickActions onAction={handleQuickAction} />
                    <CommunicationPanel
                      messages={mockMessages?.slice(-3)}
                      onSendMessage={handleSendMessage}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold text-foreground">All Projects</h2>
                  <Button variant="outline" iconName="Filter" iconPosition="left" size="sm">
                    Filter
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockProjects?.map((project) => (
                    <ProjectCard
                      key={project?.id}
                      project={project}
                      onViewDetails={handleViewProjectDetails}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'deliverables' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold text-foreground">Project Deliverables</h2>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" iconName="Download" iconPosition="left" size="sm">
                      Export All
                    </Button>
                    <Button variant="outline" iconName="Filter" iconPosition="left" size="sm">
                      Filter
                    </Button>
                  </div>
                </div>
                
                <DeliverablesList
                  deliverables={mockDeliverables}
                  onApprove={handleApproveDeliverable}
                  onRequestRevision={handleRequestRevision}
                  onDownload={handleDownloadFile}
                />
              </div>
            )}

            {activeTab === 'communication' && (
              <div className="space-y-8">
                <h2 className="text-2xl font-semibold text-foreground">Project Communication</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <CommunicationPanel
                      messages={mockMessages}
                      onSendMessage={handleSendMessage}
                    />
                  </div>
                  
                  <div className="space-y-6">
                    <div className="bg-card border border-border rounded-lg p-6">
                      <h3 className="font-semibold text-foreground mb-4">Team Members</h3>
                      <div className="space-y-3">
                        {[
                          { name: 'Alex Rodriguez', role: 'Project Manager', status: 'online' },
                          { name: 'Maria Chen', role: 'Lead Developer', status: 'away' },
                          { name: 'David Kim', role: 'UI/UX Designer', status: 'offline' }
                        ]?.map((member, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                              <Icon name="User" size={14} className="text-primary" />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-foreground text-sm">{member?.name}</div>
                              <div className="text-xs text-muted-foreground">{member?.role}</div>
                            </div>
                            <div className={`w-2 h-2 rounded-full ${
                              member?.status === 'online' ? 'bg-success' :
                              member?.status === 'away' ? 'bg-warning' : 'bg-muted-foreground'
                            }`}></div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <QuickActions onAction={handleQuickAction} />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'details' && selectedProject && (
              <div className="space-y-8">
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveTab('overview')}
                    iconName="ArrowLeft"
                    iconPosition="left"
                  >
                    Back to Overview
                  </Button>
                  <h2 className="text-2xl font-semibold text-foreground">{selectedProject?.name}</h2>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    <div className="bg-card border border-border rounded-lg p-6">
                      <h3 className="font-semibold text-foreground mb-4">Project Overview</h3>
                      <p className="text-muted-foreground mb-6">{selectedProject?.description}</p>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Project Manager</div>
                          <div className="font-medium text-foreground">{selectedProject?.projectManager}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Budget</div>
                          <div className="font-medium text-foreground">{selectedProject?.budget}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Hours Logged</div>
                          <div className="font-medium text-foreground">{selectedProject?.hoursLogged}h</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Deliverables</div>
                          <div className="font-medium text-foreground">{selectedProject?.deliverables} items</div>
                        </div>
                      </div>
                    </div>
                    
                    <ActivityTimeline activities={mockActivities} />
                  </div>
                  
                  <div className="space-y-6">
                    <ProjectCard project={selectedProject} onViewDetails={() => {}} />
                    <QuickActions onAction={handleQuickAction} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default ProjectStatusDashboard;