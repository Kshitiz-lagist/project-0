import { useState } from 'react';
import { cn } from "@/lib/utils";
import { Link, useLocation } from 'react-router-dom';

import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, 
  ChevronRight,
  LayoutDashboard, 
  GitPullRequest, 
  TrendingUp, 
  Code, 
  ClipboardList, 
  Briefcase, 
  MessageSquare, 
  Users, 
  BarChart4,
  Settings,
  Zap,
  Bell
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, href: '/' },
    { name: 'DORA Metrics', icon: <TrendingUp size={20} />, href: '/dora-metrics' },
    { name: 'Pull Requests', icon: <GitPullRequest size={20} />, href: '/pull-requests' },
    { name: 'Code Reviews', icon: <Code size={20} />, href: '/code-reviews' },
    { name: 'Delivery Tracking', icon: <ClipboardList size={20} />, href: '/delivery' },
    { name: 'Business Alignment', icon: <Briefcase size={20} />, href: '/business-alignment' },
    { name: 'Feedback', icon: <MessageSquare size={20} />, href: '/feedback' },
    { name: 'Teams', icon: <Users size={20} />, href: '/teams' },
    { name: 'Reports', icon: <BarChart4 size={20} />, href: '/reports' },
    { name: 'Integrations', icon: <Zap size={20} />, href: '/integrations' },
    { name: 'Alerts', icon: <Bell size={20} />, href: '/alerts' },
    { name: 'Settings', icon: <Settings size={20} />, href: '/settings' },
  ];

  return (
    <div 
      className={cn(
        "h-screen flex flex-col border-r border-border bg-card transition-all duration-300",
        collapsed ? "w-[70px]" : "w-[250px]"
      )}
    >
      <div className="flex items-center h-14 px-4 border-b border-border">
        {!collapsed && (
          <span className="text-xl font-semibold">DevInsight</span>
        )}
        {collapsed && (
          <span className="text-xl font-semibold mx-auto">DI</span>
        )}
        <Button 
          variant="ghost" 
          size="icon" 
          className="ml-auto" 
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            
            return collapsed ? (
              <Tooltip key={item.name} delayDuration={0}>
                <TooltipTrigger asChild>
                  <Link to={item.href}>
                    <Button 
                      variant={isActive ? "secondary" : "ghost"} 
                      size="icon" 
                      className="w-full justify-center mb-1"
                    >
                      {item.icon}
                    </Button>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">{item.name}</TooltipContent>
              </Tooltip>
            ) : (
              <Link key={item.name} to={item.href}>
                <Button 
                  variant={isActive ? "secondary" : "ghost"} 
                  className="w-full justify-start mb-1"
                >
                  {item.icon}
                  <span className="ml-3">{item.name}</span>
                </Button>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-border">
        {collapsed ? (
          <Avatar className="mx-auto">
            <AvatarImage src="/images/ProfilePicture.jpg" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        ) : (
          <div className="flex items-center">
            <Avatar>
              <AvatarImage src="/images/ProfilePicture.jpg" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="ml-3">
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs text-muted-foreground">Product Manager</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;