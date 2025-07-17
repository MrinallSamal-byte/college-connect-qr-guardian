import { QRGenerator } from "@/components/QRGenerator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Clock, FileText, BarChart3, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const mockAttendanceData = [
  { name: "Alice Johnson", status: "present", time: "09:02 AM", verified: true },
  { name: "Bob Smith", status: "present", time: "09:05 AM", verified: true },
  { name: "Carol White", status: "absent", time: "-", verified: false },
  { name: "David Brown", status: "present", time: "09:01 AM", verified: true },
  { name: "Emma Wilson", status: "late", time: "09:15 AM", verified: true },
];

export default function TeacherDashboard() {
  const navigate = useNavigate();

  const presentCount = mockAttendanceData.filter(s => s.status === "present").length;
  const totalStudents = mockAttendanceData.length;
  const attendanceRate = Math.round((presentCount / totalStudents) * 100);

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
              <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
              <p className="text-muted-foreground">CS101 - Data Structures</p>
            </div>
          </div>
          <Badge variant="outline" className="text-sm">
            <Clock className="h-4 w-4 mr-1" />
            Session Active
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <QRGenerator />
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Live Attendance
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
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-success h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${attendanceRate}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2 max-h-40 overflow-y-auto">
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Button variant="outline" className="h-20 flex-col gap-2">
            <FileText className="h-6 w-6" />
            Upload Marks
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <BarChart3 className="h-6 w-6" />
            Analytics
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <Users className="h-6 w-6" />
            Manage Students
          </Button>
        </div>
      </div>
    </div>
  );
}