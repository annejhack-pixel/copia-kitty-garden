export type FurnitureType = 
  | 'chair-simple' | 'chair-cute' | 'chair-magic'
  | 'table-simple' | 'table-cute' | 'table-magic'
  | 'bed-simple' | 'bed-cute' | 'bed-magic'
  | 'plant-simple' | 'plant-cute' | 'plant-magic'
  | 'lamp-simple' | 'lamp-cute' | 'lamp-magic'
  | 'rug-simple' | 'rug-cute' | 'rug-magic';

export type ClothingType = 
  | 'hat-basic' | 'hat-cute' | 'hat-magic'
  | 'glasses-basic' | 'glasses-cute' | 'glasses-magic'
  | 'bow-basic' | 'bow-cute' | 'bow-magic'
  | 'scarf-basic' | 'scarf-cute' | 'scarf-magic'
  | 'collar-basic' | 'collar-cute' | 'collar-magic';

export type ItemCategory = 'furniture' | 'clothing';
export type ItemRarity = 'common' | 'cute' | 'magic';

export interface ShopItem {
  id: string;
  name: string;
  type: FurnitureType | ClothingType;
  category: ItemCategory;
  rarity: ItemRarity;
  price: number;
  currency: 'coins' | 'gems';
  description: string;
  isUnlocked: boolean;
  isEquipped?: boolean; // Only for clothing
  isPlaced?: boolean; // Only for furniture
  position?: { x: number; y: number }; // For placed furniture
}

export interface InventoryState {
  coins: number;
  gems: number;
  furniture: ShopItem[];
  clothing: ShopItem[];
  equippedClothing: {
    hat?: ClothingType;
    glasses?: ClothingType;
    bow?: ClothingType;
    scarf?: ClothingType;
    collar?: ClothingType;
  };
  houseFurniture: ShopItem[]; // Placed furniture in house
}

export interface ColegaReaction {
  type: 'furniture' | 'clothing' | 'insufficient-coins' | 'insufficient-gems' | 'welcome-house' | 'welcome-closet';
  message: string;
  item?: string;
}