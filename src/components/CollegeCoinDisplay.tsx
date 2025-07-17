import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Coins, TrendingUp, Gift } from "lucide-react";

interface CollegeCoinDisplayProps {
  balance: number;
  todayEarned: number;
  className?: string;
}

export function CollegeCoinDisplay({ balance, todayEarned, className = "" }: CollegeCoinDisplayProps) {
  const cashbackEquivalent = Math.floor(balance / 1000) * 10;

  return (
    <Card className={`${className} bg-gradient-accent text-accent-foreground overflow-hidden relative`}>
      <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10" />
      <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-8 -translate-x-8" />
      
      <CardContent className="p-6 relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Coins className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium opacity-90">CollegeCoins</p>
              <p className="text-2xl font-bold">{balance.toLocaleString()}</p>
            </div>
          </div>
          
          <Badge variant="secondary" className="bg-white/20 text-accent-foreground border-white/30">
            ₹{cashbackEquivalent}
          </Badge>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1">
            <TrendingUp className="h-4 w-4" />
            <span>Today: +{todayEarned}</span>
          </div>
          <div className="flex items-center gap-1">
            <Gift className="h-4 w-4" />
            <span>Redeem at shops</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}