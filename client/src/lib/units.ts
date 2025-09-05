export interface UnitDefinition {
  name: string;
  symbol: string;
  factor: number;
  type?: string;
}

export interface UnitCategory {
  title: string;
  icon: string;
  iconColor: string;
  description: string;
  units: Record<string, UnitDefinition>;
}

export const unitCategories: Record<string, UnitCategory> = {
  length: {
    title: "Length Converter",
    icon: "ruler",
    iconColor: "blue",
    description: "Convert between different length units",
    units: {
      meter: { name: "Meter", symbol: "m", factor: 1 },
      kilometer: { name: "Kilometer", symbol: "km", factor: 1000 },
      centimeter: { name: "Centimeter", symbol: "cm", factor: 0.01 },
      millimeter: { name: "Millimeter", symbol: "mm", factor: 0.001 },
      inch: { name: "Inch", symbol: "in", factor: 0.0254 },
      foot: { name: "Foot", symbol: "ft", factor: 0.3048 },
      yard: { name: "Yard", symbol: "yd", factor: 0.9144 },
      mile: { name: "Mile", symbol: "mi", factor: 1609.34 },
    },
  },
  area: {
    title: "Area Converter",
    icon: "square",
    iconColor: "green",
    description: "Convert between different area units",
    units: {
      square_meter: { name: "Square Meter", symbol: "m²", factor: 1 },
      square_kilometer: { name: "Square Kilometer", symbol: "km²", factor: 1000000 },
      square_centimeter: { name: "Square Centimeter", symbol: "cm²", factor: 0.0001 },
      square_inch: { name: "Square Inch", symbol: "in²", factor: 0.00064516 },
      square_foot: { name: "Square Foot", symbol: "ft²", factor: 0.092903 },
      acre: { name: "Acre", symbol: "ac", factor: 4046.86 },
      hectare: { name: "Hectare", symbol: "ha", factor: 10000 },
    },
  },
  volume: {
    title: "Volume Converter",
    icon: "cube",
    iconColor: "yellow",
    description: "Convert between different volume units",
    units: {
      liter: { name: "Liter", symbol: "L", factor: 1 },
      milliliter: { name: "Milliliter", symbol: "mL", factor: 0.001 },
      cubic_meter: { name: "Cubic Meter", symbol: "m³", factor: 1000 },
      gallon_us: { name: "US Gallon", symbol: "gal", factor: 3.78541 },
      gallon_uk: { name: "UK Gallon", symbol: "gal", factor: 4.54609 },
      quart: { name: "Quart", symbol: "qt", factor: 0.946353 },
      pint: { name: "Pint", symbol: "pt", factor: 0.473176 },
      cup: { name: "Cup", symbol: "cup", factor: 0.236588 },
      fluid_ounce: { name: "Fluid Ounce", symbol: "fl oz", factor: 0.0295735 },
    },
  },
  weight: {
    title: "Weight Converter",
    icon: "weight-hanging",
    iconColor: "red",
    description: "Convert between different weight units",
    units: {
      kilogram: { name: "Kilogram", symbol: "kg", factor: 1 },
      gram: { name: "Gram", symbol: "g", factor: 0.001 },
      pound: { name: "Pound", symbol: "lb", factor: 0.453592 },
      ounce: { name: "Ounce", symbol: "oz", factor: 0.0283495 },
      ton_metric: { name: "Metric Ton", symbol: "t", factor: 1000 },
      ton_us: { name: "US Ton", symbol: "ton", factor: 907.185 },
      stone: { name: "Stone", symbol: "st", factor: 6.35029 },
    },
  },
  temperature: {
    title: "Temperature Converter",
    icon: "thermometer-half",
    iconColor: "orange",
    description: "Convert between different temperature units",
    units: {
      celsius: { name: "Celsius", symbol: "°C", factor: 1, type: "temperature" },
      fahrenheit: { name: "Fahrenheit", symbol: "°F", factor: 1, type: "temperature" },
      kelvin: { name: "Kelvin", symbol: "K", factor: 1, type: "temperature" },
    },
  },
  time: {
    title: "Time Converter",
    icon: "clock",
    iconColor: "indigo",
    description: "Convert between different time units",
    units: {
      second: { name: "Second", symbol: "s", factor: 1 },
      minute: { name: "Minute", symbol: "min", factor: 60 },
      hour: { name: "Hour", symbol: "hr", factor: 3600 },
      day: { name: "Day", symbol: "day", factor: 86400 },
      week: { name: "Week", symbol: "wk", factor: 604800 },
      month: { name: "Month", symbol: "mo", factor: 2629746 },
      year: { name: "Year", symbol: "yr", factor: 31556952 },
    },
  },
  power: {
    title: "Power Converter",
    icon: "bolt",
    iconColor: "purple",
    description: "Convert between different power units",
    units: {
      watt: { name: "Watt", symbol: "W", factor: 1 },
      kilowatt: { name: "Kilowatt", symbol: "kW", factor: 1000 },
      megawatt: { name: "Megawatt", symbol: "MW", factor: 1000000 },
      horsepower: { name: "Horsepower", symbol: "hp", factor: 745.7 },
      british_thermal_unit_per_hour: { name: "BTU/hr", symbol: "BTU/hr", factor: 0.293071 },
    },
  },
  force: {
    title: "Force Converter",
    icon: "hand-fist",
    iconColor: "cyan",
    description: "Convert between different force units",
    units: {
      newton: { name: "Newton", symbol: "N", factor: 1 },
      kilonewton: { name: "Kilonewton", symbol: "kN", factor: 1000 },
      pound_force: { name: "Pound Force", symbol: "lbf", factor: 4.44822 },
      kilogram_force: { name: "Kilogram Force", symbol: "kgf", factor: 9.80665 },
      dyne: { name: "Dyne", symbol: "dyn", factor: 0.00001 },
    },
  },
  speed: {
    title: "Speed Converter",
    icon: "gauge",
    iconColor: "teal",
    description: "Convert between different speed units",
    units: {
      meter_per_second: { name: "Meter per Second", symbol: "m/s", factor: 1 },
      kilometer_per_hour: { name: "Kilometer per Hour", symbol: "km/h", factor: 0.277778 },
      mile_per_hour: { name: "Mile per Hour", symbol: "mph", factor: 0.44704 },
      foot_per_second: { name: "Foot per Second", symbol: "ft/s", factor: 0.3048 },
      knot: { name: "Knot", symbol: "kn", factor: 0.514444 },
      mach: { name: "Mach", symbol: "Ma", factor: 343 },
    },
  },
  angle: {
    title: "Angle Converter", 
    icon: "move-3d",
    iconColor: "pink",
    description: "Convert between different angle units",
    units: {
      degree: { name: "Degree", symbol: "°", factor: 1 },
      radian: { name: "Radian", symbol: "rad", factor: 57.2958 },
      gradian: { name: "Gradian", symbol: "grad", factor: 0.9 },
      turn: { name: "Turn", symbol: "turn", factor: 360 },
      minute_of_arc: { name: "Minute of Arc", symbol: "'", factor: 0.0166667 },
      second_of_arc: { name: "Second of Arc", symbol: '"', factor: 0.000277778 },
    },
  },
  pressure: {
    title: "Pressure Converter",
    icon: "activity",
    iconColor: "rose",
    description: "Convert between different pressure units",
    units: {
      pascal: { name: "Pascal", symbol: "Pa", factor: 1 },
      kilopascal: { name: "Kilopascal", symbol: "kPa", factor: 1000 },
      bar: { name: "Bar", symbol: "bar", factor: 100000 },
      atmosphere: { name: "Atmosphere", symbol: "atm", factor: 101325 },
      torr: { name: "Torr", symbol: "Torr", factor: 133.322 },
      psi: { name: "PSI", symbol: "psi", factor: 6894.76 },
      mmHg: { name: "mmHg", symbol: "mmHg", factor: 133.322 },
    },
  },
  energy: {
    title: "Energy Converter",
    icon: "battery",
    iconColor: "amber",
    description: "Convert between different energy units",
    units: {
      joule: { name: "Joule", symbol: "J", factor: 1 },
      kilojoule: { name: "Kilojoule", symbol: "kJ", factor: 1000 },
      calorie: { name: "Calorie", symbol: "cal", factor: 4.184 },
      kilocalorie: { name: "Kilocalorie", symbol: "kcal", factor: 4184 },
      watt_hour: { name: "Watt Hour", symbol: "Wh", factor: 3600 },
      kilowatt_hour: { name: "Kilowatt Hour", symbol: "kWh", factor: 3600000 },
      btu: { name: "BTU", symbol: "BTU", factor: 1055.06 },
    },
  },
  data_storage: {
    title: "Data Storage Converter",
    icon: "hard-drive",
    iconColor: "slate",
    description: "Convert between different data storage units",
    units: {
      bit: { name: "Bit", symbol: "bit", factor: 1 },
      byte: { name: "Byte", symbol: "B", factor: 8 },
      kilobyte: { name: "Kilobyte", symbol: "KB", factor: 8000 },
      megabyte: { name: "Megabyte", symbol: "MB", factor: 8000000 },
      gigabyte: { name: "Gigabyte", symbol: "GB", factor: 8000000000 },
      terabyte: { name: "Terabyte", symbol: "TB", factor: 8000000000000 },
      petabyte: { name: "Petabyte", symbol: "PB", factor: 8000000000000000 },
    },
  },
  fuel_consumption: {
    title: "Fuel Consumption Converter",
    icon: "fuel",
    iconColor: "emerald",
    description: "Convert between different fuel consumption units",
    units: {
      liter_per_100km: { name: "Liter per 100km", symbol: "L/100km", factor: 1 },
      mile_per_gallon_us: { name: "Mile per Gallon (US)", symbol: "mpg", factor: 235.215 },
      mile_per_gallon_uk: { name: "Mile per Gallon (UK)", symbol: "mpg", factor: 282.481 },
      kilometer_per_liter: { name: "Kilometer per Liter", symbol: "km/L", factor: 100 },
    },
  },
};

