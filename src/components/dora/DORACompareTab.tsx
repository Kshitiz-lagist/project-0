import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const DORACompareTab = () => {
  return (
    <div className="grid grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Team Deployment Frequency</CardTitle>
          <CardDescription>Deployments per week by team</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Team</th>
                <th className="text-left p-4">Deployments/Week</th>
                <th className="text-left p-4">Performance Level</th>
                <th className="text-left p-4">Trend</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4">DevOps</td>
                <td className="p-4">15.3</td>
                <td className="p-4"><Badge variant="success">Elite</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowUpRight className="h-3.5 w-3.5 mr-1" />12%</Badge></td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Backend</td>
                <td className="p-4">6.1</td>
                <td className="p-4"><Badge variant="success">Elite</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowUpRight className="h-3.5 w-3.5 mr-1" />8%</Badge></td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Frontend</td>
                <td className="p-4">5.8</td>
                <td className="p-4"><Badge variant="success">Elite</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowUpRight className="h-3.5 w-3.5 mr-1" />5%</Badge></td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Data</td>
                <td className="p-4">2.9</td>
                <td className="p-4"><Badge>High</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowUpRight className="h-3.5 w-3.5 mr-1" />15%</Badge></td>
              </tr>
              <tr>
                <td className="p-4">Mobile</td>
                <td className="p-4">1.8</td>
                <td className="p-4"><Badge>High</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowUpRight className="h-3.5 w-3.5 mr-1" />7%</Badge></td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Team Lead Time for Changes</CardTitle>
          <CardDescription>Average time from commit to production</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Team</th>
                <th className="text-left p-4">Lead Time (days)</th>
                <th className="text-left p-4">Performance Level</th>
                <th className="text-left p-4">Trend</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4">DevOps</td>
                <td className="p-4">0.8</td>
                <td className="p-4"><Badge variant="success">Elite</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />18%</Badge></td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Backend</td>
                <td className="p-4">2.8</td>
                <td className="p-4"><Badge>High</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />12%</Badge></td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Frontend</td>
                <td className="p-4">3.2</td>
                <td className="p-4"><Badge>High</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />9%</Badge></td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Data</td>
                <td className="p-4">3.8</td>
                <td className="p-4"><Badge>High</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />11%</Badge></td>
              </tr>
              <tr>
                <td className="p-4">Mobile</td>
                <td className="p-4">4.5</td>
                <td className="p-4"><Badge variant="warning">Medium</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />6%</Badge></td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Team Mean Time to Restore</CardTitle>
          <CardDescription>Average time to restore service after failure</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Team</th>
                <th className="text-left p-4">MTTR (hours)</th>
                <th className="text-left p-4">Performance Level</th>
                <th className="text-left p-4">Trend</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4">DevOps</td>
                <td className="p-4">2.1</td>
                <td className="p-4"><Badge>High</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />22%</Badge></td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Backend</td>
                <td className="p-4">4.8</td>
                <td className="p-4"><Badge>High</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />16%</Badge></td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Frontend</td>
                <td className="p-4">5.5</td>
                <td className="p-4"><Badge>High</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />14%</Badge></td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Data</td>
                <td className="p-4">6.3</td>
                <td className="p-4"><Badge variant="warning">Medium</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />9%</Badge></td>
              </tr>
              <tr>
                <td className="p-4">Mobile</td>
                <td className="p-4">8.1</td>
                <td className="p-4"><Badge variant="warning">Medium</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />6%</Badge></td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Team Change Failure Rate</CardTitle>
          <CardDescription>Percentage of deployments causing a failure</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Team</th>
                <th className="text-left p-4">Failure Rate (%)</th>
                <th className="text-left p-4">Performance Level</th>
                <th className="text-left p-4">Trend</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4">DevOps</td>
                <td className="p-4">2.2</td>
                <td className="p-4"><Badge variant="success">Elite</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />18%</Badge></td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Backend</td>
                <td className="p-4">3.8</td>
                <td className="p-4"><Badge variant="success">Elite</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />12%</Badge></td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Frontend</td>
                <td className="p-4">4.5</td>
                <td className="p-4"><Badge variant="success">Elite</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />9%</Badge></td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Data</td>
                <td className="p-4">4.2</td>
                <td className="p-4"><Badge variant="success">Elite</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />11%</Badge></td>
              </tr>
              <tr>
                <td className="p-4">Mobile</td>
                <td className="p-4">5.6</td>
                <td className="p-4"><Badge variant="success">Elite</Badge></td>
                <td className="p-4"><Badge variant="success" className="flex items-center h-5"><ArrowDownRight className="h-3.5 w-3.5 mr-1" />8%</Badge></td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
};