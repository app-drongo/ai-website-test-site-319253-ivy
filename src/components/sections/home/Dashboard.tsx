'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BarChart3,
  Users,
  DollarSign,
  TrendingUp,
  Activity,
  Calendar,
  Filter,
  Download,
  RefreshCw,
  Eye,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

interface DashboardMetric {
  id: string;
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ReactNode;
}

interface RecentActivity {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  status: 'success' | 'warning' | 'error';
}

interface TopPerformer {
  id: string;
  name: string;
  email: string;
  revenue: string;
  growth: string;
  avatar: string;
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const metrics: DashboardMetric[] = [
    {
      id: '1',
      title: 'Total Revenue',
      value: '$124,563',
      change: '+12.5%',
      trend: 'up',
      icon: <DollarSign className="h-5 w-5" />,
    },
    {
      id: '2',
      title: 'Active Users',
      value: '2,847',
      change: '+8.2%',
      trend: 'up',
      icon: <Users className="h-5 w-5" />,
    },
    {
      id: '3',
      title: 'Conversion Rate',
      value: '3.24%',
      change: '-2.1%',
      trend: 'down',
      icon: <TrendingUp className="h-5 w-5" />,
    },
    {
      id: '4',
      title: 'Page Views',
      value: '45,892',
      change: '+15.3%',
      trend: 'up',
      icon: <Activity className="h-5 w-5" />,
    },
  ];

  const recentActivities: RecentActivity[] = [
    {
      id: '1',
      user: 'John Doe',
      action: 'Created new project',
      timestamp: '2 minutes ago',
      status: 'success',
    },
    {
      id: '2',
      user: 'Sarah Wilson',
      action: 'Updated user profile',
      timestamp: '5 minutes ago',
      status: 'success',
    },
    {
      id: '3',
      user: 'Mike Johnson',
      action: 'Failed login attempt',
      timestamp: '8 minutes ago',
      status: 'error',
    },
    {
      id: '4',
      user: 'Emma Davis',
      action: 'Exported data report',
      timestamp: '12 minutes ago',
      status: 'warning',
    },
    {
      id: '5',
      user: 'Alex Chen',
      action: 'Completed onboarding',
      timestamp: '15 minutes ago',
      status: 'success',
    },
  ];

  const topPerformers: TopPerformer[] = [
    {
      id: '1',
      name: 'Alice Johnson',
      email: 'alice@example.com',
      revenue: '$12,450',
      growth: '+24%',
      avatar: 'AJ',
    },
    {
      id: '2',
      name: 'Bob Smith',
      email: 'bob@example.com',
      revenue: '$9,830',
      growth: '+18%',
      avatar: 'BS',
    },
    {
      id: '3',
      name: 'Carol White',
      email: 'carol@example.com',
      revenue: '$8,920',
      growth: '+15%',
      avatar: 'CW',
    },
  ];

  const handleRefresh = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLastUpdated(new Date());
    setIsLoading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'error':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              <span data-editable="title">Dashboard Overview</span>
            </h1>
            <p className="text-muted-foreground">
              <span data-editable="subtitle">
                Monitor your business performance and key metrics
              </span>
            </p>
          </div>
          <div className="flex items-center gap-3 mt-4 sm:mt-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isLoading}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button size="sm" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-sm text-muted-foreground mb-6">
          Last updated: {lastUpdated.toLocaleTimeString()}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map(metric => (
            <Card key={metric.id} className="hover:shadow-md transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">{metric.icon}</div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                      <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                    </div>
                  </div>
                  <div
                    className={`flex items-center gap-1 text-sm font-medium ${
                      metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {metric.trend === 'up' ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                    {metric.change}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs Section */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <h3 className="text-lg font-semibold text-foreground">
                    <span data-editable="activityTitle">Recent Activity</span>
                  </h3>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentActivities.map(activity => (
                    <div key={activity.id} className="flex items-center justify-between py-2">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{activity.user}</p>
                        <p className="text-sm text-muted-foreground">{activity.action}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getStatusColor(activity.status)}>{activity.status}</Badge>
                        <span className="text-xs text-muted-foreground">{activity.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Top Performers */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <h3 className="text-lg font-semibold text-foreground">
                    <span data-editable="performersTitle">Top Performers</span>
                  </h3>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {topPerformers.map((performer, index) => (
                    <div key={performer.id} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                          {performer.avatar}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{performer.name}</p>
                          <p className="text-xs text-muted-foreground">{performer.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">{performer.revenue}</p>
                        <p className="text-xs text-green-600">{performer.growth}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-foreground">
                  <span data-editable="analyticsTitle">Analytics Dashboard</span>
                </h3>
                <p className="text-sm text-muted-foreground">
                  <span data-editable="analyticsDescription">
                    Detailed analytics and insights coming soon
                  </span>
                </p>
              </CardHeader>
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Analytics charts will be displayed here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-foreground">
                  <span data-editable="reportsTitle">Reports Center</span>
                </h3>
                <p className="text-sm text-muted-foreground">
                  <span data-editable="reportsDescription">
                    Generate and download comprehensive reports
                  </span>
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {['Monthly Report', 'User Analytics', 'Revenue Summary'].map((report, index) => (
                    <Card
                      key={index}
                      className="p-4 hover:shadow-md transition-shadow duration-200"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-foreground">{report}</h4>
                          <p className="text-sm text-muted-foreground">Last generated 2 days ago</p>
                        </div>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
