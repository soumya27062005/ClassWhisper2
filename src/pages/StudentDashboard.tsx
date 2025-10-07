import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HeroButton, SuccessButton } from "@/components/ui/button-variants";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { mockClasses, mockAssignments, mockProgress, mockAnnouncements } from "@/lib/mock-data";
import { 
  BookOpen, 
  LogOut, 
  Plus, 
  Clock, 
  CheckCircle2, 
  TrendingUp,
  MessageSquare,
  Bell,
  Award,
  Flame
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { SubmitAssignmentDialog } from "@/components/SubmitAssignmentDialog";
import { AIChatDialog } from "@/components/AIChatDialog";

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [classCode, setClassCode] = useState("");
  const [showAIChat, setShowAIChat] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);

  const handleJoinClass = () => {
    toast({
      title: "Joined class successfully!",
      description: `You've been added to ${mockClasses[0].name}`,
    });
    setClassCode("");
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const upcomingAssignments = mockAssignments
    .filter(a => a.status === 'pending')
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())
    .slice(0, 3);

  const recentAnnouncements = mockAnnouncements.slice(0, 2);

  const handleSubmitAssignment = (assignment: any) => {
    setSelectedAssignment(assignment);
    setShowSubmitDialog(true);
  };

  const handleAssignmentSubmit = (submissionData: any) => {
    console.log("Assignment submitted:", submissionData);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <BookOpen className="h-6 w-6 text-primary" />
            <div>
              <h1 className="text-xl font-bold">Class Whisper</h1>
              <p className="text-sm text-muted-foreground">Welcome back, {user?.name}!</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => toast({ title: "Notifications", description: "You have 3 new notifications" })}
            >
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Classes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{mockClasses.length}</div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">{upcomingAssignments.length}</div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Average Grade</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-3xl font-bold text-success">91%</div>
                <TrendingUp className="h-5 w-5 text-success" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Day Streak</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-3xl font-bold">7</div>
                <Flame className="h-5 w-5 text-accent" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* My Classes */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">My Classes</h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <HeroButton>
                      <Plus className="h-4 w-4 mr-2" />
                      Join Class
                    </HeroButton>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Join a Class</DialogTitle>
                      <DialogDescription>
                        Enter the class code provided by your teacher
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Input
                        placeholder="Enter class code"
                        value={classCode}
                        onChange={(e) => setClassCode(e.target.value)}
                      />
                      <HeroButton className="w-full" onClick={handleJoinClass}>
                        Join Class
                      </HeroButton>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              
              <div className="grid gap-4">
                {mockClasses.map((cls) => (
                  <Card 
                    key={cls.id} 
                    className="glass-card hover:shadow-lg transition-all cursor-pointer group"
                    onClick={() => navigate(`/class/${cls.id}`)}
                  >
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="group-hover:text-primary transition-colors">{cls.name}</CardTitle>
                          <CardDescription>{cls.teacherName} • {cls.subject}</CardDescription>
                        </div>
                        <Badge variant="secondary">{cls.code}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {mockProgress.find(p => p.classId === cls.id) && (
                          <>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Progress</span>
                              <span className="font-medium">
                                {mockProgress.find(p => p.classId === cls.id)?.completed} / {mockProgress.find(p => p.classId === cls.id)?.total} tasks
                              </span>
                            </div>
                            <Progress value={(mockProgress.find(p => p.classId === cls.id)!.completed / mockProgress.find(p => p.classId === cls.id)!.total) * 100} />
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Upcoming Assignments */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Upcoming Assignments</h2>
              <div className="space-y-4">
                {upcomingAssignments.map((assignment) => (
                  <Card key={assignment.id} className="glass-card">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{assignment.title}</CardTitle>
                          <CardDescription>
                            {mockClasses.find(c => c.id === assignment.classId)?.name}
                          </CardDescription>
                        </div>
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Due {assignment.dueDate.toLocaleDateString()}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{assignment.description}</p>
                      <SuccessButton 
                        size="sm"
                        onClick={() => handleSubmitAssignment(assignment)}
                      >
                        Submit Assignment
                      </SuccessButton>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Assistant */}
            <Card className="glass-card border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  AI Assistant
                </CardTitle>
                <CardDescription>
                  Ask me anything about your courses
                </CardDescription>
              </CardHeader>
              <CardContent>
                <HeroButton 
                  className="w-full" 
                  onClick={() => setShowAIChat(true)}
                >
                  Start Chat
                </HeroButton>
              </CardContent>
            </Card>

            {/* Recent Announcements */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Announcements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentAnnouncements.map((announcement) => (
                  <div key={announcement.id} className="space-y-1">
                    <div className="font-medium text-sm">{announcement.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {announcement.authorName} • {announcement.createdAt.toLocaleDateString()}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {announcement.content}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-accent" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full gradient-accent flex items-center justify-center">
                    <Award className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">Week Warrior</div>
                    <div className="text-xs text-muted-foreground">7 day streak!</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full gradient-success flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">Perfect Score</div>
                    <div className="text-xs text-muted-foreground">100% on Physics quiz</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Dialogs */}
      <SubmitAssignmentDialog
        open={showSubmitDialog}
        onOpenChange={setShowSubmitDialog}
        assignment={selectedAssignment}
        onSubmit={handleAssignmentSubmit}
      />
      
      <AIChatDialog
        open={showAIChat}
        onOpenChange={setShowAIChat}
      />
    </div>
  );
};

export default StudentDashboard;
