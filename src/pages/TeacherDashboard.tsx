import { QRGenerator } from "@/components/QRGenerator";
import { DashboardNav } from "@/components/DashboardNav";
import { ResourcesSection } from "@/components/ResourcesSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  Clock, 
  FileText, 
  BarChart3, 
  Upload,
  Calendar,
  GraduationCap,
  Target,
  TrendingUp,
  BookOpen,
  Settings
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const mockAttendanceData = [
  { name: "Alice Johnson", status: "present", time: "09:02 AM", verified: true },
  { name: "Bob Smith", status: "present", time: "09:05 AM", verified: true },
  { name: "Carol White", status: "absent", time: "-", verified: false },
  { name: "David Brown", status: "present", time: "09:01 AM", verified: true },
  { name: "Emma Wilson", status: "late", time: "09:15 AM", verified: true },
];

const mockClassSchedule = [
  { time: "09:00 AM", subject: "Data Structures", room: "Lab 201", status: "ongoing" },
  { time: "11:00 AM", subject: "Algorithms", room: "Room 105", status: "upcoming" },
  { time: "02:00 PM", subject: "Database Systems", room: "Lab 301", status: "upcoming" },
];

export default function TeacherDashboard() {
  const navigate = useNavigate();

  const presentCount = mockAttendanceData.filter(s => s.status === "present").length;
  const totalStudents = mockAttendanceData.length;
  const attendanceRate = Math.round((presentCount / totalStudents) * 100);

  return (
    <div className="min-h-screen bg-gradient-background">
      <DashboardNav userType="teacher" userName="Dr. Smith" notifications={5} />
      
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Welcome, Dr. Smith!</h1>
            <p className="text-muted-foreground">Computer Science Department • Professor</p>
          </div>
          <Badge variant="outline" className="text-sm">
            <Clock className="h-4 w-4 mr-1" />
            Session Active
          </Badge>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="management">Management</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                      <p className="text-2xl font-bold">156</p>
                    </div>
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Avg. Attendance</p>
                      <p className="text-2xl font-bold">87.3%</p>
                    </div>
                    <Target className="h-8 w-8 text-success" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Class Performance</p>
                      <p className="text-2xl font-bold">8.1 Avg</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-accent" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <QRGenerator />
                
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      Today's Schedule
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockClassSchedule.map((class_, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            class_.status === "ongoing" ? "bg-success" : "bg-muted-foreground"
                          }`} />
                          <div>
                            <p className="font-medium">{class_.subject}</p>
                            <p className="text-sm text-muted-foreground">{class_.room}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{class_.time}</p>
                          <Badge variant={class_.status === "ongoing" ? "default" : "outline"} className="text-xs">
                            {class_.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Marks
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Create Assignment
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Class
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Reports
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="attendance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Live Attendance - CS101
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-success">{presentCount}</p>
                    <p className="text-sm text-muted-foreground">Present</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-warning">1</p>
                    <p className="text-sm text-muted-foreground">Late</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-destructive">1</p>
                    <p className="text-sm text-muted-foreground">Absent</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Attendance Rate</span>
                    <span className="font-medium">{attendanceRate}%</span>
                  </div>
                  <Progress value={attendanceRate} className="h-2" />
                </div>

                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {mockAttendanceData.map((student, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                      <span className="font-medium">{student.name}</span>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={
                            student.status === "present" ? "default" : 
                            student.status === "late" ? "secondary" : "outline"
                          }
                          className={
                            student.status === "present" ? "bg-success" :
                            student.status === "late" ? "bg-warning" : "bg-destructive"
                          }
                        >
                          {student.status}
                        </Badge>
                        {student.time !== "-" && (
                          <span className="text-xs text-muted-foreground">{student.time}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Class Performance Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    Analytics charts will be displayed here
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Attendance Patterns</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    Attendance analytics will be displayed here
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="resources" className="space-y-6">
            <ResourcesSection />
          </TabsContent>

          <TabsContent value="management" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Student Management
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    View All Students
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Export Attendance
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Bulk Upload Marks
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-primary" />
                    Course Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <GraduationCap className="h-4 w-4 mr-2" />
                    Course Details
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    Manage Schedule
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Course Materials
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

      </div>
    </div>
  );
}