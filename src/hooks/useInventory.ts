import { useState, useEffect } from 'react';
import { InventoryState, ShopItem, ColegaReaction, ItemCategory } from '@/types/inventory';
import { FURNITURE_ITEMS, CLOTHING_ITEMS, COLEGA_REACTIONS } from '@/data/shopData';
import { useToast } from '@/hooks/use-toast';

const STORAGE_KEY = 'catcute-inventory';

const initialInventoryState: InventoryState = {
  coins: 0,
  gems: 0,
  furniture: FURNITURE_ITEMS.map(item => ({ ...item })),
  clothing: CLOTHING_ITEMS.map(item => ({ ...item })),
  equippedClothing: {},
  houseFurniture: [],
};

export const useInventory = () => {
  const [inventory, setInventory] = useState<InventoryState>(initialInventoryState);
  const [currentReaction, setCurrentReaction] = useState<ColegaReaction | null>(null);
  const { toast } = useToast();

  // Load inventory from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsedInventory = JSON.parse(saved);
        setInventory(prev => ({
          ...initialInventoryState,
          ...parsedInventory,
          // Ensure we have all items (in case we added new ones)
          furniture: FURNITURE_ITEMS.map(defaultItem => {
            const savedItem = parsedInventory.furniture?.find((item: ShopItem) => item.id === defaultItem.id);
            return savedItem ? { ...defaultItem, ...savedItem } : { ...defaultItem };
          }),
          clothing: CLOTHING_ITEMS.map(defaultItem => {
            const savedItem = parsedInventory.clothing?.find((item: ShopItem) => item.id === defaultItem.id);
            return savedItem ? { ...defaultItem, ...savedItem } : { ...defaultItem };
          }),
        }));
      } catch (error) {
        console.error('Failed to load inventory:', error);
      }
    }
  }, []);

  // Save inventory to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inventory));
  }, [inventory]);

  // Sync with game state (coins/gems)
  const updateCurrency = (coins: number, gems: number) => {
    setInventory(prev => ({
      ...prev,
      coins,
      gems,
    }));
  };

  // Purchase item
  const purchaseItem = (itemId: string, category: ItemCategory): { success: boolean; newCoins: number; newGems: number } => {
    const items = category === 'furniture' ? inventory.furniture : inventory.clothing;
    const item = items.find(i => i.id === itemId);
    
    if (!item) {
      return { success: false, newCoins: inventory.coins, newGems: inventory.gems };
    }

    // Check if player has enough currency
    if (item.currency === 'coins' && inventory.coins < item.price) {
      setCurrentReaction({
        type: 'insufficient-coins',
        message: COLEGA_REACTIONS['insufficient-coins'][Math.floor(Math.random() * COLEGA_REACTIONS['insufficient-coins'].length)]
      });
      toast({
        title: "Moedinhas insuficientes! 💰",
        description: `Você precisa de ${item.price} moedas para comprar ${item.name}`,
        variant: "destructive",
      });
      return { success: false, newCoins: inventory.coins, newGems: inventory.gems };
    }

    if (item.currency === 'gems' && inventory.gems < item.price) {
      setCurrentReaction({
        type: 'insufficient-gems',
        message: COLEGA_REACTIONS['insufficient-gems'][Math.floor(Math.random() * COLEGA_REACTIONS['insufficient-gems'].length)]
      });
      toast({
        title: "Gemas insuficientes! 💎",
        description: `Você precisa de ${item.price} gemas para comprar ${item.name}`,
        variant: "destructive",
      });
      return { success: false, newCoins: inventory.coins, newGems: inventory.gems };
    }

    // Calculate new currency amounts
    const newCoins = item.currency === 'coins' ? inventory.coins - item.price : inventory.coins;
    const newGems = item.currency === 'gems' ? inventory.gems - item.price : inventory.gems;

    // Purchase successful
    setInventory(prev => ({
      ...prev,
      coins: newCoins,
      gems: newGems,
      [category]: prev[category].map(i => 
        i.id === itemId ? { ...i, isUnlocked: true } : i
      )
    }));

    // Set reaction based on item rarity and category
    const reactionKey = `${category}-${item.rarity}` as keyof typeof COLEGA_REACTIONS;
    const reactions = COLEGA_REACTIONS[reactionKey];
    setCurrentReaction({
      type: category,
      message: reactions[Math.floor(Math.random() * reactions.length)],
      item: item.name
    });

    toast({
      title: "Item comprado! ✨",
      description: `Você comprou ${item.name}!`,
    });

    return { success: true, newCoins, newGems };
  };

  // Equip clothing item
  const equipClothing = (itemId: string) => {
    const item = inventory.clothing.find(i => i.id === itemId);
    if (!item || !item.isUnlocked) return;

    const clothingType = item.type.split('-')[0] as keyof typeof inventory.equippedClothing;
    
    setInventory(prev => ({
      ...prev,
      clothing: prev.clothing.map(i => ({
        ...i,
        isEquipped: i.id === itemId ? true : (i.type.startsWith(clothingType) ? false : i.isEquipped)
      })),
      equippedClothing: {
        ...prev.equippedClothing,
        [clothingType]: item.type
      }
    }));
  };

  // Place furniture in house
  const placeFurniture = (itemId: string, position: { x: number; y: number }) => {
    const item = inventory.furniture.find(i => i.id === itemId);
    if (!item || !item.isUnlocked) return;

    setInventory(prev => ({
      ...prev,
      furniture: prev.furniture.map(i => 
        i.id === itemId ? { ...i, isPlaced: true, position } : i
      ),
      houseFurniture: [...prev.houseFurniture.filter(f => f.id !== itemId), { ...item, isPlaced: true, position }]
    }));
  };

  // Remove furniture from house
  const removeFurniture = (itemId: string) => {
    setInventory(prev => ({
      ...prev,
      furniture: prev.furniture.map(i => 
        i.id === itemId ? { ...i, isPlaced: false, position: undefined } : i
      ),
      houseFurniture: prev.houseFurniture.filter(f => f.id !== itemId)
    }));
  };

  // Set welcome reaction
  const setWelcomeReaction = (type: 'house' | 'closet') => {
    const reactionKey = `welcome-${type}` as keyof typeof COLEGA_REACTIONS;
    const reactions = COLEGA_REACTIONS[reactionKey];
    setCurrentReaction({
      type: `welcome-${type}` as any,
      message: reactions[Math.floor(Math.random() * reactions.length)]
    });
  };

  // Clear current reaction
  const clearReaction = () => {
    setCurrentReaction(null);
  };

  return {
    inventory,
    currentReaction,
    updateCurrency,
    purchaseItem,
    equipClothing,
    placeFurniture,
    removeFurniture,
    setWelcomeReaction,
    clearReaction,
  };
};