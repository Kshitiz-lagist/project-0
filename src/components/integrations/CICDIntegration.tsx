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
import { Checkbox } from '@/components/ui/checkbox';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AlertCircle, CheckCircle2, Loader2, Box } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';

interface CICDIntegrationProps {
  existingIntegrations: Integration[];
  onUpdate: (integration: Integration) => void;
}

const cicdProviderSchema = z.object({
  provider: z.enum(['github-actions', 'circleci', 'jenkins', 'gitlab-ci']),
  webhookUrl: z.string().optional(),
  apiToken: z.string().min(1, 'API token is required'),
  repositories: z.string(),
  includeCoverage: z.boolean().default(true),
  includeTests: z.boolean().default(true),
  includeDeployments: z.boolean().default(true),
});

const CICDIntegration = ({
  existingIntegrations,
  onUpdate,
}: CICDIntegrationProps) => {
  const [activeProvider, setActiveProvider] = useState<'github-actions' | 'circleci' | 'jenkins' | 'gitlab-ci'>('github-actions');
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectError, setConnectError] = useState<string | null>(null);

  const existingIntegration = existingIntegrations.find(i => i.type === activeProvider);

  const form = useForm<z.infer<typeof cicdProviderSchema>>({
    resolver: zodResolver(cicdProviderSchema),
    defaultValues: {
      provider: (existingIntegration?.type as 'github-actions' | 'circleci' | 'jenkins' | 'gitlab-ci') || 'github-actions',
      apiToken: (existingIntegration?.config.apiToken as string) || '',
      repositories: (existingIntegration?.config.repositories as string) || '',
      webhookUrl: (existingIntegration?.config.webhookUrl as string) || '',
      includeCoverage: (existingIntegration?.config.includeCoverage as boolean) || true,
      includeTests: (existingIntegration?.config.includeTests as boolean) || true,
      includeDeployments: (existingIntegration?.config.includeDeployments as boolean) || true,
    },
  });

  const connectCICD = async (values: z.infer<typeof cicdProviderSchema>) => {
    setIsConnecting(true);
    setConnectError(null);

    try {
      // In a real implementation, this would be an API call
      console.log(`Connecting to ${values.provider}...`, values);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock successful connection
      const newIntegration: Integration = {
        id: existingIntegration?.id || `${values.provider}-${Date.now()}`,
        type: values.provider,
        organizationId: '123', // This would come from the current org context
        status: 'active',
        config: {
          ...values,
          name: getProviderDisplayName(values.provider),
        },
        lastSync: new Date().toISOString(),
      };

      onUpdate(newIntegration);
      form.reset(values);
    } catch (error) {
      console.error(`Error connecting to ${values.provider}:`, error);
      setConnectError(`Failed to connect to ${getProviderDisplayName(values.provider)}. Please check your credentials and try again.`);
    } finally {
      setIsConnecting(false);
    }
  };

  const getProviderDisplayName = (provider: string): string => {
    const names: Record<string, string> = {
      'github-actions': 'GitHub Actions',
      'circleci': 'CircleCI',
      'jenkins': 'Jenkins',
      'gitlab-ci': 'GitLab CI',
    };
    return names[provider] || provider;
  };

  const handleProviderChange = (value: string) => {
    setActiveProvider(value as 'github-actions' | 'circleci' | 'jenkins' | 'gitlab-ci');
    form.setValue('provider', value as 'github-actions' | 'circleci' | 'jenkins' | 'gitlab-ci');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Box className="mr-2 h-5 w-5" />
            CI/CD Integration
          </CardTitle>
          <CardDescription>
            Connect your CI/CD pipelines to track builds, tests, and deployments
          </CardDescription>
        </CardHeader>
        <CardContent>
          {existingIntegration && (
            <Alert className="mb-6 border-green-200 bg-green-50">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertTitle className="text-green-800">
                Connected to {getProviderDisplayName(existingIntegration.type)}
              </AlertTitle>
              <AlertDescription className="text-green-700">
                Your CI/CD integration is active and syncing data.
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
              onSubmit={form.handleSubmit(connectCICD)}
              className="space-y-6"
            >
              <FormField
                control={form.control}
                name="provider"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CI/CD Provider</FormLabel>
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value);
                        handleProviderChange(value);
                      }}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select CI/CD provider" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="github-actions">GitHub Actions</SelectItem>
                        <SelectItem value="circleci">CircleCI</SelectItem>
                        <SelectItem value="jenkins">Jenkins</SelectItem>
                        <SelectItem value="gitlab-ci">GitLab CI</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Choose your CI/CD provider
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="apiToken"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>API Token</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="API token or access key"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Authentication token for your CI/CD provider
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {(activeProvider === 'jenkins' || activeProvider === 'gitlab-ci') && (
                <FormField
                  control={form.control}
                  name="webhookUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Webhook URL</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="https://your-jenkins-instance.com"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        The base URL for your CI/CD server
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="repositories"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Repositories</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="org/repo1, org/repo2"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Comma-separated list of repositories to monitor (leave blank for all)
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-4 border rounded-md p-4">
                <h3 className="font-medium">Data Collection Settings</h3>

                <FormField
                  control={form.control}
                  name="includeCoverage"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                      <div className="space-y-0.5">
                        <FormLabel>Code Coverage</FormLabel>
                        <FormDescription>
                          Collect code coverage data from test runs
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
                  name="includeTests"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                      <div className="space-y-0.5">
                        <FormLabel>Test Results</FormLabel>
                        <FormDescription>
                          Collect test pass/fail statistics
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
                  name="includeDeployments"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                      <div className="space-y-0.5">
                        <FormLabel>Deployment Events</FormLabel>
                        <FormDescription>
                          Track when code is deployed to environments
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
              </div>

              <CardFooter className="flex justify-end px-0">
                <Button type="submit" disabled={isConnecting}>
                  {isConnecting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {existingIntegration ? 'Update Connection' : 'Connect'}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CICDIntegration;