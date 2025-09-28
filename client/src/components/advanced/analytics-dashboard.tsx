import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  Users, 
  Target, 
  Zap, 
  Clock, 
  Award,
  Brain,
  BarChart3,
  Activity,
  Globe,
  Shield,
  Rocket
} from "lucide-react";

interface AnalyticsData {
  realTimeUsers: number;
  engagementRate: number;
  completionRate: number;
  performanceScore: number;
  learningVelocity: number;
  skillMastery: number;
}

export default function AnalyticsDashboard() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    realTimeUsers: 247,
    engagementRate: 94.8,
    completionRate: 87.3,
    performanceScore: 96.2,
    learningVelocity: 89.5,
    skillMastery: 92.7
  });

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAnalyticsData(prev => ({
        ...prev,
        realTimeUsers: prev.realTimeUsers + Math.floor(Math.random() * 5) - 2,
        engagementRate: Math.min(100, prev.engagementRate + (Math.random() - 0.5) * 2),
        completionRate: Math.min(100, prev.completionRate + (Math.random() - 0.5) * 1.5),
        performanceScore: Math.min(100, prev.performanceScore + (Math.random() - 0.5)),
        learningVelocity: Math.min(100, prev.learningVelocity + (Math.random() - 0.5) * 1.2),
        skillMastery: Math.min(100, prev.skillMastery + (Math.random() - 0.5) * 0.8)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const metrics = [
    {
      title: "Active Learners",
      value: analyticsData.realTimeUsers,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-100",
      change: "+12%",
      isPositive: true
    },
    {
      title: "Engagement Rate",
      value: `${analyticsData.engagementRate.toFixed(1)}%`,
      icon: Target,
      color: "text-green-500",
      bgColor: "bg-green-100",
      change: "+5.2%",
      isPositive: true
    },
    {
      title: "Completion Rate",
      value: `${analyticsData.completionRate.toFixed(1)}%`,
      icon: Award,
      color: "text-purple-500",
      bgColor: "bg-purple-100",
      change: "+3.8%",
      isPositive: true
    },
    {
      title: "Performance Score",
      value: `${analyticsData.performanceScore.toFixed(1)}%`,
      icon: TrendingUp,
      color: "text-orange-500",
      bgColor: "bg-orange-100",
      change: "+7.1%",
      isPositive: true
    }
  ];

  const advancedMetrics = [
    {
      title: "Learning Velocity",
      description: "Speed of skill acquisition",
      value: analyticsData.learningVelocity,
      icon: Zap,
      color: "text-yellow-500"
    },
    {
      title: "Skill Mastery",
      description: "Competency achievement rate",
      value: analyticsData.skillMastery,
      icon: Brain,
      color: "text-indigo-500"
    },
    {
      title: "System Performance",
      description: "Platform responsiveness",
      value: 99.8,
      icon: Rocket,
      color: "text-red-500"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index} className="relative overflow-hidden border-l-4 border-l-primary/50 hover:border-l-primary transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                  <p className="text-3xl font-bold text-foreground">{metric.value}</p>
                  <div className="flex items-center mt-2">
                    <Badge 
                      variant={metric.isPositive ? "default" : "destructive"}
                      className="text-xs"
                    >
                      {metric.change}
                    </Badge>
                    <span className="text-xs text-muted-foreground ml-2">vs last period</span>
                  </div>
                </div>
                <div className={`${metric.bgColor} p-3 rounded-full`}>
                  <metric.icon className={`h-6 w-6 ${metric.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Advanced Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {advancedMetrics.map((metric, index) => (
          <Card key={index} className="hover:shadow-lg transition-all">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center text-lg">
                <metric.icon className={`h-5 w-5 ${metric.color} mr-2`} />
                {metric.title}
              </CardTitle>
              <p className="text-sm text-muted-foreground">{metric.description}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-foreground">
                    {typeof metric.value === 'number' ? `${metric.value.toFixed(1)}%` : metric.value}
                  </span>
                  <Badge variant="outline" className="text-xs">
                    Excellent
                  </Badge>
                </div>
                <Progress value={typeof metric.value === 'number' ? metric.value : 95} className="h-2" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Global Impact Metrics */}
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center text-xl">
            <Globe className="h-6 w-6 text-primary mr-2" />
            Global Impact Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <BarChart3 className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-blue-800">127</div>
              <div className="text-sm text-blue-600">Countries Reached</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <Activity className="h-8 w-8 text-green-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-green-800">2.4M</div>
              <div className="text-sm text-green-600">Lessons Completed</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <Shield className="h-8 w-8 text-purple-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-purple-800">99.9%</div>
              <div className="text-sm text-purple-600">Security Uptime</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Real-time Status */}
      <Card className="bg-gradient-to-r from-primary/5 to-secondary/5">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping opacity-75"></div>
              </div>
              <div>
                <p className="font-semibold text-foreground">System Status: All Systems Operational</p>
                <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleTimeString()}</p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Clock className="h-4 w-4 mr-2" />
              View Detailed Reports
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}