import React from 'react';
import { Line } from 'react-chartjs-2';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';

const mttrData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'This Year',
      data: [9.5, 8.7, 8.2, 7.8, 7.5, 7.0, 6.8, 6.5, 6.2, 5.9, 5.6, 5.3],
      borderColor: 'rgba(249, 115, 22, 1)',
      backgroundColor: 'rgba(249, 115, 22, 0.1)',
      fill: true,
      tension: 0.4,
    },
    {
      label: 'Last Year',
      data: [12.5, 12.2, 11.8, 11.5, 11.2, 11.0, 10.8, 10.5, 10.2, 10.0, 9.8, 9.5],
      borderColor: 'rgba(148, 163, 184, 1)',
      backgroundColor: 'rgba(148, 163, 184, 0.1)',
      fill: true,
      tension: 0.4,
    }
  ]
};

export const DORAMTTRTab = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Mean Time to Restore</CardTitle>
        <CardDescription>How quickly service is restored after a failure</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <Line data={mttrData} options={{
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
                  text: 'Hours'
                }
              }
            }
          }} />
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div>
          <div className="text-sm font-medium">Current MTTR</div>
          <div className="text-2xl font-bold">5.3 hours</div>
          <div className="text-xs text-muted-foreground">Elite: Less than one hour</div>
        </div>
        <div>
          <div className="text-sm font-medium">Year-over-Year Change</div>
          <div className="text-2xl font-bold text-emerald-500">-44.2%</div>
          <div className="text-xs text-muted-foreground">From 9.5 hours last year</div>
        </div>
        <div>
          <div className="text-sm font-medium">Best Performing Team</div>
          <div className="text-2xl font-bold">DevOps Team</div>
          <div className="text-xs text-muted-foreground">2.1 hours average</div>
        </div>
      </CardFooter>
    </Card>
  );
};