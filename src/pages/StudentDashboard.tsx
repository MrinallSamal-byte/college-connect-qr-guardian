import { AttendanceScanner } from "@/components/AttendanceScanner";
import { CollegeCoinDisplay } from "@/components/CollegeCoinDisplay";
import { LeaderboardCard } from "@/components/LeaderboardCard";
import { DashboardNav } from "@/components/DashboardNav";
import { ResourcesSection } from "@/components/ResourcesSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar, 
  FileText, 
  UtensilsCrossed, 
  AlertCircle, 
  Target,
  TrendingUp,
  Award,
  BookOpen,
  GraduationCap,
  Clock
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const mockSubjects = [
  { name: "Data Structures", attendance: 92, total: 25, present: 23 },
  { name: "Algorithms", attendance: 88, total: 20, present: 18 },
  { name: "Database Systems", attendance: 96, total: 22, present: 21 },
  { name: "Computer Networks", attendance: 85, total: 18, present: 15 },
];

export default function StudentDashboard() {
  const navigate = useNavigate();
  const todayAttendance = 3; // Classes attended today
  const totalToday = 4; // Total classes today

  return (
    <div className="min-h-screen bg-gradient-background">
      <DashboardNav userType="student" userName="Alex Johnson" notifications={3} />
      
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, Alex!</h1>
            <p className="text-muted-foreground">Computer Science Engineering • Semester 6</p>
          </div>
          <Badge variant="outline" className="text-sm">
            <Calendar className="h-4 w-4 mr-1" />
            {todayAttendance}/{totalToday} Today
          </Badge>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Overall Attendance</p>
                      <p className="text-2xl font-bold">90.2%</p>
                    </div>
                    <Target className="h-8 w-8 text-success" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Academic Performance</p>
                      <p className="text-2xl font-bold">8.4 GPA</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">College Coins</p>
                      <p className="text-2xl font-bold">12,650</p>
                    </div>
                    <Award className="h-8 w-8 text-accent" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <AttendanceScanner />
              </div>
              <div className="space-y-6">
                <CollegeCoinDisplay balance={12650} todayEarned={150} />
                <LeaderboardCard />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="attendance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  Subject-wise Attendance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockSubjects.map((subject, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{subject.name}</span>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={subject.attendance >= 90 ? "default" : subject.attendance >= 75 ? "secondary" : "destructive"}
                          className={subject.attendance >= 90 ? "bg-success" : subject.attendance >= 75 ? "bg-warning" : ""}
                        >
                          {subject.attendance}%
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {subject.present}/{subject.total}
                        </span>
                      </div>
                    </div>
                    <Progress value={subject.attendance} className="h-2" />
                    {subject.attendance < 75 && (
                      <div className="flex items-center gap-1 text-xs text-destructive">
                        <AlertCircle className="h-3 w-3" />
                        Below minimum requirement (75%)
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="space-y-6">
            <ResourcesSection />
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    Current Semester
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">CGPA</span>
                      <span className="font-medium">8.4</span>
                    </div>
                    <Progress value={84} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Credits Completed</span>
                      <span className="font-medium">120/180</span>
                    </div>
                    <Progress value={67} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Upcoming Events
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 p-2 bg-muted/50 rounded">
                    <div className="w-2 h-2 bg-destructive rounded-full"></div>
                    <div>
                      <p className="text-sm font-medium">Mid-term Exam - DSA</p>
                      <p className="text-xs text-muted-foreground">Tomorrow, 9:00 AM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-muted/50 rounded">
                    <div className="w-2 h-2 bg-warning rounded-full"></div>
                    <div>
                      <p className="text-sm font-medium">Assignment Due - DBMS</p>
                      <p className="text-xs text-muted-foreground">Friday, 11:59 PM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="h-20 flex-col gap-2">
            <Calendar className="h-6 w-6" />
            Manual Request
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <FileText className="h-6 w-6" />
            View Marks
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <UtensilsCrossed className="h-6 w-6" />
            Mess Menu
          </Button>
          <Button variant="accent" className="h-20 flex-col gap-2">
            <span className="text-lg font-bold">₹</span>
            Redeem Coins
          </Button>
        </div>
      </div>
    </div>
  );
}