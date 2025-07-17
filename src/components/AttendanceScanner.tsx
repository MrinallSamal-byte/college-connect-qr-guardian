import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QrCode, Camera, CheckCircle, AlertCircle, Clock } from "lucide-react";

interface AttendanceScannerProps {
  className?: string;
}

export function AttendanceScanner({ className = "" }: AttendanceScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<"success" | "failed" | null>(null);
  const [faceVerified, setFaceVerified] = useState(false);

  const startScan = () => {
    setIsScanning(true);
    setScanResult(null);
    setFaceVerified(false);
    
    // Simulate QR scan process
    setTimeout(() => {
      setIsScanning(false);
      // Simulate face verification
      setTimeout(() => {
        setFaceVerified(true);
        setScanResult("success");
      }, 2000);
    }, 3000);
  };

  const resetScan = () => {
    setScanResult(null);
    setFaceVerified(false);
    setIsScanning(false);
  };

  return (
    <Card className={`${className} overflow-hidden`}>
      <CardHeader className="bg-gradient-success text-white">
        <CardTitle className="flex items-center gap-2">
          <QrCode className="h-5 w-5" />
          Mark Attendance
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-6 space-y-4">
        <div className="flex flex-col items-center space-y-4">
          {!isScanning && !scanResult && (
            <div className="w-48 h-48 bg-gradient-background rounded-lg flex items-center justify-center border-2 border-dashed border-success/30">
              <div className="text-center">
                <QrCode className="h-20 w-20 mx-auto text-success mb-2" />
                <p className="text-sm text-muted-foreground">
                  Tap to scan QR code
                </p>
              </div>
            </div>
          )}

          {isScanning && (
            <div className="w-48 h-48 bg-gradient-background rounded-lg flex items-center justify-center border-2 border-primary animate-pulse">
              <div className="text-center">
                <Camera className="h-20 w-20 mx-auto text-primary mb-2 animate-bounce-light" />
                <p className="text-sm text-muted-foreground">
                  {!faceVerified ? "Scanning QR code..." : "Verifying face..."}
                </p>
              </div>
            </div>
          )}

          {scanResult === "success" && (
            <div className="w-48 h-48 bg-gradient-success rounded-lg flex items-center justify-center text-white">
              <div className="text-center">
                <CheckCircle className="h-20 w-20 mx-auto mb-2" />
                <p className="text-sm font-medium">Attendance Marked!</p>
              </div>
            </div>
          )}

          {scanResult === "failed" && (
            <div className="w-48 h-48 bg-destructive rounded-lg flex items-center justify-center text-destructive-foreground">
              <div className="text-center">
                <AlertCircle className="h-20 w-20 mx-auto mb-2" />
                <p className="text-sm font-medium">Verification Failed</p>
              </div>
            </div>
          )}

          <div className="flex gap-2 flex-wrap justify-center">
            <Badge variant="outline">
              <Clock className="h-3 w-3 mr-1" />
              Live Session
            </Badge>
            <Badge variant="secondary">
              Face Recognition Required
            </Badge>
          </div>
        </div>

        <div className="space-y-2">
          {!scanResult && (
            <Button 
              onClick={startScan} 
              disabled={isScanning}
              variant="college" 
              className="w-full"
            >
              {isScanning ? (
                <>
                  <Camera className="h-4 w-4 mr-2 animate-pulse" />
                  {!faceVerified ? "Scanning..." : "Verifying..."}
                </>
              ) : (
                <>
                  <QrCode className="h-4 w-4 mr-2" />
                  Scan QR Code
                </>
              )}
            </Button>
          )}

          {scanResult && (
            <Button 
              onClick={resetScan} 
              variant="outline" 
              className="w-full"
            >
              Scan Another QR
            </Button>
          )}
        </div>

        <div className="text-center text-xs text-muted-foreground">
          Make sure you're in the correct classroom and your face is clearly visible
        </div>
      </CardContent>
    </Card>
  );
}