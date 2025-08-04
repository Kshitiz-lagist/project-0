import React from 'react';
import { Line } from 'react-chartjs-2';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';

// Mock data
const deploymentFrequencyData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'This Year',
      data: [4.2, 4.8, 5.3, 5.2, 5.8, 6.1, 5.9, 6.2, 5.8, 6.5, 7.1, 7.5],
      borderColor: 'rgba(99, 102, 241, 1)',
      backgroundColor: 'rgba(99, 102, 241, 0.1)',
      fill: true,
      tension: 0.4,
    },
    {
      label: 'Last Year',
      data: [3.1, 3.4, 3.8, 3.9, 4.2, 4.5, 4.3, 4.7, 4.8, 5.0, 5.2, 5.5],
      borderColor: 'rgba(148, 163, 184, 1)',
      backgroundColor: 'rgba(148, 163, 184, 0.1)',
      fill: true,
      tension: 0.4,
    }
  ]
};

export const DORADeploymentTab = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Deployment Frequency</CardTitle>
        <CardDescription>How often your organization successfully releases to production</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <Line data={deploymentFrequencyData} options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'top',
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                title: {
                  display: true,
                  text: 'Deployments per Week'
                }
              }
            }
          }} />
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div>
          <div className="text-sm font-medium">Current Rate</div>
          <div className="text-2xl font-bold">7.5 per week</div>
          <div className="text-xs text-muted-foreground">Elite: On demand (multiple deploys per day)</div>
        </div>
        <div>
          <div className="text-sm font-medium">Year-over-Year Change</div>
          <div className="text-2xl font-bold text-emerald-500">+36.4%</div>
          <div className="text-xs text-muted-foreground">From 5.5 per week last year</div>
        </div>
        <div>
          <div className="text-sm font-medium">Best Performing Team</div>
          <div className="text-2xl font-bold">DevOps Team</div>
          <div className="text-xs text-muted-foreground">15.3 deployments per week</div>
        </div>
      </CardFooter>
    </Card>
  );
};