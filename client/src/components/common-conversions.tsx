import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";

const commonConversions = [
  // Length conversions
  { from: "cm", to: "inches", category: "length", fromUnit: "centimeter", toUnit: "inch" },
  { from: "inches", to: "cm", category: "length", fromUnit: "inch", toUnit: "centimeter" },
  { from: "mm", to: "inches", category: "length", fromUnit: "millimeter", toUnit: "inch" },
  { from: "meters", to: "feet", category: "length", fromUnit: "meter", toUnit: "foot" },
  { from: "km", to: "miles", category: "length", fromUnit: "kilometer", toUnit: "mile" },
  { from: "feet", to: "meters", category: "length", fromUnit: "foot", toUnit: "meter" },
  
  // Weight conversions
  { from: "kg", to: "lbs", category: "weight", fromUnit: "kilogram", toUnit: "pound" },
  { from: "lbs", to: "kg", category: "weight", fromUnit: "pound", toUnit: "kilogram" },
  { from: "grams", to: "ounces", category: "weight", fromUnit: "gram", toUnit: "ounce" },
  { from: "ounces", to: "grams", category: "weight", fromUnit: "ounce", toUnit: "gram" },
  
  // Temperature conversions  
  { from: "Celsius", to: "Fahrenheit", category: "temperature", fromUnit: "celsius", toUnit: "fahrenheit" },
  { from: "Fahrenheit", to: "Celsius", category: "temperature", fromUnit: "fahrenheit", toUnit: "celsius" },
  
  // Volume conversions
  { from: "liters", to: "gallons", category: "volume", fromUnit: "liter", toUnit: "gallon_us" },
  { from: "gallons", to: "liters", category: "volume", fromUnit: "gallon_us", toUnit: "liter" },
  { from: "mL", to: "cups", category: "volume", fromUnit: "milliliter", toUnit: "cup" },
  { from: "cups", to: "mL", category: "volume", fromUnit: "cup", toUnit: "milliliter" },
  
  // Speed conversions
  { from: "mph", to: "kph", category: "speed", fromUnit: "mile_per_hour", toUnit: "kilometer_per_hour" },
  { from: "kph", to: "mph", category: "speed", fromUnit: "kilometer_per_hour", toUnit: "mile_per_hour" },
];

export function CommonConversions() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-foreground mb-2">Common Conversions</h3>
        <p className="text-muted-foreground">Quick access to the most popular unit conversions</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {commonConversions.map((conversion, index) => (
          <Link 
            key={index} 
            href={`/convert/${conversion.category}?from=${conversion.fromUnit}&to=${conversion.toUnit}`}
          >
            <Card className="cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all duration-200 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 border-l-4 border-l-primary">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{conversion.from}</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium text-foreground">{conversion.to}</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}