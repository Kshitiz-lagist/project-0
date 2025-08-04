import React from 'react';
import { Line } from 'react-chartjs-2';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';

const changeFailureRateData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'This Year',
      data: [6.8, 6.5, 6.2, 5.9, 5.6, 5.4, 5.2, 5.0, 4.8, 4.6, 4.5, 4.3],
      borderColor: 'rgba(239, 68, 68, 1)',
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
      fill: true,
      tension: 0.4,
    },
    {
      label: 'Last Year',
      data: [8.5, 8.3, 8.2, 8.0, 7.8, 7.7, 7.6, 7.4, 7.3, 7.2, 7.0, 6.9],
      borderColor: 'rgba(148, 163, 184, 1)',
      backgroundColor: 'rgba(148, 163, 184, 0.1)',
      fill: true,
      tension: 0.4,
    }
  ]
};

export const DORAFailureRateTab = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Change Failure Rate</CardTitle>
        <CardDescription>Percentage of changes resulting in degraded service</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <Line data={changeFailureRateData} options={{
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
                  text: 'Percentage (%)'
                }
              }
            }
          }} />
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div>
          <div className="text-sm font-medium">Current Failure Rate</div>
          <div className="text-2xl font-bold">4.3%</div>
          <div className="text-xs text-muted-foreground">Elite: 0-15%</div>
        </div>
        <div>
          <div className="text-sm font-medium">Year-over-Year Change</div>
          <div className="text-2xl font-bold text-emerald-500">-37.7%</div>
          <div className="text-xs text-muted-foreground">From 6.9% last year</div>
        </div>
        <div>
          <div className="text-sm font-medium">Best Performing Team</div>
          <div className="text-2xl font-bold">DevOps Team</div>
          <div className="text-xs text-muted-foreground">2.2% failure rate</div>
        </div>
      </CardFooter>
    </Card>
  );
};