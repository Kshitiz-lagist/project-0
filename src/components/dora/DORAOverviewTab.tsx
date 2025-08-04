import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

// Mock data for charts
const deploymentsByTeamData = {
  labels: ['Frontend', 'Backend', 'Mobile', 'Data', 'DevOps', 'QA'],
  datasets: [
    {
      label: 'Deployments (Last 30 days)',
      data: [28, 42, 16, 12, 68, 8],
      backgroundColor: 'rgba(99, 102, 241, 0.8)',
      borderColor: 'rgba(99, 102, 241, 1)',
      borderWidth: 1,
    },
  ],
};

const performanceByTeamData = {
  labels: ['Frontend', 'Backend', 'Mobile', 'Data', 'DevOps', 'QA'],
  datasets: [
    {
      label: 'Lead Time (days)',
      data: [3.2, 2.8, 4.5, 3.8, 1.5, 2.5],
      backgroundColor: 'rgba(16, 185, 129, 0.8)',
      borderColor: 'rgba(16, 185, 129, 1)',
      borderWidth: 1,
    },
    {
      label: 'Change Failure Rate (%)',
      data: [4.5, 3.8, 5.6, 4.2, 2.2, 3.5],
      backgroundColor: 'rgba(239, 68, 68, 0.8)',
      borderColor: 'rgba(239, 68, 68, 1)',
      borderWidth: 1,
    },
  ],
};

// Performance tiers
const performanceTiers = [
  { name: 'Elite', deployFreq: 'On demand', leadTime: '< 1 day', mttr: '< 1 hour', failRate: '0-15%' },
  { name: 'High', deployFreq: 'Daily to weekly', leadTime: '1 day - 1 week', mttr: '< 1 day', failRate: '16-30%' },
  { name: 'Medium', deployFreq: 'Weekly to monthly', leadTime: '1 week - 1 month', mttr: '< 1 week', failRate: '31-45%' },
  { name: 'Low', deployFreq: 'Monthly to quarterly', leadTime: '1-6 months', mttr: '< 1 month', failRate: '46%+' },
];

export const DORAOverviewTab = () => {
  return (
    <>
      <div className="grid grid-cols-4 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex justify-between">
              <CardTitle className="text-sm font-medium">
                Deployment Frequency
              </CardTitle>
              <Badge variant="success" className="flex items-center h-5">
                <ArrowUpRight className="h-3.5 w-3.5 mr-1" />
                8.2%
              </Badge>
            </div>
            <CardDescription>Elite Performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              7.5 per week
            </div>
            <Progress value={90} className="h-2 mb-1" />
            <div className="text-xs text-muted-foreground">
              90% of elite performers
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex justify-between">
              <CardTitle className="text-sm font-medium">
                Lead Time
              </CardTitle>
              <Badge variant="success" className="flex items-center h-5">
                <ArrowDownRight className="h-3.5 w-3.5 mr-1" />
                15.4%
              </Badge>
            </div>
            <CardDescription>High Performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              2.8 days
            </div>
            <Progress value={72} className="h-2 mb-1" />
            <div className="text-xs text-muted-foreground">
              72% of elite performers
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex justify-between">
              <CardTitle className="text-sm font-medium">
                Mean Time to Restore
              </CardTitle>
              <Badge variant="success" className="flex items-center h-5">
                <ArrowDownRight className="h-3.5 w-3.5 mr-1" />
                12.7%
              </Badge>
            </div>
            <CardDescription>High Performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              5.3 hours
            </div>
            <Progress value={65} className="h-2 mb-1" />
            <div className="text-xs text-muted-foreground">
              65% of elite performers
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex justify-between">
              <CardTitle className="text-sm font-medium">
                Change Failure Rate
              </CardTitle>
              <Badge variant="success" className="flex items-center h-5">
                <ArrowDownRight className="h-3.5 w-3.5 mr-1" />
                7.3%
              </Badge>
            </div>
            <CardDescription>Elite Performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              4.3%
            </div>
            <Progress value={95} className="h-2 mb-1" />
            <div className="text-xs text-muted-foreground">
              95% of elite performers
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>DORA Metrics Performance Benchmark</CardTitle>
            <CardDescription>
              Compare your team's performance against industry benchmarks
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4">Performance Level</th>
                  <th className="text-left p-4">Deployment Frequency</th>
                  <th className="text-left p-4">Lead Time</th>
                  <th className="text-left p-4">Mean Time to Restore</th>
                  <th className="text-left p-4">Change Failure Rate</th>
                </tr>
              </thead>
              <tbody>
                {performanceTiers.map((tier, idx) => (
                  <tr key={idx} className={idx < performanceTiers.length - 1 ? "border-b" : ""}>
                    <td className="p-4">
                      <Badge variant={
                        tier.name === 'Elite' ? 'success' :
                        tier.name === 'High' ? 'default' :
                        tier.name === 'Medium' ? 'warning' :
                        'destructive'
                      }>
                        {tier.name}
                      </Badge>
                    </td>
                    <td className="p-4">{tier.deployFreq}</td>
                    <td className="p-4">{tier.leadTime}</td>
                    <td className="p-4">{tier.mttr}</td>
                    <td className="p-4">{tier.failRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
          <CardFooter className="bg-muted/50 py-2 px-4 text-sm text-muted-foreground">
            Source: 2022 DORA State of DevOps Report
          </CardFooter>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Deployments By Team</CardTitle>
            <CardDescription>Total deployments in the last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <Bar data={deploymentsByTeamData} options={{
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
            <CardTitle>Performance By Team</CardTitle>
            <CardDescription>Lead time and failure rate comparison</CardDescription>
          </CardHeader>
          <CardContent>
            <Bar data={performanceByTeamData} options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom',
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
    </>
  );
};