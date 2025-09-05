import { 
  Ruler, 
  Square, 
  Box, 
  Weight, 
  Thermometer, 
  Clock, 
  Zap, 
  DollarSign,
  Gauge,
  Move3D,
  Activity,
  Battery,
  HardDrive,
  Fuel,
  HandMetal
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const commonCategories = [
  {
    key: "length",
    name: "Length",
    description: "m, ft, in, cm",
    icon: <Ruler className="w-5 h-5" />,
    iconBg: "bg-blue-100 dark:bg-blue-900",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    key: "weight",
    name: "Weight",
    description: "kg, lb, oz, g", 
    icon: <Weight className="w-5 h-5" />,
    iconBg: "bg-red-100 dark:bg-red-900",
    iconColor: "text-red-600 dark:text-red-400",
  },
  {
    key: "temperature",
    name: "Temperature",
    description: "°C, °F, K",
    icon: <Thermometer className="w-5 h-5" />,
    iconBg: "bg-orange-100 dark:bg-orange-900", 
    iconColor: "text-orange-600 dark:text-orange-400",
  },
  {
    key: "volume",
    name: "Volume", 
    description: "L, gal, ml, cup",
    icon: <Box className="w-5 h-5" />,
    iconBg: "bg-yellow-100 dark:bg-yellow-900",
    iconColor: "text-yellow-600 dark:text-yellow-400",
  },
  {
    key: "area", 
    name: "Area",
    description: "m², ft², acre",
    icon: <Square className="w-5 h-5" />,
    iconBg: "bg-green-100 dark:bg-green-900",
    iconColor: "text-green-600 dark:text-green-400",
  },
  {
    key: "currency",
    name: "Currency",
    description: "USD, EUR, GBP",
    icon: <DollarSign className="w-5 h-5" />,
    iconBg: "bg-emerald-100 dark:bg-emerald-900",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
];

const additionalCategories = [
  {
    key: "speed",
    name: "Speed",
    description: "m/s, km/h, mph",
    icon: <Gauge className="w-5 h-5" />,
    iconBg: "bg-teal-100 dark:bg-teal-900",
    iconColor: "text-teal-600 dark:text-teal-400",
  },
  {
    key: "time",
    name: "Time",
    description: "s, min, hr, day",
    icon: <Clock className="w-5 h-5" />,
    iconBg: "bg-indigo-100 dark:bg-indigo-900",
    iconColor: "text-indigo-600 dark:text-indigo-400",
  },
  {
    key: "power",
    name: "Power",
    description: "W, kW, hp",
    icon: <Zap className="w-5 h-5" />,
    iconBg: "bg-purple-100 dark:bg-purple-900",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
  {
    key: "force",
    name: "Force", 
    description: "N, lbf, kgf",
    icon: <HandMetal className="w-5 h-5" />,
    iconBg: "bg-cyan-100 dark:bg-cyan-900",
    iconColor: "text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "angle",
    name: "Angle",
    description: "°, rad, grad",
    icon: <Move3D className="w-5 h-5" />,
    iconBg: "bg-pink-100 dark:bg-pink-900",
    iconColor: "text-pink-600 dark:text-pink-400",
  },
  {
    key: "pressure",
    name: "Pressure",
    description: "Pa, bar, psi",
    icon: <Activity className="w-5 h-5" />,
    iconBg: "bg-rose-100 dark:bg-rose-900",
    iconColor: "text-rose-600 dark:text-rose-400",
  },
  {
    key: "energy",
    name: "Energy",
    description: "J, kWh, cal",
    icon: <Battery className="w-5 h-5" />,
    iconBg: "bg-amber-100 dark:bg-amber-900",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  {
    key: "data_storage",
    name: "Data Storage",
    description: "B, KB, MB, GB",
    icon: <HardDrive className="w-5 h-5" />,
    iconBg: "bg-slate-100 dark:bg-slate-800",
    iconColor: "text-slate-600 dark:text-slate-400",
  },
  {
    key: "fuel_consumption",
    name: "Fuel Consumption",
    description: "L/100km, mpg",
    icon: <Fuel className="w-5 h-5" />,
    iconBg: "bg-emerald-100 dark:bg-emerald-900",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
];

export function CategoryGrid({ showAll = false }: { showAll?: boolean }) {
  const categoriesToShow = showAll 
    ? [...commonCategories, ...additionalCategories]
    : commonCategories;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {categoriesToShow.map((category) => (
        <Link key={category.key} href={`/convert/${category.key}`}>
          <Button
            variant="outline" 
            className="category-btn h-auto p-4 justify-start hover:shadow-md hover:scale-[1.02] transition-all duration-200 w-full"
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

export function CommonConverters() {
  return <CategoryGrid showAll={false} />;
}

export function AllConverters() {
  return <CategoryGrid showAll={true} />;
}
