import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QrCode, RefreshCw, Clock, Users } from "lucide-react";

interface QRGeneratorProps {
  className?: string;
}

export function QRGenerator({ className = "" }: QRGeneratorProps) {
  const [qrCode, setQrCode] = useState<string>("");
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [sessionStudents, setSessionStudents] = useState<number>(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            generateNewQR();
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const generateNewQR = () => {
    const timestamp = Date.now();
    const sessionId = Math.random().toString(36).substring(2, 15);
    setQrCode(`ATTEND_${timestamp}_${sessionId}`);
  };

  const startAttendanceSession = () => {
    setIsActive(true);
    setTimeLeft(30);
    setSessionStudents(0);
    generateNewQR();
  };

  const stopAttendanceSession = () => {
    setIsActive(false);
    setQrCode("");
    setTimeLeft(30);
  };

  return (
    <Card className={`${className} overflow-hidden`}>
      <CardHeader className="bg-gradient-primary text-white">
        <CardTitle className="flex items-center gap-2">
          <QrCode className="h-5 w-5" />
          QR Attendance Generator
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">
              {isActive ? `${timeLeft}s remaining` : "Session inactive"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">{sessionStudents}/80</span>
          </div>
        </div>

        {isActive && qrCode && (
          <div className="flex flex-col items-center space-y-4">
            <div className="w-48 h-48 bg-gradient-background rounded-lg flex items-center justify-center border-2 border-dashed border-primary/30">
              <div className="text-center">
                <QrCode className="h-20 w-20 mx-auto text-primary mb-2" />
                <p className="text-xs text-muted-foreground font-mono break-all px-2">
                  {qrCode}
                </p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Badge variant="outline" className="animate-bounce-light">
                <Clock className="h-3 w-3 mr-1" />
                {timeLeft}s
              </Badge>
              <Badge variant="secondary">
                Valid for this class only
              </Badge>
            </div>
          </div>
        )}

        <div className="flex gap-2">
          {!isActive ? (
            <Button 
              onClick={startAttendanceSession} 
              variant="college" 
              className="flex-1"
            >
              <QrCode className="h-4 w-4 mr-2" />
              Start Attendance
            </Button>
          ) : (
            <>
              <Button 
                onClick={generateNewQR} 
                variant="outline" 
                className="flex-1"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh QR
              </Button>
              <Button 
                onClick={stopAttendanceSession} 
                variant="destructive" 
                className="flex-1"
              >
                End Session
              </Button>
            </>
          )}
        </div>

        {isActive && (
          <div className="text-center text-sm text-muted-foreground">
            QR code auto-refreshes every 30 seconds for security
          </div>
        )}
      </CardContent>
    </Card>
  );
}