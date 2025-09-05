import { 
  Calculator,
  TrendingUp,
  Zap,
  Shield
} from "lucide-react";
import { ExpressConverter } from "@/components/express-converter";
import { CommonConversions } from "@/components/common-conversions";
import { CommonConverters, AllConverters } from "@/components/category-grid";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
        <div className="relative max-w-7xl mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-bg mb-8">
            <Calculator className="text-white w-8 h-8" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text">
            Unit Converter
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            Professional unit conversion tool with <span className="text-primary font-semibold">15+ categories</span> and live exchange rates. 
            Fast, accurate, and completely free.
          </p>
          
          {/* Features badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
              <Zap className="w-4 h-4" />
              <span className="font-medium">Instant Results</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-600">
              <TrendingUp className="w-4 h-4" />
              <span className="font-medium">Live Currency Rates</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 text-orange-600">
              <Shield className="w-4 h-4" />
              <span className="font-medium">No Registration</span>
            </div>
          </div>
        </div>
      </div>

      {/* Express Converter */}
      <div className="max-w-7xl mx-auto px-4 -mt-8 mb-16">
        <ExpressConverter />
      </div>

      {/* Common Conversions */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <CommonConversions />
      </div>

      {/* Common Converters */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Most Popular Converters</h2>
          <p className="text-muted-foreground text-lg">Quick access to frequently used conversion tools</p>
        </div>
        <CommonConverters />
      </div>

      {/* All Converters */}
      <div className="bg-muted/30 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">All Unit Converters</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive collection of unit converters covering length, weight, temperature, 
              speed, energy, data storage, and many more categories.
            </p>
          </div>
          <AllConverters />
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
          <CardContent className="p-8">
            <div className="text-center max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">About Unit Conversion</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                A unit is a measurement of a quantity that is defined or adopted by tradition or law. 
                Our converter supports the International System of Units (SI) and various traditional 
                measurement systems used worldwide. Convert between metric and imperial units with precision 
                and confidence.
              </p>
              <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>15+ Categories</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>100+ Unit Types</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-500" />
                  <span>Real-time Currency</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-purple-500" />
                  <span>Mobile Friendly</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
