import { useState } from 'react';
import { Integration } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AlertCircle, CheckCircle2, FileSpreadsheet, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

interface IssueTrackerIntegrationProps {
  existingIntegrations: Integration[];
  onUpdate: (integration: Integration) => void;
}

const jiraFormSchema = z.object({
  site: z.string().url('Please enter a valid Jira site URL'),
  email: z.string().email('Please enter a valid email'),
  apiToken: z.string().min(1, 'API token is required'),
  projectKeys: z.string(),
});

const linearFormSchema = z.object({
  apiKey: z.string().min(1, 'API key is required'),
  workspaces: z.string(),
});

const IssueTrackerIntegration = ({
  existingIntegrations,
  onUpdate,
}: IssueTrackerIntegrationProps) => {
  const [activeTab, setActiveTab] = useState<'jira' | 'linear'>('jira');
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectError, setConnectError] = useState<string | null>(null);

  const jiraIntegration = existingIntegrations.find(i => i.type === 'jira');
  const linearIntegration = existingIntegrations.find(i => i.type === 'linear');

  const jiraForm = useForm<z.infer<typeof jiraFormSchema>>({
    resolver: zodResolver(jiraFormSchema),
    defaultValues: {
      site: (jiraIntegration?.config.site as string) || '',
      email: (jiraIntegration?.config.email as string) || '',
      apiToken: (jiraIntegration?.config.apiToken as string) || '',
      projectKeys: (jiraIntegration?.config.projectKeys as string) || '',
    },
  });

  const linearForm = useForm<z.infer<typeof linearFormSchema>>({
    resolver: zodResolver(linearFormSchema),
    defaultValues: {
      apiKey: (linearIntegration?.config.apiKey as string) || '',
      workspaces: (linearIntegration?.config.workspaces as string) || '',
    },
  });

  const connectJira = async (values: z.infer<typeof jiraFormSchema>) => {
    setIsConnecting(true);
    setConnectError(null);

    try {
      // In a real implementation, this would be an API call
      console.log('Connecting to Jira...', values);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock successful connection
      const newIntegration: Integration = {
        id: jiraIntegration?.id || `jira-${Date.now()}`,
        type: 'jira',
        organizationId: '123', // This would come from the current org context
        status: 'active',
        config: {
          ...values,
          name: new URL(values.site).hostname,
        },
        lastSync: new Date().toISOString(),
      };

      onUpdate(newIntegration);
    } catch (error) {
      console.error('Error connecting to Jira:', error);
      setConnectError('Failed to connect to Jira. Please check your credentials and try again.');
    } finally {
      setIsConnecting(false);
    }
  };

  const connectLinear = async (values: z.infer<typeof linearFormSchema>) => {
    setIsConnecting(true);
    setConnectError(null);

    try {
      // In a real implementation, this would be an API call
      console.log('Connecting to Linear...', values);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock successful connection
      const newIntegration: Integration = {
        id: linearIntegration?.id || `linear-${Date.now()}`,
        type: 'linear',
        organizationId: '123', // This would come from the current org context
        status: 'active',
        config: {
          ...values,
          name: 'Linear',
        },
        lastSync: new Date().toISOString(),
      };

      onUpdate(newIntegration);
    } catch (error) {
      console.error('Error connecting to Linear:', error);
      setConnectError('Failed to connect to Linear. Please check your credentials and try again.');
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="space-y-6">
      <Tabs 
        defaultValue="jira" 
        value={activeTab} 
        onValueChange={(value) => setActiveTab(value as 'jira' | 'linear')}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Issue Tracker Integration</h2>
          <TabsList>
            <TabsTrigger value="jira">Jira</TabsTrigger>
            <TabsTrigger value="linear">Linear</TabsTrigger>
          </TabsList>
        </div>

        {connectError && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Connection Error</AlertTitle>
            <AlertDescription>{connectError}</AlertDescription>
          </Alert>
        )}

        <TabsContent value="jira">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileSpreadsheet className="mr-2 h-5 w-5" />
                Jira Integration
              </CardTitle>
              <CardDescription>
                Connect your Jira projects to track issues, epics, and sprints
              </CardDescription>
            </CardHeader>
            <CardContent>
              {jiraIntegration && (
                <Alert className="mb-6 border-green-200 bg-green-50">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertTitle className="text-green-800">Connected to Jira</AlertTitle>
                  <AlertDescription className="text-green-700">
                    Your Jira integration is active and syncing data.
                  </AlertDescription>
                </Alert>
              )}

              <Form {...jiraForm}>
                <form
                  onSubmit={jiraForm.handleSubmit(connectJira)}
                  className="space-y-6"
                >
                  <FormField
                    control={jiraForm.control}
                    name="site"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Jira Site URL</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="https://your-domain.atlassian.net" 
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription>
                          Your Atlassian site URL
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={jiraForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="user@example.com" 
                              {...field} 
                            />
                          </FormControl>
                          <FormDescription>
                            Your Atlassian account email
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={jiraForm.control}
                      name="apiToken"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>API Token</FormLabel>
                          <FormControl>
                            <Input 
                              type="password" 
                              placeholder="API token" 
                              {...field} 
                            />
                          </FormControl>
                          <FormDescription>
                            <a 
                              href="https://id.atlassian.com/manage/api-tokens"
                              target="_blank"
                              rel="noreferrer" 
                              className="text-blue-500 hover:underline"
                            >
                              Generate a token
                            </a>
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={jiraForm.control}
                    name="projectKeys"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Project Keys</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="PROJ, ENG, PLAT" 
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription>
                          Comma-separated list of project keys to sync (leave blank for all)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Separator />

                  <div className="flex justify-end">
                    <Button type="submit" disabled={isConnecting}>
                      {isConnecting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {jiraIntegration ? 'Update Connection' : 'Connect to Jira'}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="linear">
          <Card>
            <CardHeader>
              <CardTitle>Linear Integration</CardTitle>
              <CardDescription>
                Connect Linear to track issues and sprints
              </CardDescription>
            </CardHeader>
            <CardContent>
              {linearIntegration && (
                <Alert className="mb-6 border-green-200 bg-green-50">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertTitle className="text-green-800">Connected to Linear</AlertTitle>
                  <AlertDescription className="text-green-700">
                    Your Linear integration is active and syncing data.
                  </AlertDescription>
                </Alert>
              )}

              <Form {...linearForm}>
                <form
                  onSubmit={linearForm.handleSubmit(connectLinear)}
                  className="space-y-6"
                >
                  <FormField
                    control={linearForm.control}
                    name="apiKey"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>API Key</FormLabel>
                        <FormControl>
                          <Input 
                            type="password" 
                            placeholder="lin_api_..." 
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription>
                          <a 
                            href="https://linear.app/settings/api"
                            target="_blank"
                            rel="noreferrer" 
                            className="text-blue-500 hover:underline"
                          >
                            Generate a Linear API key
                          </a>
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={linearForm.control}
                    name="workspaces"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Workspaces</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Engineering, Product" 
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription>
                          Comma-separated list of workspace names to sync (leave blank for all)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Separator />

                  <div className="flex justify-end">
                    <Button type="submit" disabled={isConnecting}>
                      {isConnecting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {linearIntegration ? 'Update Connection' : 'Connect to Linear'}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle>Issue Mapping</CardTitle>
          <CardDescription>
            Map issues and epics to code changes using smart reference parsing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Connection Required</AlertTitle>
            <AlertDescription>
              Connect to an issue tracker first to configure issue mapping rules.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
};

export default IssueTrackerIntegration;