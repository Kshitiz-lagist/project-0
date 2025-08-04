import React from 'react';
import { Bar, Line } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement, 
  Title, 
  Tooltip as ChartTooltip, 
  Legend, 
  Filler 
} from 'chart.js';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  GitPullRequest, 
  Code, 
  Clock, 
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Activity
} from 'lucide-react';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  ChartTooltip,
  Legend,
  Filler
);

// Mock data for charts and metrics
const doraMetrics = {
  deploymentFrequency: {
    value: 4.2,
    change: 0.8,
    unit: 'per week',
    trend: 'up',
  },
  leadTime: {
    value: 3.5,
    change: -0.5,
    unit: 'days',
    trend: 'down',
  },
  meanTimeToRestore: {
    value: 6.2,
    change: -1.3,
    unit: 'hours',
    trend: 'down',
  },
  changeFailureRate: {
    value: 4.8,
    change: 0.2,
    unit: '%',
    trend: 'up',
  },
};

const prActivity = {
  open: 24,
  merged: 97,
  closed: 12,
  reviewTime: '1.3 days',
  mergeTime: '2.4 days',
};

const deploymentData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Deployments',
      data: [5, 3, 7, 4, 8, 2, 6],
      backgroundColor: 'rgba(99, 102, 241, 0.5)',
      borderColor: 'rgba(99, 102, 241, 1)',
      borderWidth: 1,
    },
  ],
};

const leadTimeData = {
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  datasets: [
    {
      label: 'Lead Time (days)',
      data: [4.2, 3.8, 3.5, 3.2],
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      borderColor: 'rgba(16, 185, 129, 1)',
      borderWidth: 2,
      tension: 0.4,
      fill: true,
    },
  ],
};

const teamHealthData = {
  labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'],
  datasets: [
    {
      label: 'PR Throughput',
      data: [18, 25, 14, 30, 22],
      backgroundColor: 'rgba(99, 102, 241, 0.7)',
    },
  ],
};

