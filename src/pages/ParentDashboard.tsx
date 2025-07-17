import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Calendar, Clock, ArrowLeft, Phone, Mail, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const mockAlerts = [
  { date: "Today", time: "09:15 AM", subject: "Data Structures", status: "absent", urgent: true },
  { date: "Yesterday", time: "02:30 PM", subject: "Database Systems", status: "late", urgent: false },
  { date: "Oct 15", time: "11:00 AM", subject: "Computer Networks", status: "absent", urgent: true },
];

const mockAttendanceData = [
  { subject: "Data Structures", attendance: 92, classes: "23/25", status: "good" },
  { subject: "Algorithms", attendance: 88, classes: "18/20", status: "good" },
  { subject: "Database Systems", attendance: 96, classes: "21/22", status: "excellent" },
  { subject: "Computer Networks", attendance: 72, classes: "15/18", status: "warning" },
];

export default function ParentDashboard() {
  const navigate = useNavigate();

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
              <h1 className="text-3xl font-bold">Parent Dashboard</h1>
              <p className="text-muted-foreground">Monitoring Alex Johnson's Progress</p>
            </div>
          </div>
          <Badge variant="outline" className="text-sm">
            <Bell className="h-4 w-4 mr-1" />
            2 New Alerts
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                Recent Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockAlerts.map((alert, index) => (
                <div 
                  key={index} 
                  className={`p-3 rounded-lg border ${
                    alert.urgent ? "border-destructive/50 bg-destructive/5" : "border-warning/50 bg-warning/5"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {alert.urgent && <AlertTriangle className="h-4 w-4 text-destructive" />}
                      <span className="font-medium">{alert.subject}</span>
                    </div>
                    <Badge 
                      variant={alert.status === "absent" ? "destructive" : "secondary"}
                      className={alert.status === "late" ? "bg-warning" : ""}
                    >
                      {alert.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {alert.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {alert.time}
                    </span>
                  </div>
                </div>
              ))}
              
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Mail className="h-4 w-4 mr-2" />
                  Email Settings
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Phone className="h-4 w-4 mr-2" />
                  SMS Settings
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Attendance Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Attendance Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockAttendanceData.map((subject, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{subject.subject}</span>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={
                          subject.status === "excellent" ? "default" : 
                          subject.status === "good" ? "secondary" : "destructive"
                        }
                        className={
                          subject.status === "excellent" ? "bg-success" :
                          subject.status === "good" ? "bg-primary" : ""
                        }
                      >
                        {subject.attendance}%
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {subject.classes}
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        subject.status === "excellent" ? "bg-success" :
                        subject.status === "good" ? "bg-primary" : "bg-destructive"
                      }`}
                      style={{ width: `${subject.attendance}%` }}
                    />
                  </div>
                  {subject.status === "warning" && (
                    <p className="text-xs text-destructive">
                      ⚠️ Below minimum requirement (75%)
                    </p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Communication Options */}
        <Card>
          <CardHeader>
            <CardTitle>Communication & Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-16 flex-col gap-2">
                <Mail className="h-5 w-5" />
                Contact Teachers
              </Button>
              <Button variant="outline" className="h-16 flex-col gap-2">
                <Calendar className="h-5 w-5" />
                Monthly Report
              </Button>
              <Button variant="college" className="h-16 flex-col gap-2">
                <Bell className="h-5 w-5" />
                Alert Preferences
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}