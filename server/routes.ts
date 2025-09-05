import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { conversionRequestSchema, currencyConversionRequestSchema } from "@shared/schema";
import { z } from "zod";

// Free currency exchange API - using exchangerate-api.com free tier
const EXCHANGE_API_KEY = process.env.EXCHANGE_API_KEY || process.env.VITE_EXCHANGE_API_KEY || ""; // Free tier often doesn't require key
const EXCHANGE_API_URL = "https://api.exchangerate-api.com/v4/latest/USD";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Convert units endpoint
  app.post("/api/convert", async (req, res) => {
    try {
      const { value, fromUnit, toUnit, category } = conversionRequestSchema.parse(req.body);
      
      // Import units dynamically to avoid circular dependency
      const { convertUnit } = await import("../client/src/lib/units.js");
      const result = convertUnit(value, fromUnit, toUnit, category);
      
      res.json({ result, formula: getConversionFormula(fromUnit, toUnit, category) });
    } catch (error) {
      res.status(400).json({ 
        message: error instanceof z.ZodError 
          ? "Invalid conversion parameters" 
          : "Conversion failed" 
      });
    }
  });

  // Get currency exchange rates
  app.get("/api/currency/rates/:base?", async (req, res) => {
    try {
      const base = req.params.base || "USD";
      
      // Try to get from cache first
      const cachedRates = await storage.getAllExchangeRates();
      const recentRates = cachedRates.filter(rate => 
        rate.baseCurrency === base && 
        Date.now() - rate.lastUpdated.getTime() < 3600000 // 1 hour cache
      );

      if (recentRates.length > 0) {
        const ratesObj = recentRates.reduce((acc, rate) => {
          acc[rate.targetCurrency] = rate.rate;
          return acc;
        }, {} as Record<string, number>);
        
        return res.json({ base, rates: ratesObj });
      }

      // Fetch fresh rates from API
      const apiUrl = EXCHANGE_API_KEY 
        ? `https://v6.exchangerate-api.com/v6/${EXCHANGE_API_KEY}/latest/${base}`
        : `https://api.exchangerate-api.com/v4/latest/${base}`;
        
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error(`Exchange API error: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Store rates in cache
      if (data.rates) {
        for (const [currency, rate] of Object.entries(data.rates)) {
          await storage.setExchangeRate({
            baseCurrency: base,
            targetCurrency: currency,
            rate: rate as number,
          });
        }
      }
      
      res.json({ base, rates: data.rates || {} });
    } catch (error) {
      console.error("Currency API error:", error);
      res.status(500).json({ 
        message: "Failed to fetch exchange rates. Please try again later." 
      });
    }
  });

  // Convert currency
  app.post("/api/currency/convert", async (req, res) => {
    try {
      const { amount, fromCurrency, toCurrency } = currencyConversionRequestSchema.parse(req.body);
      
      if (fromCurrency === toCurrency) {
        return res.json({ result: amount, rate: 1 });
      }

      // Try direct conversion
      let rate = await storage.getExchangeRate(fromCurrency, toCurrency);
      
      if (!rate) {
        // Try reverse conversion
        const reverseRate = await storage.getExchangeRate(toCurrency, fromCurrency);
        if (reverseRate) {
          rate = {
            ...reverseRate,
            rate: 1 / reverseRate.rate,
            baseCurrency: fromCurrency,
            targetCurrency: toCurrency,
          };
        }
      }

      if (!rate) {
        // Fetch fresh rate via USD conversion
        const usdRatesResponse = await fetch("/api/currency/rates/USD");
        if (usdRatesResponse.ok) {
          const usdRates = await usdRatesResponse.json();
          const fromToUsd = fromCurrency === "USD" ? 1 : (1 / usdRates.rates[fromCurrency] || 1);
          const usdToTarget = toCurrency === "USD" ? 1 : (usdRates.rates[toCurrency] || 1);
          const calculatedRate = fromToUsd * usdToTarget;
          
          return res.json({ 
            result: amount * calculatedRate, 
            rate: calculatedRate 
          });
        }
      }

      if (!rate) {
        return res.status(400).json({ 
          message: "Exchange rate not available for this currency pair" 
        });
      }

      res.json({ 
        result: amount * rate.rate, 
        rate: rate.rate 
      });
    } catch (error) {
      res.status(400).json({ 
        message: error instanceof z.ZodError 
          ? "Invalid currency conversion parameters" 
          : "Currency conversion failed" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function getConversionFormula(fromUnit: string, toUnit: string, category: string): string {
  // This could be expanded to show actual conversion formulas
  return `1 ${fromUnit} = X ${toUnit}`;
}