export function convertUnit(value: number, fromUnit: string, toUnit: string, category: string): number {
  const categoryData = unitCategories[category];
  if (!categoryData) {
    throw new Error(`Unknown category: ${category}`);
  }

  const fromUnitData = categoryData.units[fromUnit];
  const toUnitData = categoryData.units[toUnit];

  if (!fromUnitData || !toUnitData) {
    throw new Error(`Unknown unit in category ${category}`);
  }

  // Special handling for temperature
  if (category === "temperature") {
    return convertTemperature(value, fromUnit, toUnit);
  }

  // Standard conversion using factors
  const baseValue = value * fromUnitData.factor;
  return baseValue / toUnitData.factor;
}

function convertTemperature(value: number, from: string, to: string): number {
  // Convert to Celsius first
  let celsius: number;
  switch (from) {
    case "celsius":
      celsius = value;
      break;
    case "fahrenheit":
      celsius = (value - 32) * 5/9;
      break;
    case "kelvin":
      celsius = value - 273.15;
      break;
    default:
      celsius = value;
  }

  // Convert from Celsius to target
  switch (to) {
    case "celsius":
      return celsius;
    case "fahrenheit":
      return celsius * 9/5 + 32;
    case "kelvin":
      return celsius + 273.15;
    default:
      return celsius;
  }
}

export function formatNumber(num: number): string {
  if (Math.abs(num) >= 1000000) {
    return (num / 1000000).toFixed(2) + "M";
  } else if (Math.abs(num) >= 1000) {
    return (num / 1000).toFixed(2) + "K";
  } else if (Math.abs(num) < 0.01 && num !== 0) {
    return num.toExponential(2);
  } else {
    return parseFloat(num.toFixed(6)).toString();
  }
}
