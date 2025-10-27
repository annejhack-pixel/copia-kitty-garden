import React, { useState, useCallback, useEffect } from 'react';
import { GameState, GameItem, Customer, ItemType } from '@/types/game';
import { FRUITS, EVOLUTION_CHAIN, ITEM_LEVELS, CUSTOMER_NAMES, POSSIBLE_REQUESTS } from '@/data/gameData';
import { toast } from 'sonner';

const BOARD_ROWS = 10;
const BOARD_COLS = 7;

const STORAGE_KEY = 'catcute-game-state-v1';

// Helper functions defined first
function createItem(type: ItemType, row: number, col: number): GameItem {
  return {
    id: `${type}-${row}-${col}-${Date.now()}`,
    type,
    level: ITEM_LEVELS[type],
    position: { row, col },
  };
}

function createRandomCustomer(): Customer {
  const name = CUSTOMER_NAMES[Math.floor(Math.random() * CUSTOMER_NAMES.length)];
  const request = POSSIBLE_REQUESTS[Math.floor(Math.random() * POSSIBLE_REQUESTS.length)];
  const level = ITEM_LEVELS[request];
  
  // Random avatar selection
  const avatars = ['customer1', 'customer-pink', 'customer-blue', 'customer-green'];
  const avatar = avatars[Math.floor(Math.random() * avatars.length)];
  
  const baseReward = Math.max(10, level * 15);
  const coins = baseReward + Math.floor(Math.random() * 20);
  const gems = Math.floor(level / 2) + (Math.random() < 0.3 ? 1 : 0);
  
  return {
    id: `customer-${Date.now()}-${Math.random()}`,
    name,
    avatar,
    request,
    reward: { coins, gems },
  };
}

const createUniqueCustomers = (count: number, existing: Customer[] = []): Customer[] => {
  const customers: Customer[] = [];
  const usedNames = new Set(existing.map(c => c.name));
  const usedRequests = new Set(existing.map(c => c.request));
  
  let attempts = 0;
  while (customers.length < count && attempts < 50) { // Prevent infinite loop
    const customer = createRandomCustomer();
    
    // Ensure unique names and requests
    if (!usedNames.has(customer.name) && !usedRequests.has(customer.request)) {
      customers.push(customer);
      usedNames.add(customer.name);
      usedRequests.add(customer.request);
    }
    attempts++;
  }
  
  // If we couldn't create enough unique customers, fill with random ones
  while (customers.length < count) {
    customers.push(createRandomCustomer());
  }
  
  return customers;
};

// Initialize game state
const initializeGameState = (): GameState => {
  const initialBoard = Array(7).fill(null).map(() => Array(7).fill(null));
  
  // Place specific basket types
  const basketA = createItem('basket', 5, 1);
  basketA.basketType = 'A'; // Generates orange and kiwi
  initialBoard[5][1] = basketA;
  
  const basketB = createItem('basket', 5, 3);
  basketB.basketType = 'B'; // Generates grapes and banana
  initialBoard[5][3] = basketB;
  
  const basketC = createItem('basket', 5, 5);
  basketC.basketType = 'C'; // Generates strawberry and apple
  initialBoard[5][5] = basketC;

  return {
    board: initialBoard,
    coins: 100,
    gems: 5,
    customers: createUniqueCustomers(3),
    selectedTile: null,
    energy: 100,
    energyRegenTime: 30,
    lastSaveTimestamp: Date.now(),
  };
};

interface UseGameLogicOptions {
  onColegaSay?: (message: string, duration?: number) => void;
}

