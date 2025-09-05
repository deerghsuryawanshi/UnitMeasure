import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";

interface ConversionCardProps {
  category: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconBg: string;
  fromUnit?: string;
  toUnit?: string;
}

export function ConversionCard({ 
  category, 
  title, 
  description, 
  icon, 
  iconBg,
  fromUnit,
  toUnit 
}: ConversionCardProps) {
  const href = fromUnit && toUnit 
    ? `/convert/${category}?from=${fromUnit}&to=${toUnit}`
    : `/convert/${category}`;

  return (
    <Link href={href}>
      <Card className="conversion-card cursor-pointer hover:shadow-lg transition-all duration-200 h-full" data-testid={`card-${category}`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg ${iconBg} flex items-center justify-center`}>
              {icon}
            </div>
            <ArrowRight className="text-muted-foreground w-4 h-4" />
          </div>
          <h4 className="font-semibold text-foreground mb-1">{title}</h4>
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
