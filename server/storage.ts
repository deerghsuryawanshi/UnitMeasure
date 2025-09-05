import { type ExchangeRate, type InsertExchangeRate } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getExchangeRate(baseCurrency: string, targetCurrency: string): Promise<ExchangeRate | undefined>;
  setExchangeRate(rate: InsertExchangeRate): Promise<ExchangeRate>;
  getAllExchangeRates(): Promise<ExchangeRate[]>;
}

export class MemStorage implements IStorage {
  private exchangeRates: Map<string, ExchangeRate>;

  constructor() {
    this.exchangeRates = new Map();
  }

  async getExchangeRate(baseCurrency: string, targetCurrency: string): Promise<ExchangeRate | undefined> {
    const key = `${baseCurrency}-${targetCurrency}`;
    return this.exchangeRates.get(key);
  }

  async setExchangeRate(insertRate: InsertExchangeRate): Promise<ExchangeRate> {
    const id = randomUUID();
    const rate: ExchangeRate = {
      ...insertRate,
      id,
      lastUpdated: new Date(),
    };
    const key = `${rate.baseCurrency}-${rate.targetCurrency}`;
    this.exchangeRates.set(key, rate);
    return rate;
  }

  async getAllExchangeRates(): Promise<ExchangeRate[]> {
    return Array.from(this.exchangeRates.values());
  }
}

export const storage = new MemStorage();
