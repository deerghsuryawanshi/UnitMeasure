import { 
  Ruler, 
  Square, 
  Box, 
  Weight, 
  Thermometer, 
  Clock, 
  Zap, 
  DollarSign 
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const categories = [
  {
    key: "length",
    name: "Length",
    description: "m, ft, in, cm",
    icon: <Ruler className="w-5 h-5" />,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    key: "area", 
    name: "Area",
    description: "m², ft², acre",
    icon: <Square className="w-5 h-5" />,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
  },
  {
    key: "volume",
    name: "Volume", 
    description: "L, gal, ml, cup",
    icon: <Box className="w-5 h-5" />,
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-600",
  },
  {
    key: "weight",
    name: "Weight",
    description: "kg, lb, oz, g", 
    icon: <Weight className="w-5 h-5" />,
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
  },
  {
    key: "temperature",
    name: "Temperature",
    description: "°C, °F, K",
    icon: <Thermometer className="w-5 h-5" />,
    iconBg: "bg-orange-100", 
    iconColor: "text-orange-600",
  },
  {
    key: "time",
    name: "Time",
    description: "s, min, hr, day",
    icon: <Clock className="w-5 h-5" />,
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
  },
  {
    key: "power",
    name: "Power",
    description: "W, kW, hp",
    icon: <Zap className="w-5 h-5" />,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    key: "currency",
    name: "Currency",
    description: "USD, EUR, GBP",
    icon: <DollarSign className="w-5 h-5" />,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
];

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {categories.map((category) => (
        <Link key={category.key} href={`/convert/${category.key}`}>
          <Button
            variant="outline" 
            className="category-btn h-auto p-4 justify-start hover:shadow-md transition-all duration-200 w-full"
            data-testid={`category-${category.key}`}
          >
            <div className="flex items-center space-x-3 w-full">
              <div className={`w-10 h-10 rounded-lg ${category.iconBg} flex items-center justify-center`}>
                <div className={category.iconColor}>{category.icon}</div>
              </div>
              <div className="text-left">
                <h4 className="font-medium text-foreground">{category.name}</h4>
                <p className="text-xs text-muted-foreground">{category.description}</p>
              </div>
            </div>
          </Button>
        </Link>
      ))}
    </div>
  );
}
