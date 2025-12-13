
export interface HistoryPoint {
  date: string;
  price: number;
}

export interface MarketItem {
  id: string;
  name: string; // Persian name
  englishName: string;
  price: string; // Formatted price (e.g., "50,000")
  unit: string; // e.g., "تومان"
  changePercent?: number; // Estimated change
  trend: 'up' | 'down' | 'neutral';
  lastUpdated: string;
  history: HistoryPoint[]; // Array of 7 days history
}

export interface ApiResponse {
  items: MarketItem[];
  marketStatus: string;
  sources: { title: string; uri: string }[];
}

export interface Alert {
  id: string;
  itemId: string;
  targetPrice: number;
  condition: 'above' | 'below';
  isActive: boolean;
}

export interface Holding {
  itemId: string;
  amount: number;
  averageBuyPrice: number;
}

export interface Transaction {
  id: string;
  itemId: string;
  type: 'buy' | 'sell';
  amount: number;
  priceAtTransaction: number;
  date: string;
}

export enum AssetType {
  CURRENCY = 'CURRENCY',
  METAL = 'METAL',
  CRYPTO = 'CRYPTO'
}
