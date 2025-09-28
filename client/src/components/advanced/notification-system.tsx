import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Bell, 
  X, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  Star,
  Trophy,
  Heart,
  Zap,
  Gift,
  Target,
  Users
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  type: 'achievement' | 'reminder' | 'social' | 'system' | 'celebration';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  actionRequired?: boolean;
  icon?: React.ComponentType<any>;
}

export default function NotificationSystem() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'achievement',
      title: 'Math Superstar! 🌟',
      message: 'You completed 10 math problems in a row! Keep up the amazing work!',
      timestamp: new Date(Date.now() - 300000), // 5 minutes ago
      isRead: false,
      priority: 'high',
      icon: Trophy
    },
    {
      id: '2',
      type: 'reminder',
      title: 'Reading Time! 📚',
      message: 'Don\'t forget to complete your daily reading activity. Just 10 minutes left!',
      timestamp: new Date(Date.now() - 600000), // 10 minutes ago
      isRead: false,
      priority: 'medium',
      actionRequired: true,
      icon: Target
    },
    {
      id: '3',
      type: 'celebration',
      title: 'Learning Streak! 🔥',
      message: 'Congratulations! You\'ve been learning for 7 days straight!',
      timestamp: new Date(Date.now() - 900000), // 15 minutes ago
      isRead: false,
      priority: 'high',
      icon: Zap
    },
    {
      id: '4',
      type: 'social',
      title: 'New Friend! 👋',
      message: 'Emma from Grade 2 wants to be your study buddy!',
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      isRead: true,
      priority: 'medium',
      icon: Users
    },
    {
      id: '5',
      type: 'system',
      title: 'New Learning Games! 🎮',
      message: 'Check out our brand new phonics games in the literacy section!',
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      isRead: true,
      priority: 'low',
      icon: Gift
    }
  ]);

  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Real-time notification simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly add new notifications
      if (Math.random() < 0.3) { // 30% chance every 30 seconds
        const newNotification: Notification = {
          id: Date.now().toString(),
          type: ['achievement', 'reminder', 'celebration'][Math.floor(Math.random() * 3)] as any,
          title: getRandomNotificationTitle(),
          message: getRandomNotificationMessage(),
          timestamp: new Date(),
          isRead: false,
          priority: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as any,
          icon: [Trophy, Star, Heart, Zap][Math.floor(Math.random() * 4)]
        };

        setNotifications(prev => [newNotification, ...prev.slice(0, 9)]); // Keep only 10 notifications
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Update unread count
  useEffect(() => {
    setUnreadCount(notifications.filter(n => !n.isRead).length);
  }, [notifications]);

  const getRandomNotificationTitle = () => {
    const titles = [
      'Great Job! 🎉',
      'New Achievement! 🏆',
      'Learning Milestone! ⭐',
      'Keep Going! 💪',
      'Awesome Progress! 🚀',
      'You\'re Amazing! 🌟'
    ];
    return titles[Math.floor(Math.random() * titles.length)];
  };

  const getRandomNotificationMessage = () => {
    const messages = [
      'You\'ve earned a new badge for your dedication!',
      'Your reading skills are improving every day!',
      'Time for your next learning adventure!',
      'You\'ve helped a classmate today - you\'re a great friend!',
      'Your math scores are getting better and better!',
      'Keep up the fantastic work - you\'re doing amazing!'
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const getNotificationIcon = (notification: Notification) => {
    if (notification.icon) {
      return <notification.icon className="h-5 w-5" />;
    }

    switch (notification.type) {
      case 'achievement':
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 'reminder':
        return <AlertCircle className="h-5 w-5 text-blue-500" />;
      case 'celebration':
        return <Star className="h-5 w-5 text-purple-500" />;
      case 'social':
        return <Users className="h-5 w-5 text-green-500" />;
      case 'system':
        return <Info className="h-5 w-5 text-gray-500" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };

  const getNotificationColor = (type: string, priority: string) => {
    if (priority === 'urgent') return 'border-l-red-500 bg-red-50';
    if (priority === 'high') return 'border-l-orange-500 bg-orange-50';
    if (priority === 'medium') return 'border-l-blue-500 bg-blue-50';
    return 'border-l-gray-500 bg-gray-50';
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      urgent: 'bg-red-100 text-red-800',
      high: 'bg-orange-100 text-orange-800', 
      medium: 'bg-blue-100 text-blue-800',
      low: 'bg-gray-100 text-gray-800'
    };

    return (
      <Badge variant="outline" className={`text-xs ${colors[priority as keyof typeof colors]}`}>
        {priority}
      </Badge>
    );
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="relative">
      {/* Notification Bell */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="relative"
        data-testid="notification-bell"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center text-xs p-0"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </Badge>
        )}
      </Button>

      {/* Notification Panel */}
      {isOpen && (
        <Card className="absolute right-0 top-12 w-96 max-h-[600px] z-50 shadow-2xl border-2">
          <div className="p-4 border-b bg-gradient-to-r from-primary/10 to-secondary/10">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">Notifications</h3>
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={markAllAsRead}
                    data-testid="mark-all-read"
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Mark All Read
                  </Button>
                )}
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsOpen(false)}
                  data-testid="close-notifications"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
            {unreadCount > 0 && (
              <p className="text-sm text-muted-foreground mt-1">
                You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
              </p>
            )}
          </div>

          <ScrollArea className="max-h-[500px]">
            <div className="p-2">
              {notifications.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No notifications yet</p>
                  <p className="text-sm">We'll let you know when something exciting happens!</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {notifications.map((notification) => (
                    <Card
                      key={notification.id}
                      className={cn(
                        "p-3 cursor-pointer transition-all border-l-4",
                        getNotificationColor(notification.type, notification.priority),
                        !notification.isRead && "ring-1 ring-primary/20",
                        notification.isRead && "opacity-75"
                      )}
                      onClick={() => markAsRead(notification.id)}
                      data-testid={`notification-${notification.id}`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0 mt-1">
                          {getNotificationIcon(notification)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium text-sm truncate">
                              {notification.title}
                            </h4>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 flex-shrink-0"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeNotification(notification.id);
                              }}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {notification.message}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">
                              {formatTimestamp(notification.timestamp)}
                            </span>
                            <div className="flex items-center space-x-2">
                              {getPriorityBadge(notification.priority)}
                              {notification.actionRequired && (
                                <Badge variant="outline" className="text-xs bg-yellow-100 text-yellow-800">
                                  Action Required
                                </Badge>
                              )}
                              {!notification.isRead && (
                                <div className="w-2 h-2 bg-primary rounded-full"></div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </ScrollArea>
        </Card>
      )}
    </div>
  );
}