import { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import GitHubIntegration from '@/components/integrations/GitHubIntegration';
import IssueTrackerIntegration from '@/components/integrations/IssueTrackerIntegration';
import CICDIntegration from '@/components/integrations/CICDIntegration';
import IntegrationsOverview from '@/components/integrations/IntegrationsOverview';
import { Integration } from '@/lib/types';

const Integrations = () => {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  
  // This function would be connected to the real API in production
  const refreshIntegrations = async () => {
    // Mock API call for now
    console.log('Refreshing integrations...');
    // In real implementation, this would be replaced with an API call
    // For example: const data = await fetch('/api/integrations').then(res => res.json());
  };

  const handleIntegrationUpdate = (updatedIntegration: Integration) => {
    setIntegrations(prev => {
      const index = prev.findIndex(i => i.id === updatedIntegration.id);
      if (index >= 0) {
        const newIntegrations = [...prev];
        newIntegrations[index] = updatedIntegration;
        return newIntegrations;
      } else {
        return [...prev, updatedIntegration];
      }
    });
  };

  const handleIntegrationDelete = (id: string) => {
    setIntegrations(prev => prev.filter(i => i.id !== id));
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Integrations</h1>
          <p className="text-muted-foreground mt-2">
            Connect your repositories, issue trackers, and CI/CD pipelines to enable comprehensive engineering analytics.
          </p>
        </div>
        
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="github">GitHub</TabsTrigger>
            <TabsTrigger value="issue-tracker">Issue Tracker</TabsTrigger>
            <TabsTrigger value="cicd">CI/CD</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Connected Integrations</CardTitle>
                <CardDescription>
                  View and manage all your connected tools and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <IntegrationsOverview 
                  integrations={integrations}
                  onRefresh={refreshIntegrations}
                  onDelete={handleIntegrationDelete}
                />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="github" className="space-y-4">
            <GitHubIntegration 
              existingIntegration={integrations.find(i => i.type === 'github')}
              onUpdate={handleIntegrationUpdate}
            />
          </TabsContent>
          
          <TabsContent value="issue-tracker" className="space-y-4">
            <IssueTrackerIntegration
              existingIntegrations={integrations.filter(i => ['jira', 'linear'].includes(i.type))}
              onUpdate={handleIntegrationUpdate}
            />
          </TabsContent>
          
          <TabsContent value="cicd" className="space-y-4">
            <CICDIntegration 
              existingIntegrations={integrations.filter(i => ['github-actions', 'circleci', 'jenkins', 'gitlab-ci'].includes(i.type))}
              onUpdate={handleIntegrationUpdate}
            />
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
};

export default Integrations;