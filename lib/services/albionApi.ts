// Albion Data Project API Service
const ALBION_API_BASE = 'https://www.albion-online-data.com/api/v2';

export interface AlbionPriceData {
  item_id: string;
  city: string;
  quality: number;
  sell_price_min: number;
  sell_price_min_date: string;
  sell_price_max: number;
  sell_price_max_date: string;
  buy_price_min: number;
  buy_price_min_date: string;
  buy_price_max: number;
  buy_price_max_date: string;
}

export interface GoldPrice {
  price: number;
  timestamp: string;
}

/**
 * Busca preços de itens específicos
 * @param itemIds - Array de IDs de itens (ex: ['T4_BAG', 'T5_SWORD'])
 * @param locations - Array de cidades (opcional)
 * @param qualities - Array de qualidades 1-5 (opcional)
 */
export async function fetchItemPrices(
  itemIds: string[],
  locations?: string[],
  qualities?: number[]
): Promise<AlbionPriceData[]> {
  const params = new URLSearchParams();
  params.append('items', itemIds.join(','));
  
  if (locations && locations.length > 0) {
    params.append('locations', locations.join(','));
  }
  
  if (qualities && qualities.length > 0) {
    params.append('qualities', qualities.join(','));
  }

  const url = `${ALBION_API_BASE}/stats/prices/${itemIds.join(',')}?${params.toString()}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching item prices:', error);
    throw error;
  }
}

/**
 * Busca histórico de preços de um item
 * @param itemId - ID do item
 * @param location - Cidade
 * @param qualities - Qualidades (opcional)
 * @param timescale - Escala de tempo (1, 6, 24 horas ou 7 dias)
 */
export async function fetchPriceHistory(
  itemId: string,
  location: string,
  qualities?: number[],
  timescale: 1 | 6 | 24 | 168 = 24
): Promise<any> {
  const params = new URLSearchParams();
  params.append('locations', location);
  params.append('time-scale', timescale.toString());
  
  if (qualities && qualities.length > 0) {
    params.append('qualities', qualities.join(','));
  }

  const url = `${ALBION_API_BASE}/stats/history/${itemId}?${params.toString()}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching price history:', error);
    throw error;
  }
}

/**
 * Busca preço do gold
 */
export async function fetchGoldPrices(): Promise<GoldPrice[]> {
  const url = `${ALBION_API_BASE}/stats/gold`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching gold prices:', error);
    throw error;
  }
}

// Lista de cidades do Albion
export const CITIES = [
  'Thetford',
  'Bridgewatch',
  'Lymhurst',
  'Martlock',
  'Fort Sterling',
  'Caerleon',
  'Black Market'
] as const;

export const CITY_CODES = {
  'Thetford': 'Thetford',
  'Bridgewatch': 'Bridgewatch',
  'Lymhurst': 'Lymhurst',
  'Martlock': 'Martlock',
  'Fort Sterling': 'Fort Sterling',
  'Caerleon': 'Caerleon',
  'Black Market': 'Black Market'
} as const;

// Categorias de itens comuns
export const ITEM_CATEGORIES = {
  WEAPONS: 'weapons',
  ARMOR: 'armor',
  RESOURCES: 'resources',
  CONSUMABLES: 'consumables',
  MOUNTS: 'mounts',
  TOOLS: 'tools',
} as const;

// Exemplos de IDs de itens (T4-T8)
export const SAMPLE_ITEMS = {
  // Armas
  SWORD: 'T4_MAIN_SWORD',
  AXE: 'T4_2H_AXE',
  BOW: 'T4_2H_BOW',
  STAFF_ARCANE: 'T4_MAIN_ARCANESTAFF',
  
  // Armaduras
  PLATE_ARMOR: 'T4_ARMOR_PLATE_SET1',
  LEATHER_ARMOR: 'T4_ARMOR_LEATHER_SET1',
  CLOTH_ARMOR: 'T4_ARMOR_CLOTH_SET1',
  
  // Recursos
  WOOD: 'T4_WOOD',
  ORE: 'T4_ORE',
  HIDE: 'T4_HIDE',
  FIBER: 'T4_FIBER',
  STONE: 'T4_ROCK',
  
  // Refinados
  PLANKS: 'T4_PLANKS',
  METAL_BAR: 'T4_METALBAR',
  LEATHER: 'T4_LEATHER',
  CLOTH: 'T4_CLOTH',
  STONE_BLOCK: 'T4_STONEBLOCK',
} as const;
