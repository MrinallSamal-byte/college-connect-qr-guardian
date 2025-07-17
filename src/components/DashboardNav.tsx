import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Bell,
  Home,
  BookOpen,
  FileText,
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  Download,
  Users,
  GraduationCap,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface DashboardNavProps {
  userType: "student" | "teacher";
  userName: string;
  notifications?: number;
}

export function DashboardNav({ userType, userName, notifications = 0 }: DashboardNavProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "subjects", label: "Subjects", icon: BookOpen },
    { id: "resources", label: "Resources", icon: FileText },
    { id: "calendar", label: "Calendar", icon: Calendar },
    ...(userType === "teacher" ? [
      { id: "analytics", label: "Analytics", icon: BarChart3 },
      { id: "students", label: "Students", icon: Users },
    ] : []),
  ];

  return (
    <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-6">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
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
              <div className="flex items-center gap-2">
                <GraduationCap className="h-6 w-6 text-primary" />
                <span className="font-semibold capitalize">{userType} Portal</span>
              </div>
            </div>

            <NavigationMenu>
              <NavigationMenuList>
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.id}>
                    <Button
                      variant={activeTab === item.id ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setActiveTab(item.id)}
                      className="flex items-center gap-2"
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  </NavigationMenuItem>
                ))}

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="h-9">
                    <Download className="h-4 w-4 mr-2" />
                    Downloads
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-64 p-4 space-y-2">
                      <div className="font-medium text-sm mb-3">Available Resources</div>
                      <Button variant="ghost" size="sm" className="w-full justify-start">
                        <FileText className="h-4 w-4 mr-2" />
                        Course Books (PDF)
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full justify-start">
                        <FileText className="h-4 w-4 mr-2" />
                        Previous Year Papers
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full justify-start">
                        <FileText className="h-4 w-4 mr-2" />
                        Study Materials
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full justify-start">
                        <FileText className="h-4 w-4 mr-2" />
                        Assignment Templates
                      </Button>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-4 w-4" />
              {notifications > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">
                  {notifications}
                </Badge>
              )}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{userName.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <p className="text-sm font-medium">{userName}</p>
                    <p className="text-xs text-muted-foreground capitalize">{userType}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  );
}