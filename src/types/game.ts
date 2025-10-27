export type FruitType = 'apple' | 'orange' | 'grapes' | 'strawberry' | 'banana' | 'kiwi';

export type ItemType = 
  | 'basket'
  | 'pouch'
  | FruitType
  | `tree-${FruitType}`
  | `juice-${FruitType}`
  | `pie-${FruitType}`
  | `cake-${FruitType}`
  | 'mixed-basket'
  | 'special-banquet';

export interface GameItem {
  id: string;
  type: ItemType;
  level: number;
  position: { row: number; col: number };
  generatedCount?: number; // For baskets and pouches to track fruit generation
  basketType?: 'A' | 'B' | 'C'; // For specific basket types
}

export interface Customer {
  id: string;
  name: string;
  avatar: string; // Will be 'customer-pink', 'customer-blue', 'customer-green', 'customer1' (default)
  request: ItemType;
  reward: {
    coins: number;
    gems: number;
  };
}

export interface GameState {
  board: (GameItem | null)[][];
  coins: number;
  gems: number;
  customers: Customer[];
  selectedTile: { row: number; col: number } | null;
  energy: number;
  energyRegenTime: number; // Seconds remaining until next energy regen
  lastSaveTimestamp?: number; // Timestamp when the game was last saved
}