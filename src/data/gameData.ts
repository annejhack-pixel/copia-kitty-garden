import { FruitType, ItemType } from '@/types/game';

export const FRUITS: FruitType[] = ['apple', 'orange', 'grapes', 'strawberry', 'banana', 'kiwi'];

export const EVOLUTION_CHAIN: Record<string, { nextLevel: ItemType; requiredCount: number }> = {
  // Fruits to Trees (level 1 -> 2)
  'apple': { nextLevel: 'tree-apple', requiredCount: 2 },
  'orange': { nextLevel: 'tree-orange', requiredCount: 2 },
  'grapes': { nextLevel: 'tree-grapes', requiredCount: 2 },
  'strawberry': { nextLevel: 'tree-strawberry', requiredCount: 2 },
  'banana': { nextLevel: 'tree-banana', requiredCount: 2 },
  'kiwi': { nextLevel: 'tree-kiwi', requiredCount: 2 },
  
  // Trees to Juices (level 2 -> 3)
  'tree-apple': { nextLevel: 'juice-apple', requiredCount: 2 },
  'tree-orange': { nextLevel: 'juice-orange', requiredCount: 2 },
  'tree-grapes': { nextLevel: 'juice-grapes', requiredCount: 2 },
  'tree-strawberry': { nextLevel: 'juice-strawberry', requiredCount: 2 },
  'tree-banana': { nextLevel: 'juice-banana', requiredCount: 2 },
  'tree-kiwi': { nextLevel: 'juice-kiwi', requiredCount: 2 },
  
  // Juices to Pies (level 3 -> 4)
  'juice-apple': { nextLevel: 'pie-apple', requiredCount: 2 },
  'juice-orange': { nextLevel: 'pie-orange', requiredCount: 2 },
  'juice-grapes': { nextLevel: 'pie-grapes', requiredCount: 2 },
  'juice-strawberry': { nextLevel: 'pie-strawberry', requiredCount: 2 },
  'juice-banana': { nextLevel: 'pie-banana', requiredCount: 2 },
  'juice-kiwi': { nextLevel: 'pie-kiwi', requiredCount: 2 },
  
  // Pies to Cakes (level 4 -> 5)
  'pie-apple': { nextLevel: 'cake-apple', requiredCount: 2 },
  'pie-orange': { nextLevel: 'cake-orange', requiredCount: 2 },
  'pie-grapes': { nextLevel: 'cake-grapes', requiredCount: 2 },
  'pie-strawberry': { nextLevel: 'cake-strawberry', requiredCount: 2 },
  'pie-banana': { nextLevel: 'cake-banana', requiredCount: 2 },
  'pie-kiwi': { nextLevel: 'cake-kiwi', requiredCount: 2 },
  
  // Cakes to Mixed Basket (level 5 -> 6)
  'cake-apple': { nextLevel: 'mixed-basket', requiredCount: 2 },
  'cake-orange': { nextLevel: 'mixed-basket', requiredCount: 2 },
  'cake-grapes': { nextLevel: 'mixed-basket', requiredCount: 2 },
  'cake-strawberry': { nextLevel: 'mixed-basket', requiredCount: 2 },
  'cake-banana': { nextLevel: 'mixed-basket', requiredCount: 2 },
  'cake-kiwi': { nextLevel: 'mixed-basket', requiredCount: 2 },
  
  // Mixed Baskets to Special Banquet (level 6 -> 7)
  'mixed-basket': { nextLevel: 'special-banquet', requiredCount: 2 },
};

export const ITEM_LEVELS: Record<ItemType, number> = {
  'basket': 0,
  'pouch': 0,
  'apple': 1,
  'orange': 1,
  'grapes': 1,
  'strawberry': 1,
  'banana': 1,
  'kiwi': 1,
  'tree-apple': 2,
  'tree-orange': 2,
  'tree-grapes': 2,
  'tree-strawberry': 2,
  'tree-banana': 2,
  'tree-kiwi': 2,
  'juice-apple': 3,
  'juice-orange': 3,
  'juice-grapes': 3,
  'juice-strawberry': 3,
  'juice-banana': 3,
  'juice-kiwi': 3,
  'pie-apple': 4,
  'pie-orange': 4,
  'pie-grapes': 4,
  'pie-strawberry': 4,
  'pie-banana': 4,
  'pie-kiwi': 4,
  'cake-apple': 5,
  'cake-orange': 5,
  'cake-grapes': 5,
  'cake-strawberry': 5,
  'cake-banana': 5,
  'cake-kiwi': 5,
  'mixed-basket': 6,
  'special-banquet': 7,
};

export const CUSTOMER_NAMES = [
  'Luna', 'Mia', 'Lily', 'Emma', 'Sofia', 'Zoe', 'Aria', 'Nova',
  'Ben', 'Leo', 'Max', 'Sam', 'Alex', 'Kai', 'Rio', 'Finn',
  'Ana', 'Bella', 'Clara', 'Diana', 'Eva', 'Fiona', 'Grace', 'Hana',
  'Igor', 'João', 'Kiko', 'Lucas', 'Miguel', 'Nico', 'Omar', 'Paulo',
  'Rosa', 'Sara', 'Tina', 'Vera', 'Yuki', 'Zara', 'Cleo', 'Dora'
];

export const POSSIBLE_REQUESTS: ItemType[] = [
  'apple', 'orange', 'grapes', 'strawberry', 'banana', 'kiwi',
  'tree-apple', 'tree-orange', 'tree-grapes',
  'juice-apple', 'juice-orange', 'juice-strawberry',
  'pie-apple', 'pie-orange', 'pie-grapes',
  'cake-strawberry', 'cake-banana',
  'mixed-basket', 'special-banquet'
];