import { 
  Ruler, 
  Thermometer, 
  Weight, 
  MapPin 
} from "lucide-react";
import { ConversionCard } from "@/components/conversion-card";
import { CategoryGrid } from "@/components/category-grid";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Fast & Accurate Unit Conversions
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Convert between different units instantly. No sign-up required, completely free to use.
        </p>
      </div>

      {/* Quick Conversions Grid */}
      <div className="mb-16">
        <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">
          Popular Conversions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ConversionCard
            category="length"
            title="Length"
            description="Centimeters ↔ Inches"
            icon={<Ruler className="text-blue-600 w-6 h-6" />}
            iconBg="bg-blue-100"
            fromUnit="centimeter"
            toUnit="inch"
          />
          
          <ConversionCard
            category="temperature"
            title="Temperature"
            description="Celsius ↔ Fahrenheit"
            icon={<Thermometer className="text-red-600 w-6 h-6" />}
            iconBg="bg-red-100"
            fromUnit="celsius"
            toUnit="fahrenheit"
          />
          
          <ConversionCard
            category="weight"
            title="Weight"
            description="Kilograms ↔ Pounds"
            icon={<Weight className="text-green-600 w-6 h-6" />}
            iconBg="bg-green-100"
            fromUnit="kilogram"
            toUnit="pound"
          />
          
          <ConversionCard
            category="length"
            title="Distance"
            description="Kilometers ↔ Miles"
            icon={<MapPin className="text-purple-600 w-6 h-6" />}
            iconBg="bg-purple-100"
            fromUnit="kilometer"
            toUnit="mile"
          />
        </div>
      </div>

      {/* All Categories Section */}
      <div className="text-center">
        <h3 className="text-2xl font-semibold text-foreground mb-8">All Categories</h3>
        <CategoryGrid />
      </div>
    </div>
  );
}
