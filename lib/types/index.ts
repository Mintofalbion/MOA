// User Types
export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  plan: 'free' | 'basic' | 'advanced' | 'pro';
  createdAt: string;
  updatedAt: string;
}

// Fame Panel Types
export interface FameData {
  craft: {
    weapons: Record<string, number>;
    armor: Record<string, number>;
    helmets: Record<string, number>;
    boots: Record<string, number>;
    capes: Record<string, number>;
    bags: Record<string, number>;
    foods: Record<string, number>;
    potions: Record<string, number>;
    tools: Record<string, number>;
  };
  refining: Record<string, number>;
  gathering: Record<string, number>;
  baseCity: string;
  hasPremium: boolean;
  useFocus: boolean;
  lastUpdated: string;
}

// Item Types
export interface AlbionItem {
  id: string;
  name: string;
  tier: number;
  quality: number;
  category: string;
}

// Market Types
export interface MarketPrice {
  itemId: string;
  city: string;
  sellPrice: number;
  buyPrice: number;
  sellOrders: number;
  buyOrders: number;
  timestamp: string;
}

// Craft Types
export interface CraftCalculation {
  itemId: string;
  itemName: string;
  city: string;
  materials: {
    itemId: string;
    itemName: string;
    quantity: number;
    cost: number;
  }[];
  totalCost: number;
  sellingPrice: number;
  profit: number;
  profitMargin: number;
  withFocus: boolean;
  tax: number;
}

// Refining Types
export interface RefiningCalculation {
  itemId: string;
  resourceType: string;
  city: string;
  inputCost: number;
  outputValue: number;
  tax: number;
  profit: number;
  profitMargin: number;
  withFocus: boolean;
}

// Arbitrage Types
export interface ArbitrageOpportunity {
  itemId: string;
  itemName: string;
  buyCity: string;
  sellCity: string;
  buyPrice: number;
  sellPrice: number;
  profit: number;
  profitMargin: number;
  liquidity: 'high' | 'medium' | 'low';
  aiLevel: number;
}

// Island Types
export interface IslandData {
  plants: PlantData[];
  herbs: HerbData[];
  pastureAnimals: AnimalData[];
  cagedAnimals: CagedAnimalData[];
  workers: WorkerData[];
}

export interface PlantData {
  id: string;
  seedType: string;
  useFocus: boolean;
  returnPerCycle: number;
  city: string;
  marketValue: number;
}

export interface HerbData {
  id: string;
  herbType: string;
  harvestTime: number;
  city: string;
  marketValue: number;
}

export interface AnimalData {
  id: string;
  animalType: string;
  feedType: string;
  growthTime: number;
  useFocus: boolean;
  city: string;
  marketValue: number;
}

export interface CagedAnimalData {
  id: string;
  mountType: string;
  breedingTime: number;
  risk: 'low' | 'medium' | 'high';
  estimatedProfit: number;
}

export interface WorkerData {
  id: string;
  buildingType: string;
  journalsUsed: number;
  averageReturn: number;
}

// AI Types
export interface AIRecommendation {
  level: 0 | 1 | 2 | 3 | 4;
  type: 'manual' | 'cautious' | 'opportunistic' | 'aggressive' | 'predictive';
  opportunities: ArbitrageOpportunity[];
  reasoning?: string;
}

// Cities
export const CITIES = [
  'Thetford',
  'Bridgewatch',
  'Lymhurst',
  'Martlock',
  'Fort Sterling',
  'Caerleon',
  'Black Market'
] as const;

export type City = typeof CITIES[number];
