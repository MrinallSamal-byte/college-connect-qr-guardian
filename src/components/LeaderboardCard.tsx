import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, TrendingUp } from "lucide-react";

const mockLeaderboardData = [
  { rank: 1, name: "Alex Johnson", attendance: 98, coins: 15420 },
  { rank: 2, name: "Sarah Chen", attendance: 96, coins: 14890 },
  { rank: 3, name: "Mike Rodriguez", attendance: 95, coins: 14200 },
  { rank: 4, name: "Emily Davis", attendance: 94, coins: 13850 },
  { rank: 5, name: "You", attendance: 92, coins: 12650 },
];

interface LeaderboardCardProps {
  className?: string;
}

export function LeaderboardCard({ className = "" }: LeaderboardCardProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <TrendingUp className="h-5 w-5 text-primary" />
          Attendance Leaderboard
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {mockLeaderboardData.map((student) => (
          <div 
            key={student.rank} 
            className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
              student.name === "You" 
                ? "bg-gradient-primary text-primary-foreground shadow-soft" 
                : "bg-muted/50 hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-3">
              {getRankIcon(student.rank)}
              <div>
                <p className={`font-medium ${student.name === "You" ? "text-primary-foreground" : ""}`}>
                  {student.name}
                </p>
                <p className={`text-sm ${student.name === "You" ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {student.attendance}% attendance
                </p>
              </div>
            </div>
            
            <Badge 
              variant={student.name === "You" ? "secondary" : "outline"}
              className={student.name === "You" ? "bg-white/20 text-primary-foreground border-white/30" : ""}
            >
              {student.coins.toLocaleString()} coins
            </Badge>
          </div>
        ))}
        
        <div className="text-center pt-2">
          <p className="text-xs text-muted-foreground">
            Keep attending to climb the ranks and earn more CollegeCoins!
          </p>
        </div>
      </CardContent>
    </Card>
  );
}