export const useGameLogic = (options?: UseGameLogicOptions) => {
  const [gameState, setGameState] = useState<GameState>(initializeGameState);

  const [dragOverTile, setDragOverTile] = useState<{ row: number; col: number } | null>(null);

  // Load saved game state on mount and calculate offline energy regeneration
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as GameState;
        const now = Date.now();

        // Migration: if there's no timestamp (state from before this feature), grant full energy once
        if (!parsed.lastSaveTimestamp) {
          console.log('🔋 ENERGIA - Migração: sem timestamp salvo, concedendo energia cheia na primeira carga.');
          setGameState(prev => ({
            ...prev,
            ...parsed,
            energy: 100,
            energyRegenTime: 30,
            lastSaveTimestamp: now,
          }));
          return;
        }

        const lastSave = parsed.lastSaveTimestamp || now;
        const secondsElapsed = Math.floor((now - lastSave) / 1000);
        
        // Calculate energy regeneration (1 energy per 30 seconds)
        const energyToAdd = Math.floor(secondsElapsed / 30);
        const newEnergy = Math.min(100, (parsed.energy || 0) + energyToAdd);
        
        // Calculate remaining time for next energy point
        const remainingSeconds = secondsElapsed % 30;
        const newRegenTime = 30 - remainingSeconds;
        
        // Debug logs
        console.log('🔋 ENERGIA - Debug ao carregar jogo:', {
          energiaSalva: parsed.energy,
          timestampSalvo: new Date(lastSave).toLocaleString(),
          timestampAgora: new Date(now).toLocaleString(),
          segundosPassados: secondsElapsed,
          minutosPassados: (secondsElapsed / 60).toFixed(1),
          energiaParaAdicionar: energyToAdd,
          energiaFinal: newEnergy
        });
        
        setGameState(prev => ({ 
          ...prev, 
          ...parsed, 
          energy: newEnergy,
          energyRegenTime: newRegenTime,
          lastSaveTimestamp: now
        }));
      } catch (e) {
        console.error('Failed to load saved game:', e);
      }
    }
  }, []);

  // Persist game state with timestamp
  useEffect(() => {
    try {
      const stateToSave = {
        ...gameState,
        lastSaveTimestamp: Date.now()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.error('Failed to save game:', e);
    }
  }, [gameState]);

  // Energy regeneration effect
  useEffect(() => {
    const interval = setInterval(() => {
      setGameState(prev => {
        if (prev.energyRegenTime <= 1) {
          // Time to regenerate energy
          return {
            ...prev,
            energy: Math.min(100, prev.energy + 1),
            energyRegenTime: 30 // Reset timer
          };
        } else {
          // Decrease timer
          return {
            ...prev,
            energyRegenTime: prev.energyRegenTime - 1
          };
        }
      });
    }, 1000); // Every 1 second

    return () => clearInterval(interval);
  }, []);


  const generateFruit = useCallback((row: number, col: number) => {
    setGameState(prev => {
      // Check if there's enough energy
      if (prev.energy < 1) {
        options?.onColegaSay?.('Sem energia! Aguarde para recarregar ⚡');
        return prev;
      }

      const newBoard = [...prev.board];
      const generator = newBoard[row][col];
      
      if (!generator || generator.type !== 'basket') {
        return prev;
      }

      // Find next available position sequentially
      let targetRow = 0;
      let targetCol = 0;
      let found = false;

      for (let r = 0; r < 7 && !found; r++) {
        for (let c = 0; c < 7 && !found; c++) {
          if (!newBoard[r][c]) {
            targetRow = r;
            targetCol = c;
            found = true;
          }
        }
      }

      if (!found) {
        options?.onColegaSay?.('Tabuleiro cheio! Libere algumas casas! 😿');
        return prev; // No empty spaces
      }

      // Generate fruit based on basket type
      let fruitTypes: string[];
      switch (generator.basketType) {
        case 'A':
          fruitTypes = ['orange', 'kiwi'];
          break;
        case 'B':
          fruitTypes = ['grapes', 'banana'];
          break;
        case 'C':
          fruitTypes = ['strawberry', 'apple'];
          break;
        default:
          fruitTypes = ['apple', 'orange'];
      }

      const randomFruit = fruitTypes[Math.floor(Math.random() * fruitTypes.length)];
      const newFruit = createItem(randomFruit as any, targetRow, targetCol);
      newBoard[targetRow][targetCol] = newFruit;

      options?.onColegaSay?.(`${getItemDisplayName(randomFruit)} apareceu! 🎉`);

      return {
        ...prev,
        board: newBoard,
        energy: prev.energy - 1, // Consume 1 energy
      };
    });
  }, [options]);

  const handleTileClick = useCallback((row: number, col: number) => {
    const item = gameState.board[row][col];
    
    if (!item) {
      setGameState(prev => ({ ...prev, selectedTile: null }));
      return;
    }
    
    // If clicking on basket, generate fruit
    if (item.type === 'basket') {
      generateFruit(row, col);
      return;
    }
    
    // Say the item name when clicking on it
    options?.onColegaSay?.(`Isso é ${getItemDisplayName(item.type)}! 😺`);
    
    // Select tile for merging
    setGameState(prev => ({ ...prev, selectedTile: { row, col } }));
  }, [gameState.board, generateFruit, options]);

  const attemptMerge = useCallback((fromRow: number, fromCol: number, toRow: number, toCol: number) => {
    const fromItem = gameState.board[fromRow][fromCol];
    const toItem = gameState.board[toRow][toCol];
    
    if (!fromItem) return false;
    
    // If target is empty, just move
    if (!toItem) {
      setGameState(prev => {
        const newBoard = prev.board.map(r => [...r]);
        newBoard[toRow][toCol] = { ...fromItem, position: { row: toRow, col: toCol } };
        newBoard[fromRow][fromCol] = null;
        return { ...prev, board: newBoard, selectedTile: null };
      });
      return true;
    }
    
    // If same type, try to merge
    if (fromItem.type === toItem.type && EVOLUTION_CHAIN[fromItem.type]) {
      const evolution = EVOLUTION_CHAIN[fromItem.type];
      
      setGameState(prev => {
        const newBoard = prev.board.map(r => [...r]);
        // Remove both items and create evolved item
        newBoard[fromRow][fromCol] = null;
        newBoard[toRow][toCol] = createItem(evolution.nextLevel, toRow, toCol);
        
        options?.onColegaSay?.(`Fusão! ${getItemDisplayName(evolution.nextLevel)} criado! ✨`);
        
        return { ...prev, board: newBoard, selectedTile: null };
      });
      return true;
    }
    
    // If different types, swap positions
    setGameState(prev => {
      const newBoard = prev.board.map(r => [...r]);
      newBoard[fromRow][fromCol] = { ...toItem, position: { row: fromRow, col: fromCol } };
      newBoard[toRow][toCol] = { ...fromItem, position: { row: toRow, col: toCol } };
      
      return { ...prev, board: newBoard, selectedTile: null };
    });
    return true;
  }, [gameState.board, options]);

  const handleTileDragStart = useCallback((row: number, col: number) => {
    setGameState(prev => ({ ...prev, selectedTile: { row, col } }));
  }, []);

  const handleTileDragOver = useCallback((row: number, col: number) => {
    setDragOverTile({ row, col });
  }, []);

  const handleTileDrop = useCallback((row: number, col: number) => {
    setDragOverTile(null);
    
    if (gameState.selectedTile) {
      attemptMerge(gameState.selectedTile.row, gameState.selectedTile.col, row, col);
    }
  }, [gameState.selectedTile, attemptMerge]);

  const fulfillOrder = useCallback((customerId: string) => {
    const customer = gameState.customers.find(c => c.id === customerId);
    if (!customer) return;
    
    // Check if we have the requested item
    let hasItem = false;
    
    setGameState(prev => {
      // Find and remove the requested item from board
      const newBoard = prev.board.map(r => [...r]);
      
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if (newBoard[r][c]?.type === customer.request) {
            newBoard[r][c] = null;
            hasItem = true;
            break;
          }
        }
        if (hasItem) break;
      }
      
      if (!hasItem) {
        toast.error(`Você não tem ${getItemDisplayName(customer.request)}! 😿`);
        return prev;
      }
      
      // Remove customer and add rewards
      const newCustomers = prev.customers.filter(c => c.id !== customerId);
      
       // Always maintain 3 unique customers
       if (newCustomers.length < 3) {
         const newUniqueCustomers = createUniqueCustomers(3 - newCustomers.length, newCustomers);
         newCustomers.push(...newUniqueCustomers);
       }
      
      toast.success(`${customer.name} ficou feliz! +${customer.reward.coins} moedas, +${customer.reward.gems} gemas! 😸`);
      
      return {
        ...prev,
        board: newBoard,
        customers: newCustomers,
        coins: prev.coins + customer.reward.coins,
        gems: prev.gems + customer.reward.gems,
      };
    });
  }, [gameState.customers]);

  const handleSettingsClick = useCallback(() => {
    toast.info('Configurações em breve! 🔧');
  }, []);

  // Currency update functions for inventory integration
  const updateCoins = useCallback((newCoins: number) => {
    setGameState(prev => ({ ...prev, coins: newCoins }));
  }, []);

  const updateGems = useCallback((newGems: number) => {
    setGameState(prev => ({ ...prev, gems: newGems }));
  }, []);

  const updateCurrency = useCallback((newCoins: number, newGems: number) => {
    setGameState(prev => ({ ...prev, coins: newCoins, gems: newGems }));
  }, []);

  return {
    gameState,
    dragOverTile,
    handleTileClick,
    handleTileDragStart,
    handleTileDragOver,
    handleTileDrop,
    fulfillOrder,
    handleSettingsClick,
    updateCoins,
    updateGems,
    updateCurrency,
  };
};

