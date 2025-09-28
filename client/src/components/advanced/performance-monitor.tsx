import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Cpu, 
  HardDrive, 
  Wifi, 
  Zap, 
  Shield, 
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Activity,
  Globe,
  Database
} from "lucide-react";

interface PerformanceMetrics {
  cpuUsage: number;
  memoryUsage: number;
  networkLatency: number;
  loadTime: number;
  securityScore: number;
  uptime: number;
  responseTime: number;
  errorRate: number;
}

interface SystemStatus {
  overall: 'excellent' | 'good' | 'warning' | 'critical';
  services: {
    api: 'online' | 'offline' | 'degraded';
    database: 'online' | 'offline' | 'degraded';
    cdn: 'online' | 'offline' | 'degraded';
    auth: 'online' | 'offline' | 'degraded';
  };
}

export default function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    cpuUsage: 23,
    memoryUsage: 34,
    networkLatency: 12,
    loadTime: 0.8,
    securityScore: 98,
    uptime: 99.97,
    responseTime: 145,
    errorRate: 0.03
  });

  const [systemStatus, setSystemStatus] = useState<SystemStatus>({
    overall: 'excellent',
    services: {
      api: 'online',
      database: 'online',
      cdn: 'online',
      auth: 'online'
    }
  });

  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Simulate real-time performance monitoring
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        cpuUsage: Math.max(0, Math.min(100, prev.cpuUsage + (Math.random() - 0.5) * 10)),
        memoryUsage: Math.max(0, Math.min(100, prev.memoryUsage + (Math.random() - 0.5) * 8)),
        networkLatency: Math.max(1, prev.networkLatency + (Math.random() - 0.5) * 5),
        loadTime: Math.max(0.1, prev.loadTime + (Math.random() - 0.5) * 0.3),
        securityScore: Math.max(90, Math.min(100, prev.securityScore + (Math.random() - 0.5) * 2)),
        uptime: Math.max(99, Math.min(100, prev.uptime + (Math.random() - 0.5) * 0.1)),
        responseTime: Math.max(50, prev.responseTime + (Math.random() - 0.5) * 30),
        errorRate: Math.max(0, Math.min(5, prev.errorRate + (Math.random() - 0.5) * 0.5))
      }));

      // Occasionally simulate service status changes
      if (Math.random() < 0.05) { // 5% chance
        const services = ['api', 'database', 'cdn', 'auth'] as const;
        const randomService = services[Math.floor(Math.random() * services.length)];
        const statuses = ['online', 'degraded'] as const;
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

        setSystemStatus(prev => ({
          ...prev,
          services: {
            ...prev.services,
            [randomService]: randomStatus
          }
        }));
      }

      setLastUpdated(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Update overall system status based on services
  useEffect(() => {
    const serviceStatuses = Object.values(systemStatus.services);
    const offlineCount = serviceStatuses.filter(status => status === 'offline').length;
    const degradedCount = serviceStatuses.filter(status => status === 'degraded').length;

    let overall: SystemStatus['overall'];
    if (offlineCount > 0) {
      overall = 'critical';
    } else if (degradedCount > 1) {
      overall = 'warning';
    } else if (degradedCount === 1) {
      overall = 'good';
    } else {
      overall = 'excellent';
    }

    setSystemStatus(prev => ({ ...prev, overall }));
  }, [systemStatus.services]);

  const getMetricStatus = (value: number, type: string) => {
    switch (type) {
      case 'cpu':
      case 'memory':
        if (value < 50) return { status: 'excellent', color: 'text-green-500' };
        if (value < 75) return { status: 'good', color: 'text-blue-500' };
        if (value < 90) return { status: 'warning', color: 'text-yellow-500' };
        return { status: 'critical', color: 'text-red-500' };
      
      case 'latency':
        if (value < 20) return { status: 'excellent', color: 'text-green-500' };
        if (value < 50) return { status: 'good', color: 'text-blue-500' };
        if (value < 100) return { status: 'warning', color: 'text-yellow-500' };
        return { status: 'critical', color: 'text-red-500' };
      
      case 'security':
      case 'uptime':
        if (value > 95) return { status: 'excellent', color: 'text-green-500' };
        if (value > 90) return { status: 'good', color: 'text-blue-500' };
        if (value > 80) return { status: 'warning', color: 'text-yellow-500' };
        return { status: 'critical', color: 'text-red-500' };
      
      default:
        return { status: 'good', color: 'text-blue-500' };
    }
  };

  const getServiceIcon = (service: string) => {
    switch (service) {
      case 'api': return <Globe className="h-4 w-4" />;
      case 'database': return <Database className="h-4 w-4" />;
      case 'cdn': return <Zap className="h-4 w-4" />;
      case 'auth': return <Shield className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getServiceStatusBadge = (status: string) => {
    switch (status) {
      case 'online':
        return <Badge className="bg-green-100 text-green-800">Online</Badge>;
      case 'degraded':
        return <Badge className="bg-yellow-100 text-yellow-800">Degraded</Badge>;
      case 'offline':
        return <Badge className="bg-red-100 text-red-800">Offline</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getOverallStatusIcon = () => {
    switch (systemStatus.overall) {
      case 'excellent':
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case 'good':
        return <CheckCircle className="h-6 w-6 text-blue-500" />;
      case 'warning':
        return <AlertTriangle className="h-6 w-6 text-yellow-500" />;
      case 'critical':
        return <AlertTriangle className="h-6 w-6 text-red-500" />;
    }
  };

  const performanceMetrics = [
    {
      title: "CPU Usage",
      value: metrics.cpuUsage,
      unit: "%",
      icon: Cpu,
      type: "cpu"
    },
    {
      title: "Memory Usage", 
      value: metrics.memoryUsage,
      unit: "%",
      icon: HardDrive,
      type: "memory"
    },
    {
      title: "Network Latency",
      value: metrics.networkLatency,
      unit: "ms",
      icon: Wifi,
      type: "latency"
    },
    {
      title: "Security Score",
      value: metrics.securityScore,
      unit: "%",
      icon: Shield,
      type: "security"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Overall System Status */}
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {getOverallStatusIcon()}
              <span>System Performance Monitor</span>
            </div>
            <Badge 
              variant="outline" 
              className="text-sm"
            >
              Last updated: {lastUpdated.toLocaleTimeString()}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-800">{metrics.uptime.toFixed(2)}%</div>
              <div className="text-sm text-green-600">Uptime</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-800">{metrics.responseTime.toFixed(0)}ms</div>
              <div className="text-sm text-blue-600">Response Time</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Activity className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-800">{metrics.loadTime.toFixed(1)}s</div>
              <div className="text-sm text-purple-600">Page Load</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <AlertTriangle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-orange-800">{metrics.errorRate.toFixed(2)}%</div>
              <div className="text-sm text-orange-600">Error Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => {
          const status = getMetricStatus(metric.value, metric.type);
          return (
            <Card key={index} className="hover:shadow-lg transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <metric.icon className={`h-6 w-6 ${status.color}`} />
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${status.color.replace('text-', 'border-')}`}
                  >
                    {status.status}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm text-muted-foreground">{metric.title}</h3>
                  <div className="text-2xl font-bold text-foreground">
                    {metric.value.toFixed(1)}{metric.unit}
                  </div>
                  <Progress 
                    value={metric.type === 'latency' ? Math.min(100, metric.value) : metric.value} 
                    className="h-2"
                  />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Service Status */}
      <Card>
        <CardHeader>
          <CardTitle>Service Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(systemStatus.services).map(([service, status]) => (
              <div key={service} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  {getServiceIcon(service)}
                  <span className="font-medium capitalize">{service}</span>
                </div>
                {getServiceStatusBadge(status)}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Actions */}
      <Card className="bg-gradient-to-r from-primary/5 to-secondary/5">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg mb-1">System Optimization</h3>
              <p className="text-muted-foreground">
                All systems operating at peak performance. VIP School platform is optimized for maximum learning efficiency.
              </p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Activity className="h-4 w-4 mr-2" />
                View Detailed Analytics
              </Button>
              <Button variant="outline" size="sm">
                <TrendingUp className="h-4 w-4 mr-2" />
                Performance Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}