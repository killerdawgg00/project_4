import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import InteractiveContactTerminalHomepage from './pages/interactive-contact-terminal-homepage';
import ProjectStatusDashboard from './pages/project-status-dashboard';
import ProviderProfileCredentials from './pages/provider-profile-credentials';
import ClientResourcesProjectPreparation from './pages/client-resources-project-preparation';
import AdminCommunicationsDashboard from './pages/admin-communications-dashboard';
import SystemSettingsConfiguration from './pages/system-settings-configuration';
import HelpDocumentationCenter from './pages/help-documentation-center';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ClientResourcesProjectPreparation />} />
        <Route path="/interactive-contact-terminal-homepage" element={<InteractiveContactTerminalHomepage />} />
        <Route path="/project-status-dashboard" element={<ProjectStatusDashboard />} />
        <Route path="/provider-profile-credentials" element={<ProviderProfileCredentials />} />
        <Route path="/client-resources-project-preparation" element={<ClientResourcesProjectPreparation />} />
        <Route path="/admin-communications-dashboard" element={<AdminCommunicationsDashboard />} />
        <Route path="/system-settings-configuration" element={<SystemSettingsConfiguration />} />
        <Route path="/help-documentation-center" element={<HelpDocumentationCenter />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;