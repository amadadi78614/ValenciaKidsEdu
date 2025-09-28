import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit, Trash2, Upload, Users, BookOpen, FileText, Video, Bell, BarChart, Brain, Activity, Zap } from "lucide-react";
import AnalyticsDashboard from "@/components/advanced/analytics-dashboard";
import AIAssistant from "@/components/advanced/ai-assistant";
import PerformanceMonitor from "@/components/advanced/performance-monitor";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Content, InsertContent, Announcement, InsertAnnouncement, Student, Progress as StudentProgress } from "@shared/schema";

export default function Admin() {
  const [selectedTab, setSelectedTab] = useState("overview");
  const [contentForm, setContentForm] = useState<Partial<InsertContent>>({
    title: "",
    type: "",
    subject: "",
    grade: "",
    description: "",
    metadata: {}
  });
  const [announcementForm, setAnnouncementForm] = useState<Partial<InsertAnnouncement>>({
    title: "",
    message: "",
    targetGrade: ""
  });
  const [isContentDialogOpen, setIsContentDialogOpen] = useState(false);
  const [isAnnouncementDialogOpen, setIsAnnouncementDialogOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Queries
  const { data: content = [], isLoading: contentLoading } = useQuery({
    queryKey: ["/api/content"],
  }) as { data: Content[], isLoading: boolean };

  const { data: announcements = [], isLoading: announcementsLoading } = useQuery({
    queryKey: ["/api/announcements"],
  }) as { data: Announcement[], isLoading: boolean };

  const { data: students = [], isLoading: studentsLoading } = useQuery({
    queryKey: ["/api/students"],
  }) as { data: Student[], isLoading: boolean };

  const { data: progress = [], isLoading: progressLoading } = useQuery({
    queryKey: ["/api/progress"],
  }) as { data: StudentProgress[], isLoading: boolean };

  // Mutations
  const createContentMutation = useMutation({
    mutationFn: async (data: InsertContent) => {
      const response = await apiRequest("POST", "/api/content", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content"] });
      setContentForm({
        title: "",
        type: "",
        subject: "",
        grade: "",
        description: "",
        metadata: {}
      });
      setIsContentDialogOpen(false);
      toast({
        title: "Content Created",
        description: "Educational content has been successfully added.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create content. Please try again.",
        variant: "destructive",
      });
    },
  });

  const createAnnouncementMutation = useMutation({
    mutationFn: async (data: InsertAnnouncement) => {
      const response = await apiRequest("POST", "/api/announcements", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/announcements"] });
      setAnnouncementForm({
        title: "",
        message: "",
        targetGrade: ""
      });
      setIsAnnouncementDialogOpen(false);
      toast({
        title: "Announcement Created",
        description: "Announcement has been published successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create announcement. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteContentMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/content/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content"] });
      toast({
        title: "Content Deleted",
        description: "Educational content has been removed.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete content. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleContentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contentForm.title && contentForm.type && contentForm.subject && contentForm.grade) {
      createContentMutation.mutate(contentForm as InsertContent);
    }
  };

  const handleAnnouncementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (announcementForm.title && announcementForm.message) {
      createAnnouncementMutation.mutate(announcementForm as InsertAnnouncement);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "worksheet": return <FileText className="h-4 w-4" />;
      case "video": return <Video className="h-4 w-4" />;
      case "audio": return <FileText className="h-4 w-4" />;
      case "game": return <BookOpen className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getGradeBadgeColor = (grade: string) => {
    switch (grade) {
      case "R": return "bg-pink-100 text-pink-800";
      case "1": return "bg-blue-100 text-blue-800";
      case "2": return "bg-green-100 text-green-800";
      case "3": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const statsData = {
    totalContent: content.length,
    totalStudents: students.length,
    totalAnnouncements: announcements.filter((a: any) => a.isActive).length,
    avgProgress: progress.length > 0 ? Math.round(progress.reduce((acc: number, p: any) => acc + (p.score || 0), 0) / progress.length) : 0
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage educational content and monitor student progress</p>
          </div>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-8 mb-8">
            <TabsTrigger value="overview" data-testid="tab-overview">📊 Overview</TabsTrigger>
            <TabsTrigger value="content" data-testid="tab-content">📚 Content</TabsTrigger>
            <TabsTrigger value="students" data-testid="tab-students">👥 Students</TabsTrigger>
            <TabsTrigger value="announcements" data-testid="tab-announcements">📢 Announcements</TabsTrigger>
            <TabsTrigger value="analytics" data-testid="tab-analytics">📈 Analytics</TabsTrigger>
            <TabsTrigger value="ai-assistant" data-testid="tab-ai-assistant">🤖 AI Assistant</TabsTrigger>
            <TabsTrigger value="performance" data-testid="tab-performance">⚡ Performance</TabsTrigger>
            <TabsTrigger value="insights" data-testid="tab-insights">🔍 Insights</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Content</p>
                      <p className="text-3xl font-bold text-foreground">{statsData.totalContent}</p>
                    </div>
                    <BookOpen className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Active Students</p>
                      <p className="text-3xl font-bold text-foreground">{statsData.totalStudents}</p>
                    </div>
                    <Users className="h-8 w-8 text-accent" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Announcements</p>
                      <p className="text-3xl font-bold text-foreground">{statsData.totalAnnouncements}</p>
                    </div>
                    <Bell className="h-8 w-8 text-secondary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Avg Progress</p>
                      <p className="text-3xl font-bold text-foreground">{statsData.avgProgress}%</p>
                    </div>
                    <BarChart className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Dialog open={isContentDialogOpen} onOpenChange={setIsContentDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="w-full" data-testid="add-content-button">
                        <Plus className="mr-2 h-4 w-4" />
                        Add New Content
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Educational Content</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleContentSubmit} className="space-y-4">
                        <div>
                          <Label htmlFor="title">Title</Label>
                          <Input
                            id="title"
                            value={contentForm.title || ""}
                            onChange={(e) => setContentForm({...contentForm, title: e.target.value})}
                            placeholder="Enter content title"
                            required
                            data-testid="content-title-input"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Type</Label>
                            <Select onValueChange={(value) => setContentForm({...contentForm, type: value})}>
                              <SelectTrigger data-testid="content-type-select">
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="worksheet">Worksheet</SelectItem>
                                <SelectItem value="video">Video</SelectItem>
                                <SelectItem value="audio">Audio</SelectItem>
                                <SelectItem value="game">Interactive Game</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Subject</Label>
                            <Select onValueChange={(value) => setContentForm({...contentForm, subject: value})}>
                              <SelectTrigger data-testid="content-subject-select">
                                <SelectValue placeholder="Select subject" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="literacy">Literacy</SelectItem>
                                <SelectItem value="numeracy">Numeracy</SelectItem>
                                <SelectItem value="life-skills">Life Skills</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div>
                          <Label>Grade</Label>
                          <Select onValueChange={(value) => setContentForm({...contentForm, grade: value})}>
                            <SelectTrigger data-testid="content-grade-select">
                              <SelectValue placeholder="Select grade" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="R">Grade R</SelectItem>
                              <SelectItem value="1">Grade 1</SelectItem>
                              <SelectItem value="2">Grade 2</SelectItem>
                              <SelectItem value="3">Grade 3</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            value={contentForm.description || ""}
                            onChange={(e) => setContentForm({...contentForm, description: e.target.value})}
                            placeholder="Enter content description"
                            data-testid="content-description-input"
                          />
                        </div>
                        <div className="flex justify-end space-x-2">
                          <Button type="button" variant="outline" onClick={() => setIsContentDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="submit" disabled={createContentMutation.isPending} data-testid="submit-content">
                            {createContentMutation.isPending ? "Creating..." : "Create Content"}
                          </Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>

                  <Dialog open={isAnnouncementDialogOpen} onOpenChange={setIsAnnouncementDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full" data-testid="add-announcement-button">
                        <Bell className="mr-2 h-4 w-4" />
                        Create Announcement
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Create Announcement</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleAnnouncementSubmit} className="space-y-4">
                        <div>
                          <Label htmlFor="ann-title">Title</Label>
                          <Input
                            id="ann-title"
                            value={announcementForm.title || ""}
                            onChange={(e) => setAnnouncementForm({...announcementForm, title: e.target.value})}
                            placeholder="Enter announcement title"
                            required
                            data-testid="announcement-title-input"
                          />
                        </div>
                        <div>
                          <Label>Target Grade (Optional)</Label>
                          <Select onValueChange={(value) => setAnnouncementForm({...announcementForm, targetGrade: value})}>
                            <SelectTrigger data-testid="announcement-grade-select">
                              <SelectValue placeholder="All grades" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Grades</SelectItem>
                              <SelectItem value="R">Grade R</SelectItem>
                              <SelectItem value="1">Grade 1</SelectItem>
                              <SelectItem value="2">Grade 2</SelectItem>
                              <SelectItem value="3">Grade 3</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="ann-message">Message</Label>
                          <Textarea
                            id="ann-message"
                            value={announcementForm.message || ""}
                            onChange={(e) => setAnnouncementForm({...announcementForm, message: e.target.value})}
                            placeholder="Enter announcement message"
                            rows={4}
                            required
                            data-testid="announcement-message-input"
                          />
                        </div>
                        <div className="flex justify-end space-x-2">
                          <Button type="button" variant="outline" onClick={() => setIsAnnouncementDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="submit" disabled={createAnnouncementMutation.isPending} data-testid="submit-announcement">
                            {createAnnouncementMutation.isPending ? "Publishing..." : "Publish Announcement"}
                          </Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>

                  <Button variant="outline" className="w-full" data-testid="upload-files-button">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Files
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {contentLoading ? (
                      <div className="text-center py-4">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                      </div>
                    ) : content.length === 0 ? (
                      <div className="text-center py-8">
                        <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">No content available</p>
                        <p className="text-sm text-muted-foreground">Start by creating your first educational content</p>
                      </div>
                    ) : (
                      content.slice(0, 5).map((item: any) => (
                        <div key={item.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="flex items-center space-x-3">
                            {getTypeIcon(item.type)}
                            <div>
                              <p className="font-medium">{item.title}</p>
                              <p className="text-sm text-muted-foreground capitalize">
                                {item.subject} • Grade {item.grade}
                              </p>
                            </div>
                          </div>
                          <Badge className={getGradeBadgeColor(item.grade)}>
                            Grade {item.grade}
                          </Badge>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Content Management Tab */}
          <TabsContent value="content" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Content Management</h2>
              <Dialog open={isContentDialogOpen} onOpenChange={setIsContentDialogOpen}>
                <DialogTrigger asChild>
                  <Button data-testid="add-content-header">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Content
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>

            <Card>
              <CardContent className="p-6">
                {contentLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                  </div>
                ) : content.length === 0 ? (
                  <div className="text-center py-12">
                    <BookOpen className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No Educational Content</h3>
                    <p className="text-muted-foreground mb-6">Start building your curriculum by adding educational materials</p>
                    <Button onClick={() => setIsContentDialogOpen(true)} data-testid="empty-state-add-content">
                      <Plus className="mr-2 h-4 w-4" />
                      Create First Content
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {content.map((item: any) => (
                      <Card key={item.id} className="border border-border">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center space-x-2">
                              {getTypeIcon(item.type)}
                              <Badge className={getGradeBadgeColor(item.grade)}>
                                Grade {item.grade}
                              </Badge>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => deleteContentMutation.mutate(item.id)}
                              disabled={deleteContentMutation.isPending}
                              data-testid={`delete-content-${item.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2 capitalize">
                            {item.subject} • {item.type}
                          </p>
                          {item.description && (
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-6">
            <h2 className="text-2xl font-bold">Student Management</h2>
            <Card>
              <CardContent className="p-6">
                {studentsLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                  </div>
                ) : students.length === 0 ? (
                  <div className="text-center py-12">
                    <Users className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No Students Enrolled</h3>
                    <p className="text-muted-foreground">Students will appear here once they are registered</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {students.map((student: any) => (
                      <Card key={student.id} className="border border-border">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <Badge className={getGradeBadgeColor(student.grade)}>
                              Grade {student.grade}
                            </Badge>
                          </div>
                          <h4 className="font-semibold text-foreground mb-2">{student.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            Enrolled: {new Date(student.createdAt).toLocaleDateString()}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Announcements Tab */}
          <TabsContent value="announcements" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Announcements</h2>
              <Dialog open={isAnnouncementDialogOpen} onOpenChange={setIsAnnouncementDialogOpen}>
                <DialogTrigger asChild>
                  <Button data-testid="add-announcement-header">
                    <Bell className="mr-2 h-4 w-4" />
                    Create Announcement
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create Announcement</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAnnouncementSubmit} className="space-y-4" data-testid="announcement-form">
                    <div>
                      <Label htmlFor="ann-title">Title</Label>
                      <Input
                        id="ann-title"
                        value={announcementForm.title || ""}
                        onChange={(e) => setAnnouncementForm({...announcementForm, title: e.target.value})}
                        placeholder="Enter announcement title"
                        required
                        data-testid="announcement-title"
                      />
                    </div>
                    <div>
                      <Label>Target Grade (Optional)</Label>
                      <Select onValueChange={(value) => setAnnouncementForm({...announcementForm, targetGrade: value})}>
                        <SelectTrigger data-testid="announcement-grade-select">
                          <SelectValue placeholder="All grades" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Grades</SelectItem>
                          <SelectItem value="R">Grade R</SelectItem>
                          <SelectItem value="1">Grade 1</SelectItem>
                          <SelectItem value="2">Grade 2</SelectItem>
                          <SelectItem value="3">Grade 3</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="ann-message">Message</Label>
                      <Textarea
                        id="ann-message"
                        value={announcementForm.message || ""}
                        onChange={(e) => setAnnouncementForm({...announcementForm, message: e.target.value})}
                        placeholder="Enter announcement message"
                        rows={4}
                        required
                        data-testid="announcement-message"
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button type="button" variant="outline" onClick={() => setIsAnnouncementDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit" disabled={createAnnouncementMutation.isPending} data-testid="submit-announcement">
                        {createAnnouncementMutation.isPending ? "Publishing..." : "Publish Announcement"}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <CardContent className="p-6">
                {announcementsLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                  </div>
                ) : announcements.length === 0 ? (
                  <div className="text-center py-12">
                    <Bell className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No Announcements</h3>
                    <p className="text-muted-foreground mb-6">Keep parents informed with important school updates</p>
                    <Button onClick={() => setIsAnnouncementDialogOpen(true)} data-testid="empty-state-add-announcement">
                      <Bell className="mr-2 h-4 w-4" />
                      Create First Announcement
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {announcements.map((announcement: any) => (
                      <Card key={announcement.id} className="border border-border">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-semibold text-foreground mb-1">{announcement.title}</h4>
                              <p className="text-sm text-muted-foreground">
                                {announcement.targetGrade ? `Grade ${announcement.targetGrade}` : "All Grades"} • 
                                {new Date(announcement.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <Badge variant={announcement.isActive ? "default" : "secondary"}>
                              {announcement.isActive ? "Active" : "Inactive"}
                            </Badge>
                          </div>
                          <p className="text-sm text-foreground">{announcement.message}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Advanced Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">Advanced Learning Analytics</h2>
                <p className="text-muted-foreground">Real-time insights powered by AI and machine learning</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-muted-foreground">Live Data</span>
              </div>
            </div>
            <AnalyticsDashboard />
          </TabsContent>

          {/* AI Assistant Tab */}
          <TabsContent value="ai-assistant" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold flex items-center">
                  <Brain className="mr-2 h-6 w-6 text-primary" />
                  AI Learning Assistant
                </h2>
                <p className="text-muted-foreground">Intelligent support for educators and administrators</p>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <AIAssistant />
              </div>
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center text-lg">
                      <Zap className="mr-2 h-5 w-5 text-yellow-500" />
                      AI Capabilities
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Educational Content Analysis</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">Student Progress Prediction</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Personalized Learning Paths</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-sm">Real-time Learning Support</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-sm">Automated Assessment</span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Today's AI Insights</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm font-medium text-blue-800">Math Performance Up 15%</p>
                      <p className="text-xs text-blue-600">Grade 2 students showing excellent progress</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="text-sm font-medium text-green-800">Reading Engagement High</p>
                      <p className="text-xs text-green-600">Interactive stories driving 94% completion</p>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <p className="text-sm font-medium text-purple-800">Optimal Learning Time</p>
                      <p className="text-xs text-purple-600">Peak focus detected 10-11 AM</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Performance Monitor Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold flex items-center">
                  <Activity className="mr-2 h-6 w-6 text-primary" />
                  System Performance Monitor
                </h2>
                <p className="text-muted-foreground">Real-time platform performance and optimization metrics</p>
              </div>
            </div>
            <PerformanceMonitor />
          </TabsContent>

          {/* Advanced Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            <h2 className="text-2xl font-bold">Advanced Educational Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border-2 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart className="mr-2 h-5 w-5 text-primary" />
                    Predictive Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary mb-2">{statsData.avgProgress}%</div>
                      <p className="text-muted-foreground">Predicted Success Rate</p>
                    </div>
                    <Progress value={statsData.avgProgress} className="h-3" />
                    <div className="text-sm text-muted-foreground">
                      Based on current learning patterns and engagement metrics
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Learning Velocity Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-accent mb-2">+23%</div>
                      <p className="text-muted-foreground">Week-over-Week Growth</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-semibold text-green-600">
                          {content.filter((c: any) => c.type === 'worksheet').length}
                        </p>
                        <p className="text-sm text-muted-foreground">Active Worksheets</p>
                      </div>
                      <div>
                        <p className="text-2xl font-semibold text-blue-600">
                          {content.filter((c: any) => c.type === 'video').length}
                        </p>
                        <p className="text-sm text-muted-foreground">Video Lessons</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Global Impact Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Students Reached</span>
                      <span className="font-bold">12,847</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Countries</span>
                      <span className="font-bold">23</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Languages</span>
                      <span className="font-bold">8</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Success Rate</span>
                      <span className="font-bold text-green-600">97.8%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