function getItemDisplayName(itemType: string): string {
  const displayNames: Record<string, string> = {
    'apple': 'Maçã',
    'orange': 'Laranja',
    'grapes': 'Uva',
    'strawberry': 'Morango',
    'banana': 'Banana',
    'kiwi': 'Kiwi',
    'tree-apple': 'Árvore de Maçã',
    'tree-orange': 'Árvore de Laranja',
    'tree-grapes': 'Árvore de Uva',
    'tree-strawberry': 'Árvore de Morango',
    'tree-banana': 'Árvore de Banana',
    'tree-kiwi': 'Árvore de Kiwi',
    'juice-apple': 'Suco de Maçã',
    'juice-orange': 'Suco de Laranja',
    'juice-grapes': 'Suco de Uva',
    'juice-strawberry': 'Suco de Morango',
    'juice-banana': 'Suco de Banana',
    'juice-kiwi': 'Suco de Kiwi',
    'pie-apple': 'Torta de Maçã',
    'pie-orange': 'Torta de Laranja',
    'pie-grapes': 'Torta de Uva',
    'pie-strawberry': 'Torta de Morango',
    'pie-banana': 'Torta de Banana',
    'pie-kiwi': 'Torta de Kiwi',
    'cake-apple': 'Bolo de Maçã',
    'cake-orange': 'Bolo de Laranja',
    'cake-grapes': 'Bolo de Uva',
    'cake-strawberry': 'Bolo de Morango',
    'cake-banana': 'Bolo de Banana',
    'cake-kiwi': 'Bolo de Kiwi',
    'mixed-basket': 'Cesta Mista',
    'special-banquet': 'Banquete Especial',
  };
  
  return displayNames[itemType] || itemType;
}