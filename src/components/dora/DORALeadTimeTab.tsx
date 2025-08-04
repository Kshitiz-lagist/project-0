import React from 'react';
import { Line } from 'react-chartjs-2';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';

const leadTimeData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'This Year',
      data: [5.2, 4.9, 4.5, 4.2, 3.9, 3.7, 3.6, 3.5, 3.4, 3.2, 3.0, 2.8],
      borderColor: 'rgba(16, 185, 129, 1)',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      fill: true,
      tension: 0.4,
    },
    {
      label: 'Last Year',
      data: [6.8, 6.5, 6.2, 6.0, 5.9, 5.7, 5.6, 5.5, 5.4, 5.3, 5.5, 5.4],
      borderColor: 'rgba(148, 163, 184, 1)',
      backgroundColor: 'rgba(148, 163, 184, 0.1)',
      fill: true,
      tension: 0.4,
    }
  ]
};

export const DORALeadTimeTab = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lead Time for Changes</CardTitle>
        <CardDescription>Time between commit and deploy to production</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <Line data={leadTimeData} options={{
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
                  text: 'Days'
                }
              }
            }
          }} />
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div>
          <div className="text-sm font-medium">Current Lead Time</div>
          <div className="text-2xl font-bold">2.8 days</div>
          <div className="text-xs text-muted-foreground">Elite: Less than one day</div>
        </div>
        <div>
          <div className="text-sm font-medium">Year-over-Year Change</div>
          <div className="text-2xl font-bold text-emerald-500">-48.1%</div>
          <div className="text-xs text-muted-foreground">From 5.4 days last year</div>
        </div>
        <div>
          <div className="text-sm font-medium">Best Performing Team</div>
          <div className="text-2xl font-bold">DevOps Team</div>
          <div className="text-xs text-muted-foreground">1.5 days average</div>
        </div>
      </CardFooter>
    </Card>
  );
};