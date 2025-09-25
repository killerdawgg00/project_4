import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import ClientList from './components/ClientList';
import MessageThread from './components/MessageThread';
import NotificationCenter from './components/NotificationCenter';

const AdminCommunicationsDashboard = () => {
  const [selectedClient, setSelectedClient] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Mock admin user
  const adminUser = {
    id: 'admin-001',
    name: 'Alex Rodriguez',
    email: 'alex@contactbridge.dev',
    role: 'Admin'
  };

  // Mock client data
  const mockClients = [
    {
      id: 'client-001',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@techstartup.com',
      company: 'TechStartup Inc.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      status: 'active',
      lastMessage: 'Thanks for the update on the project status!',
      lastMessageTime: new Date(Date.now() - 1800000),
      unreadCount: 3,
      priority: 'high',
      projectPhase: 'development',
      projectName: 'E-commerce Platform Redesign'
    },
    {
      id: 'client-002',
      name: 'Michael Chen',
      email: 'michael.chen@designco.com',
      company: 'Design Co.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      status: 'waiting',
      lastMessage: 'Looking forward to reviewing the mockups.',
      lastMessageTime: new Date(Date.now() - 3600000),
      unreadCount: 1,
      priority: 'medium',
      projectPhase: 'design',
      projectName: 'Mobile App UI/UX'
    },
    {
      id: 'client-003',
      name: 'Emily Rodriguez',
      email: 'emily@retailplus.com',
      company: 'Retail Plus',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      status: 'completed',
      lastMessage: 'Perfect! The project exceeded our expectations.',
      lastMessageTime: new Date(Date.now() - 86400000),
      unreadCount: 0,
      priority: 'low',
      projectPhase: 'completed',
      projectName: 'Brand Identity Package'
    }
  ];

  // Mock messages for selected client
  const mockMessages = {
    'client-001': [
      {
        id: 'msg-001',
        sender: 'Alex Rodriguez',
        senderType: 'admin',
        content: 'Hi Sarah! I wanted to update you on the e-commerce platform progress. We\'ve completed the homepage mockups and they\'re ready for your review.',
        timestamp: new Date(Date.now() - 7200000),
        read: true,
        attachments: []
      },
      {
        id: 'msg-002',
        sender: 'Sarah Johnson',
        senderType: 'client',
        content: 'Thanks Alex! I\'ve reviewed the mockups and they look fantastic. I love the clean design and the improved user flow. Can we schedule a call to discuss the next phase?',
        timestamp: new Date(Date.now() - 3600000),
        read: true,
        attachments: []
      },
      {
        id: 'msg-003',
        sender: 'Alex Rodriguez',
        senderType: 'admin',
        content: 'Absolutely! I\'m available tomorrow afternoon or Thursday morning. Which works better for you? We can discuss the product pages and checkout flow in detail.',
        timestamp: new Date(Date.now() - 2700000),
        read: true,
        attachments: []
      },
      {
        id: 'msg-004',
        sender: 'Sarah Johnson',
        senderType: 'client',
        content: 'Thursday morning works perfectly. Let\'s say 10 AM EST? Also, I had a few minor suggestions for the mobile version that I\'ll send over before our call.',
        timestamp: new Date(Date.now() - 1800000),
        read: false,
        attachments: [
          { name: 'Mobile_Feedback.pdf', size: '245 KB' }
        ]
      }
    ],
    'client-002': [
      {
        id: 'msg-005',
        sender: 'Michael Chen',
        senderType: 'client',
        content: 'Hi Alex, I wanted to check on the status of the mobile app UI designs. Our development team is ready to start implementation.',
        timestamp: new Date(Date.now() - 5400000),
        read: true,
        attachments: []
      },
      {
        id: 'msg-006',
        sender: 'Alex Rodriguez',
        senderType: 'admin',
        content: 'Hi Michael! Great timing. We\'re putting the finishing touches on the component library. I\'ll have the complete UI kit ready for you by end of day today.',
        timestamp: new Date(Date.now() - 3600000),
        read: false,
        attachments: []
      }
    ]
  };

  // Mock notifications
  const mockNotifications = [
    {
      id: 'notif-001',
      type: 'new_message',
      client: 'Sarah Johnson',
      message: 'New message received with attachment',
      timestamp: new Date(Date.now() - 900000),
      read: false,
      priority: 'high'
    },
    {
      id: 'notif-002',
      type: 'project_update',
      client: 'Michael Chen',
      message: 'Project milestone completed',
      timestamp: new Date(Date.now() - 1800000),
      read: false,
      priority: 'medium'
    },
    {
      id: 'notif-003',
      type: 'review_request',
      client: 'Emily Rodriguez',
      message: 'Client requested deliverable review',
      timestamp: new Date(Date.now() - 3600000),
      read: true,
      priority: 'low'
    }
  ];

  useEffect(() => {
    setNotifications(mockNotifications);
    // Auto-select first client with unread messages
    const clientWithUnread = mockClients?.find(client => client?.unreadCount > 0);
    if (clientWithUnread && !selectedClient) {
      setSelectedClient(clientWithUnread);
    }
  }, []);

  const filteredClients = mockClients?.filter(client => {
    const matchesSearch = client?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         client?.company?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         client?.projectName?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    
    if (activeFilter === 'all') return matchesSearch;
    if (activeFilter === 'active') return matchesSearch && client?.unreadCount > 0;
    if (activeFilter === 'priority') return matchesSearch && client?.priority === 'high';
    return matchesSearch && client?.status === activeFilter;
  });

  const handleSendMessage = (message) => {
    console.log('Sending admin message:', message, 'to client:', selectedClient?.id);
    // Implementation for sending message
  };

  const handleQuickResponse = (template) => {
    handleSendMessage(template);
  };

  const handleMarkAsRead = (clientId) => {
    console.log('Marking messages as read for client:', clientId);
    // Implementation for marking messages as read
  };

  const handleBulkAction = (action, clientIds) => {
    console.log('Bulk action:', action, 'for clients:', clientIds);
    // Implementation for bulk operations
  };

  const quickResponseTemplates = [
    "Thanks for your message! I\'ll review this and get back to you shortly.",
    "Your project is on track. I\'ll send you an update by end of day.",
    "Great feedback! I\'ll incorporate these changes in the next iteration.",
    "Let\'s schedule a call to discuss this further. When works best for you?",
    "I\'ve received your files and will review them within 24 hours."
  ];

  const filterOptions = [
    { id: 'all', name: 'All Clients', icon: 'Users', count: mockClients?.length },
    { id: 'active', name: 'Active Chats', icon: 'MessageCircle', count: mockClients?.filter(c => c?.unreadCount > 0)?.length },
    { id: 'priority', name: 'High Priority', icon: 'AlertTriangle', count: mockClients?.filter(c => c?.priority === 'high')?.length },
    { id: 'waiting', name: 'Waiting', icon: 'Clock', count: mockClients?.filter(c => c?.status === 'waiting')?.length },
    { id: 'completed', name: 'Completed', icon: 'CheckCircle', count: mockClients?.filter(c => c?.status === 'completed')?.length }
  ];

  return (
    <>
      <Helmet>
        <title>Admin Communications Dashboard - Contact Bridge</title>
        <meta name="description" content="Manage all client communications and system oversight from your centralized admin dashboard." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Admin Header */}
          <div className="bg-card border-b border-border">
            <div className="max-w-7xl mx-auto px-6 py-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-terminal-bg rounded border border-primary/20 flex items-center justify-center">
                    <Icon name="Shield" size={20} className="text-primary" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-foreground font-mono">Admin Communications Hub</h1>
                    <p className="text-muted-foreground font-mono">Managing {mockClients?.length} active clients • {mockClients?.reduce((sum, client) => sum + client?.unreadCount, 0)} unread messages</p>
                  </div>
                </div>
                <NotificationCenter notifications={notifications} />
              </div>
              
              {/* Filter Tabs */}
              <div className="mt-6 flex space-x-1 bg-muted/30 p-1 rounded-lg">
                {filterOptions?.map((option) => (
                  <button
                    key={option?.id}
                    onClick={() => setActiveFilter(option?.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth font-mono ${
                      activeFilter === option?.id
                        ? 'bg-background text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                    }`}
                  >
                    <Icon name={option?.icon} size={16} />
                    <span>{option?.name}</span>
                    {option?.count > 0 && (
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        activeFilter === option?.id 
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted-foreground text-background'
                      }`}>
                        {option?.count}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
              {/* Client List Sidebar */}
              <div className="lg:col-span-1 bg-card border border-border rounded-lg flex flex-col">
                <div className="p-4 border-b border-border">
                  <div className="relative">
                    <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search clients..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e?.target?.value)}
                      className="pl-10 font-mono"
                    />
                  </div>
                </div>
                
                <ClientList
                  clients={filteredClients}
                  selectedClient={selectedClient}
                  onSelectClient={setSelectedClient}
                  onMarkAsRead={handleMarkAsRead}
                />
              </div>

              {/* Main Communication Area */}
              <div className="lg:col-span-3 flex flex-col space-y-6">
                {selectedClient ? (
                  <>
                    {/* Client Header */}
                    <div className="bg-card border border-border rounded-lg p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-full overflow-hidden border border-border">
                            <img 
                              src={selectedClient?.avatar} 
                              alt={selectedClient?.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <h2 className="text-xl font-semibold text-foreground font-mono">{selectedClient?.name}</h2>
                            <p className="text-sm text-muted-foreground">{selectedClient?.company} • {selectedClient?.email}</p>
                            <div className="flex items-center space-x-3 mt-1">
                              <span className="text-xs text-foreground font-mono">{selectedClient?.projectName}</span>
                              <div className={`px-2 py-1 rounded text-xs font-mono ${
                                selectedClient?.priority === 'high' ? 'bg-red-500/10 text-red-500' :
                                selectedClient?.priority === 'medium'? 'bg-yellow-500/10 text-yellow-500' : 'bg-green-500/10 text-green-500'
                              }`}>
                                {selectedClient?.priority} priority
                              </div>
                              <div className={`px-2 py-1 rounded text-xs font-mono capitalize ${
                                selectedClient?.status === 'active' ? 'bg-primary/10 text-primary' :
                                selectedClient?.status === 'waiting'? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
                              }`}>
                                {selectedClient?.status}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" iconName="Video">
                            Call
                          </Button>
                          <Button variant="outline" size="sm" iconName="FileText">
                            Files
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Message Thread */}
                    <MessageThread
                      messages={mockMessages?.[selectedClient?.id] || []}
                      currentUser={adminUser}
                      onSendMessage={handleSendMessage}
                    />

                    {/* Quick Response Templates */}
                    <div className="bg-card border border-border rounded-lg p-4">
                      <h3 className="font-semibold text-foreground mb-3 font-mono">Quick Responses</h3>
                      <div className="flex flex-wrap gap-2">
                        {quickResponseTemplates?.map((template, index) => (
                          <button
                            key={index}
                            onClick={() => handleQuickResponse(template)}
                            className="text-xs bg-muted hover:bg-muted/70 text-foreground px-3 py-1 rounded-md transition-smooth font-mono"
                          >
                            {template?.substring(0, 30)}{template?.length > 30 ? '...' : ''}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="bg-card border border-border rounded-lg flex items-center justify-center h-full">
                    <div className="text-center">
                      <Icon name="MessageSquare" size={48} className="text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-foreground mb-2 font-mono">Select a Client</h3>
                      <p className="text-muted-foreground font-mono">Choose a client from the sidebar to start managing communications</p>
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

export default AdminCommunicationsDashboard;