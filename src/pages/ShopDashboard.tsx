import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QrCode, Coins, TrendingUp, Users, ArrowLeft, Store, Gift, Smartphone } from "lucide-react";
import { useNavigate } from "react-router-dom";

const mockTransactions = [
  { student: "Alex Johnson", amount: 500, item: "Coffee & Snacks", time: "2:30 PM", coins: 50 },
  { student: "Sarah Chen", amount: 200, item: "Stationery", time: "1:45 PM", coins: 20 },
  { student: "Mike Rodriguez", amount: 1000, item: "Event Entry", time: "12:15 PM", coins: 100 },
  { student: "Emily Davis", amount: 300, item: "Lunch Combo", time: "11:30 AM", coins: 30 },
];

const mockEvents = [
  { name: "Tech Fest 2024", participants: 245, status: "active", qrScans: 180 },
  { name: "Cultural Night", participants: 89, status: "upcoming", qrScans: 0 },
  { name: "Sports Day", participants: 156, status: "completed", qrScans: 156 },
];

export default function ShopDashboard() {
  const navigate = useNavigate();

  const todayEarnings = mockTransactions.reduce((sum, t) => sum + t.amount, 0);
  const todayCoins = mockTransactions.reduce((sum, t) => sum + t.coins, 0);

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
              <h1 className="text-3xl font-bold">Shop Dashboard</h1>
              <p className="text-muted-foreground">Campus Store & Event Management</p>
            </div>
          </div>
          <Badge variant="outline" className="text-sm">
            <Store className="h-4 w-4 mr-1" />
            Shop Active
          </Badge>
        </div>

        {/* Daily Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-accent text-accent-foreground">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Coins className="h-5 w-5" />
                Today's Earnings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold">₹{todayEarnings}</p>
                <p className="text-sm opacity-90">{todayCoins} CollegeCoins accepted</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg text-primary">
                <Users className="h-5 w-5" />
                Customers Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold">{mockTransactions.length}</p>
                <p className="text-sm text-muted-foreground">Unique transactions</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg text-success">
                <TrendingUp className="h-5 w-5" />
                Conversion Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold">85%</p>
                <p className="text-sm text-muted-foreground">CollegeCoin payments</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* QR Payment Generator */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="h-5 w-5 text-primary" />
                Generate Payment QR
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-32 h-32 bg-gradient-background rounded-lg flex items-center justify-center border-2 border-dashed border-primary/30">
                  <QrCode className="h-16 w-16 text-primary" />
                </div>
                
                <div className="w-full space-y-2">
                  <input 
                    type="number" 
                    placeholder="Amount (₹)" 
                    className="w-full p-2 border rounded-md"
                  />
                  <input 
                    type="text" 
                    placeholder="Item description" 
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <Button variant="college" className="w-full">
                  <QrCode className="h-4 w-4 mr-2" />
                  Generate Payment QR
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-success" />
                Recent Transactions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockTransactions.map((transaction, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{transaction.student}</p>
                    <p className="text-sm text-muted-foreground">{transaction.item}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹{transaction.amount}</p>
                    <p className="text-sm text-muted-foreground">{transaction.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Event Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gift className="h-5 w-5 text-primary" />
              Event QR Codes & Giveaways
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockEvents.map((event, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{event.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {event.participants} registered • {event.qrScans} QR scans
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant={
                        event.status === "active" ? "default" : 
                        event.status === "upcoming" ? "secondary" : "outline"
                      }
                      className={
                        event.status === "active" ? "bg-success" :
                        event.status === "upcoming" ? "bg-warning" : ""
                      }
                    >
                      {event.status}
                    </Badge>
                    <Button variant="outline" size="sm">
                      <QrCode className="h-4 w-4 mr-1" />
                      QR
                    </Button>
                  </div>
                </div>
              ))}
              
              <Button variant="college" className="w-full">
                <Gift className="h-4 w-4 mr-2" />
                Create New Event QR
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}