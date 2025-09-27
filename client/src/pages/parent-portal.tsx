import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Mail, Phone, MapPin, TrendingUp, MessageCircle, Download, Bell, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { pdfService, WORKSHEET_CONTENT } from "@/lib/pdf-service";

export default function ParentPortal() {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [messageData, setMessageData] = useState({ subject: "", message: "" });
  const [activeView, setActiveView] = useState<'default' | 'assignments' | 'reports'>('default');
  const { toast } = useToast();

  // Mock data for demonstration
  const announcements = [
    {
      id: 1,
      title: "Parent-Teacher Conference",
      message: "Scheduled for this Friday at 2:00 PM. Please confirm your attendance.",
      date: "2024-09-25",
      isRead: false
    },
    {
      id: 2,
      title: "Library Week Activities",
      message: "Next week will feature special reading activities and story time sessions.",
      date: "2024-09-24",
      isRead: true
    },
    {
      id: 3,
      title: "School Holiday Notice",
      message: "School will be closed on October 10th for Heritage Day.",
      date: "2024-09-23",
      isRead: true
    }
  ];

  const studentProgress = {
    literacy: 85,
    numeracy: 78,
    lifeskills: 92
  };

  // Mock data for assignments and reports
  const assignments = [
    { id: 1, subject: 'Literacy', title: 'Reading Comprehension Worksheet', dueDate: '2024-09-30', status: 'pending' },
    { id: 2, subject: 'Numeracy', title: 'Addition Practice Sheet', dueDate: '2024-10-02', status: 'completed' },
    { id: 3, subject: 'Life Skills', title: 'Safety Rules Essay', dueDate: '2024-10-05', status: 'pending' }
  ];

  const reports = [
    { id: 1, title: 'Q3 Progress Report', subject: 'All Subjects', date: '2024-09-20', score: 85 },
    { id: 2, title: 'Literacy Assessment', subject: 'Literacy', date: '2024-09-15', score: 88 },
    { id: 3, title: 'Math Skills Evaluation', subject: 'Numeracy', date: '2024-09-10', score: 78 }
  ];

  // Click handlers for parent portal actions
  const handleViewAssignments = () => {
    setActiveView('assignments');
    toast({
      title: 'Assignments Loaded',
      description: 'Viewing current homework assignments',
    });
  };

  const handleDownloadMaterials = async () => {
    try {
      await pdfService.generateWorksheet({
        grade: 'Grade 1',
        subject: 'literacy',
        title: 'Parent Study Materials',
        content: [
          'Reading exercises for home practice',
          'Phonics activities to reinforce learning',
          'Writing practice worksheets',
          'Math problem solving activities',
          'Life skills discussion topics'
        ]
      });
      toast({
        title: 'Download Started',
        description: 'Study materials have been downloaded',
      });
    } catch (error) {
      toast({
        title: 'Download Error',
        description: 'Could not download materials. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleViewReports = () => {
    setActiveView('reports');
    toast({
      title: 'Reports Loaded',
      description: 'Viewing assessment and progress reports',
    });
  };

  const loginMutation = useMutation({
    mutationFn: async (data: { email: string; password: string }) => {
      // In a real implementation, this would authenticate with the backend
      if (data.email && data.password) {
        return { success: true, user: { name: "Parent User", email: data.email } };
      }
      throw new Error("Invalid credentials");
    },
    onSuccess: () => {
      setIsLoggedIn(true);
      toast({
        title: "Login Successful",
        description: "Welcome to the parent portal!",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const messageMutation = useMutation({
    mutationFn: async (data: { subject: string; message: string }) => {
      // Simulate sending message to teacher
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { success: true };
    },
    onSuccess: () => {
      setMessageData({ subject: "", message: "" });
      toast({
        title: "Message Sent",
        description: "Your message has been sent to the teacher.",
      });
    },
    onError: () => {
      toast({
        title: "Failed to Send",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(loginData);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageData.subject && messageData.message) {
      messageMutation.mutate(messageData);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Parent Portal</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay connected with your child's learning journey and access important school information
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Login Section */}
            <div className="lg:col-span-1">
              <Card className="shadow-lg border-2 border-border">
                <CardHeader>
                  <CardTitle className="text-center">Parent Login</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={loginData.email}
                        onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                        placeholder="parent@example.com"
                        required
                        data-testid="login-email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={loginData.password}
                        onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                        placeholder="••••••••"
                        required
                        data-testid="login-password"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={loginMutation.isPending}
                      data-testid="login-submit"
                    >
                      {loginMutation.isPending ? "Signing In..." : "Sign In"}
                    </Button>
                  </form>

                  <div className="mt-6 text-center">
                    <a href="#" className="text-primary hover:underline text-sm">Forgot Password?</a>
                    <p className="text-muted-foreground text-xs mt-2">
                      New parent? Contact the school office for access.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Portal Features Preview */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                      </div>
                      <h3 className="font-semibold text-foreground">Progress Tracking</h3>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">
                      Monitor your child's learning progress across all subjects with detailed reports and achievements.
                    </p>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Reading Level</span>
                        <span className="text-sm text-green-600">85%</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <Bell className="h-5 w-5 text-blue-600" />
                      </div>
                      <h3 className="font-semibold text-foreground">Announcements</h3>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">
                      Stay updated with the latest school news, events, and important notices.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-sm font-medium text-blue-800">Parent-Teacher Conference</p>
                        <p className="text-xs text-blue-600">This Friday, 2:00 PM</p>
                      </div>
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-sm font-medium text-blue-800">Library Week Activities</p>
                        <p className="text-xs text-blue-600">Next week - reading activities</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                        <MessageCircle className="h-5 w-5 text-purple-600" />
                      </div>
                      <h3 className="font-semibold text-foreground">Teacher Communication</h3>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">
                      Direct messaging with teachers and access to class-specific information and updates.
                    </p>
                    <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                      <Mail className="mr-2 h-4 w-4" />
                      Message Teacher
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                        <Download className="h-5 w-5 text-orange-600" />
                      </div>
                      <h3 className="font-semibold text-foreground">Home Resources</h3>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">
                      Access homework assignments, educational materials, and printable activities for home practice.
                    </p>
                    <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                      <Download className="mr-2 h-4 w-4" />
                      Access Resources
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome Back, Parent!</h1>
            <p className="text-muted-foreground">Manage your child's educational journey</p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => setIsLoggedIn(false)}
            data-testid="logout-button"
          >
            Logout
          </Button>
        </div>

        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="dashboard" data-testid="tab-dashboard">📊 Dashboard</TabsTrigger>
            <TabsTrigger value="progress" data-testid="tab-progress">📈 Progress</TabsTrigger>
            <TabsTrigger value="communication" data-testid="tab-communication">💬 Messages</TabsTrigger>
            <TabsTrigger value="resources" data-testid="tab-resources">📚 Resources</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <TrendingUp className="mr-2 h-5 w-5" />
                    This Week's Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Literacy</span>
                      <span className="text-sm text-green-600">{studentProgress.literacy}%</span>
                    </div>
                    <Progress value={studentProgress.literacy} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Numeracy</span>
                      <span className="text-sm text-blue-600">{studentProgress.numeracy}%</span>
                    </div>
                    <Progress value={studentProgress.numeracy} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Life Skills</span>
                      <span className="text-sm text-purple-600">{studentProgress.lifeskills}%</span>
                    </div>
                    <Progress value={studentProgress.lifeskills} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* Recent Announcements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <Bell className="mr-2 h-5 w-5" />
                    Recent Announcements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {announcements.slice(0, 3).map((announcement) => (
                    <div 
                      key={announcement.id}
                      className={`p-3 rounded-lg ${announcement.isRead ? 'bg-muted' : 'bg-blue-50 border border-blue-200'}`}
                    >
                      <p className="text-sm font-medium">{announcement.title}</p>
                      <p className="text-xs text-muted-foreground">{announcement.date}</p>
                      {!announcement.isRead && (
                        <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-1"></span>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline" data-testid="download-reports">
                    <Download className="mr-2 h-4 w-4" />
                    Download Progress Report
                  </Button>
                  <Button className="w-full justify-start" variant="outline" data-testid="message-teacher">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Message Teacher
                  </Button>
                  <Button className="w-full justify-start" variant="outline" data-testid="view-homework">
                    <Download className="mr-2 h-4 w-4" />
                    View Homework
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Detailed Progress Report</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {Object.entries(studentProgress).map(([subject, progress]) => (
                    <div key={subject}>
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="text-lg font-medium capitalize">{subject}</h4>
                        <span className="text-lg font-semibold text-primary">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-3 mb-2" />
                      <p className="text-sm text-muted-foreground">
                        {progress >= 90 ? "Excellent progress!" : 
                         progress >= 80 ? "Good progress, keep it up!" :
                         progress >= 70 ? "Steady progress, room for improvement" :
                         "Needs additional support"}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Communication Tab */}
          <TabsContent value="communication" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Send Message to Teacher</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSendMessage} className="space-y-4">
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      value={messageData.subject}
                      onChange={(e) => setMessageData({...messageData, subject: e.target.value})}
                      placeholder="Enter message subject"
                      required
                      data-testid="message-subject"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      value={messageData.message}
                      onChange={(e) => setMessageData({...messageData, message: e.target.value})}
                      placeholder="Enter your message here..."
                      rows={6}
                      required
                      data-testid="message-content"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    disabled={messageMutation.isPending}
                    data-testid="send-message"
                  >
                    {messageMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" className="space-y-6">
            {activeView === 'assignments' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Homework Assignments</h2>
                  <Button variant="outline" onClick={() => setActiveView('default')}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Resources
                  </Button>
                </div>
                <div className="space-y-4" data-testid="assignments-list">
                  {assignments.map((assignment) => (
                    <Card key={assignment.id} data-testid={`assignment-item-${assignment.id}`}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold">{assignment.title}</h3>
                            <p className="text-sm text-muted-foreground">{assignment.subject}</p>
                            <p className="text-sm">Due: {assignment.dueDate}</p>
                          </div>
                          <span className={`px-2 py-1 rounded text-xs ${
                            assignment.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {assignment.status}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
            
            {activeView === 'reports' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Assessment Reports</h2>
                  <Button variant="outline" onClick={() => setActiveView('default')}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Resources
                  </Button>
                </div>
                <div className="space-y-4" data-testid="reports-list">
                  {reports.map((report) => (
                    <Card key={report.id} data-testid={`report-item-${report.id}`}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold">{report.title}</h3>
                            <p className="text-sm text-muted-foreground">{report.subject}</p>
                            <p className="text-sm">Date: {report.date}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold">{report.score}%</div>
                            <div className={`text-xs ${report.score >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                              {report.score >= 80 ? 'Excellent' : 'Good'}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
            
            {activeView === 'default' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">📋</div>
                  <h3 className="text-lg font-semibold mb-2">Homework Assignments</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    View current and upcoming homework assignments
                  </p>
                  <Button 
                    className="w-full" 
                    data-testid="view-assignments"
                    onClick={handleViewAssignments}
                  >
                    View Assignments
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">📚</div>
                  <h3 className="text-lg font-semibold mb-2">Study Materials</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Download worksheets and practice materials
                  </p>
                  <Button 
                    className="w-full" 
                    data-testid="download-materials"
                    onClick={handleDownloadMaterials}
                  >
                    Download Materials
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">📊</div>
                  <h3 className="text-lg font-semibold mb-2">Assessment Reports</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    View detailed assessment and progress reports
                  </p>
                  <Button 
                    className="w-full" 
                    data-testid="view-reports"
                    onClick={handleViewReports}
                  >
                    View Reports
                  </Button>
                </CardContent>
              </Card>
            </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
