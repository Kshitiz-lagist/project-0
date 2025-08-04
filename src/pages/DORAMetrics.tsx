import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MainLayout from '@/components/layout/MainLayout';
import { DORAOverviewTab } from '@/components/dora/DORAOverviewTab';
import { DORADeploymentTab } from '@/components/dora/DORADeploymentTab';
import { DORALeadTimeTab } from '@/components/dora/DORALeadTimeTab';
import { DORAMTTRTab } from '@/components/dora/DORAMTTRTab';
import { DORAFailureRateTab } from '@/components/dora/DORAFailureRateTab';
import { DORACompareTab } from '@/components/dora/DORACompareTab';
import { 
  ChevronDown,
  DownloadCloud,
  Share2,
  CalendarIcon
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';

export default function DORAMetrics() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <MainLayout>
      <div className="flex flex-col gap-5">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">DORA Metrics</h1>
            <p className="text-muted-foreground mt-1">
              Track your DevOps performance with industry-standard DORA metrics
            </p>
          </div>
          <div className="flex space-x-2">
            <Select defaultValue="all">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select team" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Teams</SelectItem>
                <SelectItem value="backend">Backend Team</SelectItem>
                <SelectItem value="frontend">Frontend Team</SelectItem>
                <SelectItem value="devops">DevOps Team</SelectItem>
                <SelectItem value="mobile">Mobile Team</SelectItem>
                <SelectItem value="data">Data Team</SelectItem>
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="flex gap-2">
                  <CalendarIcon className="h-4 w-4" />
                  {date ? format(date, 'LLL yyyy') : <span>Pick a month</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <Button variant="outline">
              <DownloadCloud className="h-4 w-4 mr-2" />
              Export
            </Button>
            
            <Button variant="outline">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid grid-cols-6 w-full">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="deployment-frequency">Deployment Frequency</TabsTrigger>
            <TabsTrigger value="lead-time">Lead Time</TabsTrigger>
            <TabsTrigger value="mttr">Mean Time to Restore</TabsTrigger>
            <TabsTrigger value="failure-rate">Change Failure Rate</TabsTrigger>
            <TabsTrigger value="team-comparison">Team Comparison</TabsTrigger>
          </TabsList>
          
          <div className="mt-6">
            <TabsContent value="overview">
              <DORAOverviewTab />
            </TabsContent>
            
            <TabsContent value="deployment-frequency">
              <DORADeploymentTab />
            </TabsContent>
            
            <TabsContent value="lead-time">
              <DORALeadTimeTab />
            </TabsContent>
            
            <TabsContent value="mttr">
              <DORAMTTRTab />
            </TabsContent>
            
            <TabsContent value="failure-rate">
              <DORAFailureRateTab />
            </TabsContent>
            
            <TabsContent value="team-comparison">
              <DORACompareTab />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </MainLayout>
  );
}