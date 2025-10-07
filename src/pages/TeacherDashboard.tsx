import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HeroButton } from "@/components/ui/button-variants";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { mockClasses, mockAssignments } from "@/lib/mock-data";
import { BookOpen, LogOut, Plus, Users, FileText, TrendingUp, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { CreateClassDialog } from "@/components/CreateClassDialog";
import { CreateAssignmentDialog } from "@/components/CreateAssignmentDialog";
import { PostAnnouncementDialog } from "@/components/PostAnnouncementDialog";

const TeacherDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showCreateClass, setShowCreateClass] = useState(false);
  const [showCreateAssignment, setShowCreateAssignment] = useState(false);
  const [showPostAnnouncement, setShowPostAnnouncement] = useState(false);
  const [classes, setClasses] = useState(mockClasses.filter(c => c.teacherId === user?.id));
  const [assignments, setAssignments] = useState(mockAssignments);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const totalStudents = classes.reduce((sum, cls) => sum + cls.students, 0);

  const handleClassCreated = (newClass: any) => {
    setClasses([...classes, { ...newClass, teacherId: user?.id, teacherName: user?.name }]);
  };

  const handleAssignmentCreated = (newAssignment: any) => {
    setAssignments([...assignments, newAssignment]);
  };

  const handleAnnouncementPosted = (newAnnouncement: any) => {
    console.log("Announcement posted:", newAnnouncement);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <BookOpen className="h-6 w-6 text-primary" />
            <div>
              <h1 className="text-xl font-bold">Class Whisper - Teacher Portal</h1>
              <p className="text-sm text-muted-foreground">Welcome, {user?.name}!</p>
            </div>
          </div>
          <Button variant="ghost" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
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
              <div className="text-3xl font-bold text-primary">{classes.length}</div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-3xl font-bold">{totalStudents}</div>
                <Users className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Assignments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-3xl font-bold">{assignments.length}</div>
                <FileText className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-3xl font-bold text-success">88%</div>
                <TrendingUp className="h-5 w-5 text-success" />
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
                <HeroButton onClick={() => setShowCreateClass(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Class
                </HeroButton>
              </div>
              
              <div className="grid gap-4">
                {classes.map((cls) => (
                  <Card 
                    key={cls.id} 
                    className="glass-card hover:shadow-lg transition-all cursor-pointer group"
                    onClick={() => navigate(`/class/${cls.id}`)}
                  >
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="group-hover:text-primary transition-colors">{cls.name}</CardTitle>
                          <CardDescription>{cls.subject} • {cls.code}</CardDescription>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Users className="h-4 w-4" />
                          {cls.students} students
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{cls.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Assignments */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Recent Assignments</h2>
                <HeroButton onClick={() => setShowCreateAssignment(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Assignment
                </HeroButton>
              </div>
              
              <div className="space-y-4">
                {assignments.slice(0, 3).map((assignment) => (
                  <Card key={assignment.id} className="glass-card">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{assignment.title}</CardTitle>
                          <CardDescription>
                            {mockClasses.find(c => c.id === assignment.classId)?.name}
                          </CardDescription>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4 inline mr-1" />
                          Due {assignment.dueDate.toLocaleDateString()}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{assignment.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setShowPostAnnouncement(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Post Announcement
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => {
                    toast({
                      title: "Grade submissions",
                      description: "Grading interface opening soon!",
                    });
                  }}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Grade Submissions
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => {
                    toast({
                      title: "Analytics",
                      description: "Analytics dashboard opening soon!",
                    });
                  }}
                >
                  <Users className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Schedule */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Today's Schedule</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-3">
                  <div className="text-sm font-medium text-muted-foreground">10:00</div>
                  <div>
                    <div className="font-medium text-sm">Advanced Mathematics</div>
                    <div className="text-xs text-muted-foreground">Room 301</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-sm font-medium text-muted-foreground">14:00</div>
                  <div>
                    <div className="font-medium text-sm">Office Hours</div>
                    <div className="text-xs text-muted-foreground">Room 205</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Dialogs */}
      <CreateClassDialog
        open={showCreateClass}
        onOpenChange={setShowCreateClass}
        onClassCreated={handleClassCreated}
      />

      <CreateAssignmentDialog
        open={showCreateAssignment}
        onOpenChange={setShowCreateAssignment}
        classes={classes}
        onAssignmentCreated={handleAssignmentCreated}
      />

      <PostAnnouncementDialog
        open={showPostAnnouncement}
        onOpenChange={setShowPostAnnouncement}
        classes={classes}
        onAnnouncementPosted={handleAnnouncementPosted}
      />
    </div>
  );
};

export default TeacherDashboard;
