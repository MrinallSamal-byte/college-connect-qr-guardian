import { RoleCard } from "@/components/RoleCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Users, UserCheck, Store, Shield, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  const roles = [
    {
      title: "👩‍🏫 Teachers",
      description: "Manage attendance with auto-changing QR codes and live face verification",
      icon: Users,
      features: [
        "Generate secure QR codes (15-30s validity)",
        "Live face recognition verification",
        "Real-time attendance monitoring",
        "Upload marks per subject/test",
        "Google SSO (@college.edu)"
      ],
      gradient: "primary" as const,
      onClick: () => navigate("/teacher")
    },
    {
      title: "🎓 Students", 
      description: "Scan QR codes, track attendance, and earn CollegeCoins for rewards",
      icon: GraduationCap,
      features: [
        "QR scan + live selfie verification",
        "View attendance & marks",
        "Earn & spend CollegeCoins",
        "Manual attendance requests",
        "Hostel mess menu & leaderboards"
      ],
      gradient: "success" as const,
      onClick: () => navigate("/student")
    },
    {
      title: "👨‍👩‍👧‍👦 Parents",
      description: "Get instant alerts and stay updated on your child's attendance",
      icon: UserCheck,
      features: [
        "Instant SMS/Email alerts for absences",
        "Real-time attendance updates",
        "Academic progress tracking",
        "Direct communication with teachers"
      ],
      gradient: "accent" as const,
      onClick: () => navigate("/parent")
    },
    {
      title: "🛍️ Shops & Events",
      description: "Accept CollegeCoins and create engaging campus experiences",
      icon: Store,
      features: [
        "Accept CollegeCoin payments via QR",
        "Create event check-in QR codes",
        "Offer exclusive student discounts",
        "Track campus engagement metrics"
      ],
      gradient: "primary" as const,
      onClick: () => navigate("/shop")
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-background">
      {/* Hero Section */}
      <div className="container mx-auto px-6 pt-16 pb-12">
        <div className="text-center space-y-6 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              CollegeConnect
            </h1>
          </div>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The complete digital campus solution with secure QR attendance, face recognition, 
            CollegeCoin rewards, and seamless communication for the entire college community.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Badge variant="outline" className="text-sm py-2 px-4">
              <Shield className="h-4 w-4 mr-2" />
              15-30s QR Security
            </Badge>
            <Badge variant="outline" className="text-sm py-2 px-4">
              <Sparkles className="h-4 w-4 mr-2" />
              AI Face Recognition
            </Badge>
            <Badge variant="outline" className="text-sm py-2 px-4">
              <GraduationCap className="h-4 w-4 mr-2" />
              80+ Students/Session
            </Badge>
          </div>
        </div>

        {/* Role Selection */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">Choose Your Role</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((role, index) => (
              <RoleCard
                key={index}
                title={role.title}
                description={role.description}
                icon={role.icon}
                features={role.features}
                onSelect={role.onClick}
                gradient={role.gradient}
              />
            ))}
          </div>
        </div>

        {/* Features Preview */}
        <div className="mt-20 text-center">
          <h3 className="text-xl font-semibold mb-4">🔐 Security & Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="p-4 bg-card rounded-lg shadow-soft">
              <h4 className="font-medium mb-2">Ultra-Secure QR Codes</h4>
              <p className="text-sm text-muted-foreground">
                Auto-refreshing QR codes with 15-30 second validity ensure zero attendance fraud
              </p>
            </div>
            <div className="p-4 bg-card rounded-lg shadow-soft">
              <h4 className="font-medium mb-2">Live Face Recognition</h4>
              <p className="text-sm text-muted-foreground">
                AI-powered verification with 80 student limit per session for optimal performance
              </p>
            </div>
            <div className="p-4 bg-card rounded-lg shadow-soft">
              <h4 className="font-medium mb-2">CollegeCoin Rewards</h4>
              <p className="text-sm text-muted-foreground">
                Earn coins for attendance, redeem for ₹10 cashback per 10,000 coins on campus
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
