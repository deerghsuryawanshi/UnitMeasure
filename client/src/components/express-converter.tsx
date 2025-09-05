import { useState, useEffect } from "react";
import { ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { unitCategories, formatNumber, convertUnit } from "@/lib/units";

const popularUnits = [
  { category: "length", unit: "meter", name: "Meter", symbol: "m" },
  { category: "length", unit: "kilometer", name: "Kilometer", symbol: "km" },
  { category: "length", unit: "centimeter", name: "Centimeter", symbol: "cm" },
  { category: "length", unit: "millimeter", name: "Millimeter", symbol: "mm" },
  { category: "length", unit: "inch", name: "Inch", symbol: "in" },
  { category: "length", unit: "foot", name: "Foot", symbol: "ft" },
  { category: "length", unit: "yard", name: "Yard", symbol: "yd" },
  { category: "length", unit: "mile", name: "Mile", symbol: "mi" },
  { category: "weight", unit: "kilogram", name: "Kilogram", symbol: "kg" },
  { category: "weight", unit: "gram", name: "Gram", symbol: "g" },
  { category: "weight", unit: "pound", name: "Pound", symbol: "lb" },
  { category: "weight", unit: "ounce", name: "Ounce", symbol: "oz" },
  { category: "temperature", unit: "celsius", name: "Celsius", symbol: "°C" },
  { category: "temperature", unit: "fahrenheit", name: "Fahrenheit", symbol: "°F" },
  { category: "temperature", unit: "kelvin", name: "Kelvin", symbol: "K" },
];

export function ExpressConverter() {
  const [fromUnit, setFromUnit] = useState("meter");
  const [toUnit, setToUnit] = useState("foot");
  const [inputValue, setInputValue] = useState("1");
  const [result, setResult] = useState<string>("3.28084 ft");

  // Get category for conversion
  const getCategory = (unit: string) => {
    return popularUnits.find(u => u.unit === unit)?.category || "length";
  };

  // Perform conversion
  useEffect(() => {
    if (!inputValue || !fromUnit || !toUnit) return;

    const value = parseFloat(inputValue);
    if (isNaN(value)) {
      setResult("Invalid value");
      return;
    }

    if (fromUnit === toUnit) {
      const unitData = popularUnits.find(u => u.unit === toUnit);
      setResult(`${formatNumber(value)} ${unitData?.symbol || toUnit}`);
      return;
    }

    try {
      const fromCategory = getCategory(fromUnit);
      const toCategory = getCategory(toUnit);
      
      if (fromCategory !== toCategory) {
        setResult("Cannot convert between different categories");
        return;
      }

      const convertedValue = convertUnit(value, fromUnit, toUnit, fromCategory);
      const toUnitData = popularUnits.find(u => u.unit === toUnit);
      setResult(`${formatNumber(convertedValue)} ${toUnitData?.symbol || toUnit}`);
    } catch (error) {
      setResult("Conversion failed");
    }
  }, [inputValue, fromUnit, toUnit]);

  const swapUnits = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-lg border-0 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-semibold text-center text-foreground">
          Express Unit Converter
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          {/* From Unit */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">From:</label>
            <Select value={fromUnit} onValueChange={setFromUnit}>
              <SelectTrigger data-testid="express-from-unit">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {popularUnits.map((unit) => (
                  <SelectItem key={unit.unit} value={unit.unit}>
                    {unit.name} ({unit.symbol})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Input Value */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Value:</label>
            <Input
              type="number"
              placeholder="Enter value"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="text-center"
              data-testid="express-input"
            />
          </div>

          {/* Swap Button */}
          <div className="flex justify-center">
            <Button
              variant="outline"
              size="icon"
              onClick={swapUnits}
              className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
              data-testid="express-swap"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </Button>
          </div>

          {/* To Unit */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">To:</label>
            <Select value={toUnit} onValueChange={setToUnit}>
              <SelectTrigger data-testid="express-to-unit">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {popularUnits.map((unit) => (
                  <SelectItem key={unit.unit} value={unit.unit}>
                    {unit.name} ({unit.symbol})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Result */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Result:</label>
            <div className="px-4 py-3 rounded-lg border bg-muted text-center font-mono text-lg">
              <span data-testid="express-result">{result}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}