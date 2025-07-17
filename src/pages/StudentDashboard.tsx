import { AttendanceScanner } from "@/components/AttendanceScanner";
import { CollegeCoinDisplay } from "@/components/CollegeCoinDisplay";
import { LeaderboardCard } from "@/components/LeaderboardCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Calendar, FileText, UtensilsCrossed, ArrowLeft, AlertCircle } from "lucide-react";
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
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate("/")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Student Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, Alex!</p>
            </div>
          </div>
          <Badge variant="outline" className="text-sm">
            <Calendar className="h-4 w-4 mr-1" />
            {todayAttendance}/{totalToday} Today
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <AttendanceScanner />
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Subject Attendance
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
          </div>

          <div className="space-y-6">
            <CollegeCoinDisplay balance={12650} todayEarned={150} />
            <LeaderboardCard />
          </div>
        </div>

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