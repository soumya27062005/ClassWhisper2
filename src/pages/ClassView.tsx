import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockClasses, mockAssignments, mockAnnouncements } from "@/lib/mock-data";
import { ArrowLeft, Users, FileText, Bell, Calendar } from "lucide-react";

const ClassView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const classData = mockClasses.find(c => c.id === id);
  const classAssignments = mockAssignments.filter(a => a.classId === id);
  const classAnnouncements = mockAnnouncements.filter(a => a.classId === id);

  if (!classData) {
    return <div>Class not found</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/40 backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Class Header */}
        <Card className="glass-card mb-8">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-3xl mb-2">{classData.name}</CardTitle>
                <CardDescription className="text-lg">
                  {classData.teacherName} • {classData.subject}
                </CardDescription>
              </div>
              <div className="text-right space-y-2">
                <Badge variant="secondary" className="text-lg px-4 py-1">{classData.code}</Badge>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span className="text-sm">{classData.students} students</span>
                </div>
              </div>
            </div>
          </CardHeader>
          {classData.description && (
            <CardContent>
              <p className="text-muted-foreground">{classData.description}</p>
            </CardContent>
          )}
        </Card>

        {/* Class Content */}
        <Tabs defaultValue="assignments" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="assignments">
              <FileText className="h-4 w-4 mr-2" />
              Assignments
            </TabsTrigger>
            <TabsTrigger value="announcements">
              <Bell className="h-4 w-4 mr-2" />
              Announcements
            </TabsTrigger>
            <TabsTrigger value="people">
              <Users className="h-4 w-4 mr-2" />
              People
            </TabsTrigger>
          </TabsList>

          <TabsContent value="assignments" className="space-y-4">
            {classAssignments.length === 0 ? (
              <Card className="glass-card">
                <CardContent className="text-center py-12">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No assignments yet</p>
                </CardContent>
              </Card>
            ) : (
              classAssignments.map((assignment) => (
                <Card key={assignment.id} className="glass-card">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{assignment.title}</CardTitle>
                        <CardDescription className="mt-2">{assignment.description}</CardDescription>
                      </div>
                      <Badge variant={assignment.status === 'submitted' ? 'default' : 'outline'}>
                        {assignment.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Due: {assignment.dueDate.toLocaleDateString()}
                      </div>
                      <div>Points: {assignment.points}</div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="announcements" className="space-y-4">
            {classAnnouncements.length === 0 ? (
              <Card className="glass-card">
                <CardContent className="text-center py-12">
                  <Bell className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No announcements yet</p>
                </CardContent>
              </Card>
            ) : (
              classAnnouncements.map((announcement) => (
                <Card key={announcement.id} className="glass-card">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle>{announcement.title}</CardTitle>
                      {announcement.pinned && <Badge>Pinned</Badge>}
                    </div>
                    <CardDescription>
                      {announcement.authorName} • {announcement.createdAt.toLocaleDateString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{announcement.content}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="people">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Class Members</CardTitle>
                <CardDescription>{classData.students} students enrolled</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Teacher</h3>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center text-white font-semibold">
                        {classData.teacherName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-medium">{classData.teacherName}</div>
                        <div className="text-sm text-muted-foreground">Instructor</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Students</h3>
                    <p className="text-sm text-muted-foreground">
                      {classData.students} students are enrolled in this class
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ClassView;