const codeQualityData = {
  labels: ['Critical', 'Major', 'Minor', 'Info'],
  datasets: [
    {
      label: 'Issues',
      data: [3, 12, 28, 45],
      backgroundColor: [
        'rgba(239, 68, 68, 0.7)', // red
        'rgba(245, 158, 11, 0.7)', // amber
        'rgba(59, 130, 246, 0.7)', // blue
        'rgba(16, 185, 129, 0.7)', // green
      ],
      borderWidth: 1,
    },
  ],
};

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Engineering insights and performance metrics
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Select defaultValue="1">
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Filter by team" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">All Teams</SelectItem>
              <SelectItem value="2">Frontend Team</SelectItem>
              <SelectItem value="3">Backend Team</SelectItem>
              <SelectItem value="4">DevOps Team</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="7">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Time Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="14">Last 14 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last quarter</SelectItem>
            </SelectContent>
          </Select>

          <Button>Export Report</Button>
        </div>
      </div>

      <div className="grid gap-6 grid-cols-4 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Deployment Frequency
            </CardTitle>
            <Badge variant={doraMetrics.deploymentFrequency.trend === 'up' ? 'success' : 'destructive'} className="flex items-center h-5">
              {doraMetrics.deploymentFrequency.trend === 'up' ? (
                <ArrowUpRight className="h-3.5 w-3.5 mr-1" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5 mr-1" />
              )}
              {Math.abs(doraMetrics.deploymentFrequency.change)}%
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {doraMetrics.deploymentFrequency.value} {doraMetrics.deploymentFrequency.unit}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Elite performance: 'On demand'
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Lead Time
            </CardTitle>
            <Badge variant={doraMetrics.leadTime.trend === 'down' ? 'success' : 'destructive'} className="flex items-center h-5">
              {doraMetrics.leadTime.trend === 'down' ? (
                <ArrowDownRight className="h-3.5 w-3.5 mr-1" />
              ) : (
                <ArrowUpRight className="h-3.5 w-3.5 mr-1" />
              )}
              {Math.abs(doraMetrics.leadTime.change)}%
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {doraMetrics.leadTime.value} {doraMetrics.leadTime.unit}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Elite performance: Less than one day
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Mean Time to Restore
            </CardTitle>
            <Badge variant={doraMetrics.meanTimeToRestore.trend === 'down' ? 'success' : 'destructive'} className="flex items-center h-5">
              {doraMetrics.meanTimeToRestore.trend === 'down' ? (
                <ArrowDownRight className="h-3.5 w-3.5 mr-1" />
              ) : (
                <ArrowUpRight className="h-3.5 w-3.5 mr-1" />
              )}
              {Math.abs(doraMetrics.meanTimeToRestore.change)}%
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {doraMetrics.meanTimeToRestore.value} {doraMetrics.meanTimeToRestore.unit}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Elite performance: Less than one hour
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Change Failure Rate
            </CardTitle>
            <Badge variant={doraMetrics.changeFailureRate.trend === 'down' ? 'success' : 'destructive'} className="flex items-center h-5">
              {doraMetrics.changeFailureRate.trend === 'down' ? (
                <ArrowDownRight className="h-3.5 w-3.5 mr-1" />
              ) : (
                <ArrowUpRight className="h-3.5 w-3.5 mr-1" />
              )}
              {Math.abs(doraMetrics.changeFailureRate.change)}%
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {doraMetrics.changeFailureRate.value}{doraMetrics.changeFailureRate.unit}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Elite performance: 0-15%
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 grid-cols-2 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Deployments Over Time</CardTitle>
            <CardDescription>Frequency of deployments to production</CardDescription>
          </CardHeader>
          <CardContent>
            <Bar data={deploymentData} options={{
              responsive: true,
              plugins: {
                legend: {
                  display: false,
                },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  ticks: {
                    precision: 0
                  }
                }
              }
            }} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lead Time Trend</CardTitle>
            <CardDescription>Average time from commit to deployment</CardDescription>
          </CardHeader>
          <CardContent>
            <Line data={leadTimeData} options={{
              responsive: true,
              plugins: {
                legend: {
                  display: false,
                },
              },
              scales: {
                y: {
                  beginAtZero: true,
                }
              }
            }} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 grid-cols-3 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Pull Request Activity</CardTitle>
            <CardDescription>Current PR status and metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <GitPullRequest className="mr-2 h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Open PRs</div>
                  <div className="text-muted-foreground text-sm">Awaiting review</div>
                </div>
              </div>
              <div className="text-2xl font-bold">{prActivity.open}</div>
            </div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <CheckCircle2 className="mr-2 h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Merged PRs</div>
                  <div className="text-muted-foreground text-sm">Last 30 days</div>
                </div>
              </div>
              <div className="text-2xl font-bold">{prActivity.merged}</div>
            </div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <XCircle className="mr-2 h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Closed PRs</div>
                  <div className="text-muted-foreground text-sm">Without merging</div>
                </div>
              </div>
              <div className="text-2xl font-bold">{prActivity.closed}</div>
            </div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Clock className="mr-2 h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Avg. Review Time</div>
                  <div className="text-muted-foreground text-sm">Time to first review</div>
                </div>
              </div>
              <div className="text-lg font-bold">{prActivity.reviewTime}</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Activity className="mr-2 h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Avg. Merge Time</div>
                  <div className="text-muted-foreground text-sm">From open to merge</div>
                </div>
              </div>
              <div className="text-lg font-bold">{prActivity.mergeTime}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Performance</CardTitle>
            <CardDescription>PR throughput by team</CardDescription>
          </CardHeader>
          <CardContent>
            <Bar data={teamHealthData} options={{
              responsive: true,
              plugins: {
                legend: {
                  display: false,
                },
              },
              scales: {
                y: {
                  beginAtZero: true,
                }
              }
            }} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Code Quality Issues</CardTitle>
            <CardDescription>Distribution by severity</CardDescription>
          </CardHeader>
          <CardContent>
            <Bar 
              data={codeQualityData} 
              options={{
                responsive: true,
                indexAxis: 'y',
                plugins: {
                  legend: {
                    display: false,
                  }
                },
                scales: {
                  x: {
                    beginAtZero: true,
                    ticks: {
                      precision: 0
                    }
                  }
                }
              }} 
            />
          </CardContent>
        </Card>
      </div>

      <div className="mb-6">
        <Tabs defaultValue="at-risk">
          <div className="flex justify-between items-center mb-4">
            <TabsList>
              <TabsTrigger value="at-risk" className="flex items-center">
                <AlertTriangle className="mr-2 h-4 w-4" />
                At Risk Projects
              </TabsTrigger>
              <TabsTrigger value="active">
                <Activity className="mr-2 h-4 w-4" />
                Active Sprints
              </TabsTrigger>
              <TabsTrigger value="upcoming">
                <Clock className="mr-2 h-4 w-4" />
                Upcoming Deliveries
              </TabsTrigger>
            </TabsList>
            
            <Button variant="outline" size="sm">View All</Button>
          </div>
          
          <TabsContent value="at-risk">
            <Card>
              <CardContent className="p-0">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-medium">Project</th>
                      <th className="text-left p-4 font-medium">Team</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-left p-4 font-medium">Risk Level</th>
                      <th className="text-left p-4 font-medium">Due Date</th>
                      <th className="text-left p-4 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-4">User Authentication Service</td>
                      <td className="p-4">Backend Team</td>
                      <td className="p-4">
                        <Badge>In Progress</Badge>
                      </td>
                      <td className="p-4">
                        <Badge variant="destructive">High</Badge>
                      </td>
                      <td className="p-4">Aug 15, 2023</td>
                      <td className="p-4">
                        <Button variant="outline" size="sm">View Details</Button>
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-4">Reporting Dashboard</td>
                      <td className="p-4">Frontend Team</td>
                      <td className="p-4">
                        <Badge>In Progress</Badge>
                      </td>
                      <td className="p-4">
                        <Badge variant="warning">Medium</Badge>
                      </td>
                      <td className="p-4">Aug 22, 2023</td>
                      <td className="p-4">
                        <Button variant="outline" size="sm">View Details</Button>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4">API Gateway Migration</td>
                      <td className="p-4">DevOps Team</td>
                      <td className="p-4">
                        <Badge>In Progress</Badge>
                      </td>
                      <td className="p-4">
                        <Badge variant="warning">Medium</Badge>
                      </td>
                      <td className="p-4">Aug 30, 2023</td>
                      <td className="p-4">
                        <Button variant="outline" size="sm">View Details</Button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="active">
            <Card>
              <CardContent className="p-0">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-medium">Sprint</th>
                      <th className="text-left p-4 font-medium">Team</th>
                      <th className="text-left p-4 font-medium">Progress</th>
                      <th className="text-left p-4 font-medium">Health</th>
                      <th className="text-left p-4 font-medium">End Date</th>
                      <th className="text-left p-4 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-4">Sprint 24</td>
                      <td className="p-4">Frontend Team</td>
                      <td className="p-4">15/20 stories</td>
                      <td className="p-4">
                        <Badge variant="success">Good</Badge>
                      </td>
                      <td className="p-4">Aug 12, 2023</td>
                      <td className="p-4">
                        <Button variant="outline" size="sm">View Details</Button>
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-4">Sprint 18</td>
                      <td className="p-4">Backend Team</td>
                      <td className="p-4">8/15 stories</td>
                      <td className="p-4">
                        <Badge variant="warning">Warning</Badge>
                      </td>
                      <td className="p-4">Aug 12, 2023</td>
                      <td className="p-4">
                        <Button variant="outline" size="sm">View Details</Button>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4">Sprint 9</td>
                      <td className="p-4">DevOps Team</td>
                      <td className="p-4">6/10 stories</td>
                      <td className="p-4">
                        <Badge variant="success">Good</Badge>
                      </td>
                      <td className="p-4">Aug 19, 2023</td>
                      <td className="p-4">
                        <Button variant="outline" size="sm">View Details</Button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="upcoming">
            <Card>
              <CardContent className="p-0">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-medium">Delivery</th>
                      <th className="text-left p-4 font-medium">Team</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-left p-4 font-medium">Priority</th>
                      <th className="text-left p-4 font-medium">Due Date</th>
                      <th className="text-left p-4 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-4">Q3 Product Release</td>
                      <td className="p-4">All Teams</td>
                      <td className="p-4">
                        <Badge>Planning</Badge>
                      </td>
                      <td className="p-4">
                        <Badge variant="destructive">High</Badge>
                      </td>
                      <td className="p-4">Sep 30, 2023</td>
                      <td className="p-4">
                        <Button variant="outline" size="sm">View Details</Button>
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-4">Mobile App v2.5</td>
                      <td className="p-4">Mobile Team</td>
                      <td className="p-4">
                        <Badge>In Progress</Badge>
                      </td>
                      <td className="p-4">
                        <Badge variant="warning">Medium</Badge>
                      </td>
                      <td className="p-4">Sep 15, 2023</td>
                      <td className="p-4">
                        <Button variant="outline" size="sm">View Details</Button>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4">Infrastructure Upgrade</td>
                      <td className="p-4">DevOps Team</td>
                      <td className="p-4">
                        <Badge>Planning</Badge>
                      </td>
                      <td className="p-4">
                        <Badge variant="default">Normal</Badge>
                      </td>
                      <td className="p-4">Oct 5, 2023</td>
                      <td className="p-4">
                        <Button variant="outline" size="sm">View Details</Button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}