export interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
}

export const currencies: Record<string, CurrencyInfo> = {
  USD: { code: "USD", name: "US Dollar", symbol: "$" },
  EUR: { code: "EUR", name: "Euro", symbol: "€" },
  GBP: { code: "GBP", name: "British Pound", symbol: "£" },
  JPY: { code: "JPY", name: "Japanese Yen", symbol: "¥" },
  AUD: { code: "AUD", name: "Australian Dollar", symbol: "A$" },
  CAD: { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  CHF: { code: "CHF", name: "Swiss Franc", symbol: "CHF" },
  CNY: { code: "CNY", name: "Chinese Yuan", symbol: "¥" },
  SEK: { code: "SEK", name: "Swedish Krona", symbol: "kr" },
  NZD: { code: "NZD", name: "New Zealand Dollar", symbol: "NZ$" },
  MXN: { code: "MXN", name: "Mexican Peso", symbol: "$" },
  SGD: { code: "SGD", name: "Singapore Dollar", symbol: "S$" },
  HKD: { code: "HKD", name: "Hong Kong Dollar", symbol: "HK$" },
  NOK: { code: "NOK", name: "Norwegian Krone", symbol: "kr" },
  INR: { code: "INR", name: "Indian Rupee", symbol: "₹" },
  KRW: { code: "KRW", name: "South Korean Won", symbol: "₩" },
  TRY: { code: "TRY", name: "Turkish Lira", symbol: "₺" },
  RUB: { code: "RUB", name: "Russian Ruble", symbol: "₽" },
  BRL: { code: "BRL", name: "Brazilian Real", symbol: "R$" },
  ZAR: { code: "ZAR", name: "South African Rand", symbol: "R" },
};

export const popularCurrencies = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY"];
