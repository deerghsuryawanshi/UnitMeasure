import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const exchangeRates = pgTable("exchange_rates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  baseCurrency: text("base_currency").notNull(),
  targetCurrency: text("target_currency").notNull(),
  rate: real("rate").notNull(),
  lastUpdated: timestamp("last_updated").defaultNow().notNull(),
});

export const insertExchangeRateSchema = createInsertSchema(exchangeRates).pick({
  baseCurrency: true,
  targetCurrency: true,
  rate: true,
});

export type InsertExchangeRate = z.infer<typeof insertExchangeRateSchema>;
export type ExchangeRate = typeof exchangeRates.$inferSelect;

// Unit conversion schemas
export const conversionRequestSchema = z.object({
  value: z.number(),
  fromUnit: z.string(),
  toUnit: z.string(),
  category: z.string(),
});

export const currencyConversionRequestSchema = z.object({
  amount: z.number(),
  fromCurrency: z.string(),
  toCurrency: z.string(),
});

export type ConversionRequest = z.infer<typeof conversionRequestSchema>;
export type CurrencyConversionRequest = z.infer<typeof currencyConversionRequestSchema>;
