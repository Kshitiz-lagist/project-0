import { Integration } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  RefreshCw,
  Trash2,
  Zap,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface IntegrationsOverviewProps {
  integrations: Integration[];
  onRefresh: () => void;
  onDelete: (id: string) => void;
}

const IntegrationsOverview = ({
  integrations,
  onRefresh,
  onDelete,
}: IntegrationsOverviewProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getIntegrationTypeName = (type: string) => {
    const names: Record<string, string> = {
      'github': 'GitHub',
      'gitlab': 'GitLab',
      'jira': 'Jira',
      'slack': 'Slack',
      'bitbucket': 'Bitbucket',
      'linear': 'Linear',
      'github-actions': 'GitHub Actions',
      'circleci': 'CircleCI',
      'jenkins': 'Jenkins',
      'gitlab-ci': 'GitLab CI',
    };
    return names[type] || type;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Connected Services</h3>
        <Button onClick={onRefresh} size="sm" variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>

      {integrations.length === 0 ? (
        <Alert>
          <Zap className="h-4 w-4" />
          <AlertTitle>No integrations configured</AlertTitle>
          <AlertDescription>
            Connect your first integration by selecting a tab above to get started.
          </AlertDescription>
        </Alert>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Service</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Synced</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {integrations.map((integration) => (
              <TableRow key={integration.id}>
                <TableCell>
                  <div className="flex items-center">
                    {getIntegrationTypeName(integration.type)}
                    {integration.config.name && (
                      <Badge variant="outline" className="ml-2">
                        {integration.config.name as string}
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center">
                    {getStatusIcon(integration.status)}
                    <span className="ml-2 capitalize">{integration.status}</span>
                  </div>
                </TableCell>
                <TableCell>
                  {integration.lastSync
                    ? formatDistanceToNow(new Date(integration.lastSync), {
                        addSuffix: true,
                      })
                    : 'Never'}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(integration.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default IntegrationsOverview;