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
import { Switch } from '@/components/ui/switch';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AlertCircle, CheckCircle2, Github, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';

interface GitHubIntegrationProps {
  existingIntegration?: Integration;
  onUpdate: (integration: Integration) => void;
}

const formSchema = z.object({
  authMethod: z.enum(['oauth', 'pat', 'app']),
  patToken: z.string().optional(),
  organizationName: z.string().min(1, 'Organization name is required'),
  webhooksEnabled: z.boolean().default(true),
  syncFrequency: z.enum(['realtime', 'hourly', 'daily']),
});

const GitHubIntegration = ({
  existingIntegration,
  onUpdate,
}: GitHubIntegrationProps) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectError, setConnectError] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(!!existingIntegration);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      authMethod: (existingIntegration?.config.authMethod as 'oauth' | 'pat' | 'app') || 'oauth',
      patToken: (existingIntegration?.config.patToken as string) || '',
      organizationName: (existingIntegration?.config.organizationName as string) || '',
      webhooksEnabled: (existingIntegration?.config.webhooksEnabled as boolean) || true,
      syncFrequency: (existingIntegration?.config.syncFrequency as 'realtime' | 'hourly' | 'daily') || 'realtime',
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsConnecting(true);
    setConnectError(null);

    try {
      // In a real implementation, this would be an API call
      console.log('Connecting to GitHub...', values);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock successful connection
      const newIntegration: Integration = {
        id: existingIntegration?.id || `github-${Date.now()}`,
        type: 'github',
        organizationId: '123', // This would come from the current org context
        status: 'active',
        config: {
          ...values,
          name: values.organizationName,
        },
        lastSync: new Date().toISOString(),
      };

      onUpdate(newIntegration);
      setIsConnected(true);
    } catch (error) {
      console.error('Error connecting to GitHub:', error);
      setConnectError('Failed to connect to GitHub. Please check your credentials and try again.');
    } finally {
      setIsConnecting(false);
    }
  };

  const authMethod = form.watch('authMethod');

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Github className="mr-2 h-5 w-5" />
            GitHub Integration
          </CardTitle>
          <CardDescription>
            Connect your GitHub repositories to track PRs, code reviews, and deployment events
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isConnected && (
            <Alert className="mb-6 border-green-200 bg-green-50">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertTitle className="text-green-800">Connected to GitHub</AlertTitle>
              <AlertDescription className="text-green-700">
                Your GitHub integration is active and syncing data.
              </AlertDescription>
            </Alert>
          )}

          {connectError && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Connection Error</AlertTitle>
              <AlertDescription>{connectError}</AlertDescription>
            </Alert>
          )}

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6"
            >
              <FormField
                control={form.control}
                name="authMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Authentication Method</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select authentication method" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="oauth">OAuth App</SelectItem>
                        <SelectItem value="pat">Personal Access Token</SelectItem>
                        <SelectItem value="app">GitHub App</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Choose how to authenticate with GitHub.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {authMethod === 'pat' && (
                <FormField
                  control={form.control}
                  name="patToken"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Personal Access Token</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="ghp_..."
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Generate a PAT with repo, workflow, and user:email scopes
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="organizationName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Organization/User Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., acme-corp" {...field} />
                    </FormControl>
                    <FormDescription>
                      The GitHub organization or username to connect
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Separator />

              <h3 className="text-lg font-medium">Advanced Settings</h3>

              <FormField
                control={form.control}
                name="webhooksEnabled"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">Webhook Events</FormLabel>
                      <FormDescription>
                        Receive real-time updates via webhooks
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="syncFrequency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sync Frequency</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select sync frequency" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="realtime">Real-time</SelectItem>
                        <SelectItem value="hourly">Hourly</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      How often to sync data from GitHub
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <CardFooter className="flex justify-end px-0">
                <Button type="submit" disabled={isConnecting}>
                  {isConnecting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isConnected ? 'Update Connection' : 'Connect to GitHub'}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Repository Selection</CardTitle>
          <CardDescription>
            Choose which repositories to include in analytics
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!isConnected ? (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Connection Required</AlertTitle>
              <AlertDescription>
                Connect to GitHub first to select repositories.
              </AlertDescription>
            </Alert>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No repositories found. Please check your connection settings.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default GitHubIntegration;