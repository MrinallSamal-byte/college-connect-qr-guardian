import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface RoleCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  onSelect: () => void;
  gradient?: "primary" | "success" | "accent";
}

export function RoleCard({ title, description, icon: Icon, features, onSelect, gradient = "primary" }: RoleCardProps) {
  const gradientClass = {
    primary: "bg-gradient-primary",
    success: "bg-gradient-success", 
    accent: "bg-gradient-accent"
  }[gradient];

  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-glow hover:-translate-y-2 animate-slide-up">
      <div className={`absolute inset-0 ${gradientClass} opacity-5 group-hover:opacity-10 transition-opacity`} />
      
      <CardHeader className="text-center pb-4">
        <div className={`w-16 h-16 mx-auto rounded-full ${gradientClass} flex items-center justify-center mb-4 shadow-soft`}>
          <Icon className="h-8 w-8 text-white" />
        </div>
        <CardTitle className="text-xl font-bold">{title}</CardTitle>
        <CardDescription className="text-sm">{description}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <ul className="space-y-2 text-sm text-muted-foreground">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        
        <Button 
          onClick={onSelect} 
          variant="gradient" 
          className="w-full group-hover:scale-105 transition-transform"
        >
          Get Started
        </Button>
      </CardContent>
    </Card>
  );
}