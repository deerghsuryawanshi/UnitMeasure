import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { unitCategories, formatNumber } from "@/lib/units";
import { currencies } from "@/lib/currency";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface ConverterPageProps {
  category: string;
}

export default function ConverterPage({ category }: ConverterPageProps) {
  const [location] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [fromUnit, setFromUnit] = useState("");
  const [toUnit, setToUnit] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState<string>("Enter a value to convert");

  // Parse URL parameters
  useEffect(() => {
    const urlParams = new URLSearchParams(location.split('?')[1] || '');
    const fromParam = urlParams.get('from');
    const toParam = urlParams.get('to');
    
    if (fromParam) setFromUnit(fromParam);
    if (toParam) setToUnit(toParam);
  }, [location]);

  // Get category data
  const categoryData = category === "currency" 
    ? { 
        title: "Currency Converter", 
        icon: "dollar-sign", 
        iconColor: "emerald", 
        description: "Convert between different currencies with live exchange rates",
        units: currencies 
      }
    : unitCategories[category];

  // Fetch currency rates for currency conversion
  const { data: currencyRates, isLoading: ratesLoading } = useQuery({
    queryKey: ["/api/currency/rates/USD"],
    enabled: category === "currency",
    refetchInterval: 300000, // Refresh every 5 minutes
  });

  // Unit conversion mutation
  const unitConversion = useMutation({
    mutationFn: async (data: { value: number; fromUnit: string; toUnit: string; category: string }) => {
      if (category === "currency") {
        const response = await apiRequest("POST", "/api/currency/convert", {
          amount: data.value,
          fromCurrency: data.fromUnit,
          toCurrency: data.toUnit,
        });
        return response.json();
      } else {
        const response = await apiRequest("POST", "/api/convert", data);
        return response.json();
      }
    },
    onSuccess: (data) => {
      if (category === "currency") {
        const formattedResult = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: toUnit,
          minimumFractionDigits: 2,
          maximumFractionDigits: 6
        }).format(data.result);
        setResult(formattedResult);
      } else {
        const unitSymbol = categoryData?.units[toUnit]?.symbol || toUnit;
        setResult(`${formatNumber(data.result)} ${unitSymbol}`);
      }
    },
    onError: (error) => {
      toast({
        title: "Conversion Error",
        description: error.message,
        variant: "destructive",
      });
      setResult("Conversion failed");
    },
  });

  // Set default units when category loads
  useEffect(() => {
    if (!categoryData) return;
    
    const unitKeys = Object.keys(categoryData.units);
    if (unitKeys.length > 0 && !fromUnit) {
      setFromUnit(unitKeys[0]);
    }
    if (unitKeys.length > 1 && !toUnit) {
      setToUnit(unitKeys[1]);
    }
  }, [categoryData, fromUnit, toUnit]);

  // Perform conversion when inputs change
  useEffect(() => {
    if (!inputValue || !fromUnit || !toUnit || !categoryData) {
      setResult("Enter a value to convert");
      return;
    }

    const value = parseFloat(inputValue);
    if (isNaN(value)) {
      setResult("Invalid value");
      return;
    }

    if (fromUnit === toUnit) {
      setResult(category === "currency" 
        ? new Intl.NumberFormat('en-US', { style: 'currency', currency: toUnit }).format(value)
        : `${formatNumber(value)} ${categoryData.units[toUnit]?.symbol || toUnit}`
      );
      return;
    }

    unitConversion.mutate({ value, fromUnit, toUnit, category });
  }, [inputValue, fromUnit, toUnit, categoryData, category]);

  const swapUnits = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  if (!categoryData) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">Category not found</h2>
          <Link href="/">
            <Button className="mt-4">Go Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const getIconComponent = () => {
    const iconClasses = `w-8 h-8 text-${categoryData.iconColor}-600`;
    switch (categoryData.icon) {
      case "ruler": return <div className={iconClasses}>📏</div>;
      case "square": return <div className={iconClasses}>⬜</div>;
      case "cube": return <div className={iconClasses}>🧊</div>;
      case "weight-hanging": return <div className={iconClasses}>⚖️</div>;
      case "thermometer-half": return <div className={iconClasses}>🌡️</div>;
      case "clock": return <div className={iconClasses}>🕐</div>;
      case "bolt": return <div className={iconClasses}>⚡</div>;
      case "dollar-sign": return <div className={iconClasses}>💰</div>;
      default: return <div className={iconClasses}>🔧</div>;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Back Button and Category Header */}
      <div className="flex items-center mb-8">
        <Link href="/">
          <Button variant="ghost" className="flex items-center space-x-2" data-testid="button-back">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Button>
        </Link>
      </div>

      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className={`w-16 h-16 rounded-lg bg-${categoryData.iconColor}-100 flex items-center justify-center`}>
            {getIconComponent()}
          </div>
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-2">{categoryData.title}</h2>
        <p className="text-muted-foreground">{categoryData.description}</p>
        {category === "currency" && ratesLoading && (
          <p className="text-sm text-muted-foreground mt-2">Loading live exchange rates...</p>
        )}
      </div>

      {/* Conversion Interface */}
      <Card className="shadow-sm">
        <CardContent className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* From Section */}
            <div className="space-y-4">
              <Label className="text-sm font-medium text-foreground">From</Label>
              <div className="space-y-3">
                <Select value={fromUnit} onValueChange={setFromUnit}>
                  <SelectTrigger data-testid="select-from-unit">
                    <SelectValue placeholder="Select unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(categoryData.units).map(([key, unit]) => (
                      <SelectItem key={key} value={key}>
                        {unit.name} ({unit.symbol || unit.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  placeholder="Enter value"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="text-lg"
                  data-testid="input-value"
                />
              </div>
            </div>

            {/* Swap Button */}
            <div className="lg:hidden flex justify-center">
              <Button
                variant="outline"
                size="icon"
                onClick={swapUnits}
                className="rounded-full"
                data-testid="button-swap"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>

            {/* To Section */}
            <div className="space-y-4">
              <Label className="text-sm font-medium text-foreground">To</Label>
              <div className="space-y-3">
                <Select value={toUnit} onValueChange={setToUnit}>
                  <SelectTrigger data-testid="select-to-unit">
                    <SelectValue placeholder="Select unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(categoryData.units).map(([key, unit]) => (
                      <SelectItem key={key} value={key}>
                        {unit.name} ({unit.symbol || unit.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="w-full px-4 py-3 rounded-lg border border-input bg-muted text-muted-foreground text-lg min-h-[52px] flex items-center">
                  <span data-testid="text-result" className={unitConversion.isPending ? "loading" : ""}>
                    {unitConversion.isPending ? "Converting..." : result}
                  </span>
                </div>
              </div>
            </div>

            {/* Swap Button for Desktop */}
            <div className="hidden lg:flex lg:col-span-2 justify-center">
              <Button
                variant="outline"
                size="icon"
                onClick={swapUnits}
                className="rounded-full"
                data-testid="button-swap-desktop"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Common Conversions */}
      {category !== "currency" && (
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-foreground mb-6">
            Common {categoryData.title.replace(" Converter", "")} Conversions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {getCommonConversions(category).map((conversion, index) => (
              <Card 
                key={index}
                className="cursor-pointer hover:shadow-sm transition-shadow"
                onClick={() => {
                  setFromUnit(conversion.from);
                  setToUnit(conversion.to);
                  setInputValue("1");
                }}
                data-testid={`conversion-preset-${index}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-foreground font-medium">
                      1 {categoryData.units[conversion.from]?.name}
                    </span>
                    <span className="text-muted-foreground text-sm">→</span>
                    <span className="text-muted-foreground">
                      {conversion.result} {categoryData.units[conversion.to]?.name}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function getCommonConversions(category: string) {
  switch (category) {
    case "length":
      return [
        { from: "meter", to: "foot", result: "3.28084" },
        { from: "kilometer", to: "mile", result: "0.621371" },
        { from: "centimeter", to: "inch", result: "0.393701" },
        { from: "foot", to: "meter", result: "0.3048" },
      ];
    case "weight":
      return [
        { from: "kilogram", to: "pound", result: "2.20462" },
        { from: "gram", to: "ounce", result: "0.035274" },
        { from: "pound", to: "kilogram", result: "0.453592" },
        { from: "ounce", to: "gram", result: "28.3495" },
      ];
    case "temperature":
      return [
        { from: "celsius", to: "fahrenheit", result: "°F = °C × 9/5 + 32" },
        { from: "fahrenheit", to: "celsius", result: "°C = (°F - 32) × 5/9" },
        { from: "celsius", to: "kelvin", result: "K = °C + 273.15" },
        { from: "kelvin", to: "celsius", result: "°C = K - 273.15" },
      ];
    default:
      return [];
  }
}
