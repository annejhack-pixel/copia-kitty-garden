import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ColegaGatinho } from '@/components/ColegaGatinho';
import { useInventory } from '@/hooks/useInventory';
import { useGameLogic } from '@/hooks/useGameLogic';
import { ShopItem } from '@/types/inventory';
import salaKawaiiImg from '@/assets/sala-kawaii-full.png';

const GatinhoHouse = () => {
  const navigate = useNavigate();
  const { gameState, updateCurrency: updateGameCurrency } = useGameLogic();
  const { inventory, currentReaction, updateCurrency, purchaseItem, placeFurniture, removeFurniture, setWelcomeReaction, clearReaction } = useInventory();
  const [selectedFurnitureSpot, setSelectedFurnitureSpot] = useState<string | null>(null);

  // Sync currency with game state
  useEffect(() => {
    updateCurrency(gameState.coins, gameState.gems);
  }, [gameState.coins, gameState.gems, updateCurrency]);

  // Show welcome message on mount
  useEffect(() => {
    setWelcomeReaction('house');
    const timer = setTimeout(() => clearReaction(), 4000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePurchase = (itemId: string) => {
    const result = purchaseItem(itemId, 'furniture');
    if (result.success) {
      // Update game state currency
      updateGameCurrency(result.newCoins, result.newGems);
      
      if (selectedFurnitureSpot) {
        // Place furniture automatically after purchase
        placeFurniture(itemId, { x: 0, y: 0 }); // Position doesn't matter for our visual system
        setSelectedFurnitureSpot(null);
      }
    }
  };

  // Define furniture spots with their icons and filters
  const furnitureSpots = [
    { id: 'tv', label: 'TV', icon: '📺', filter: (id: string) => id.startsWith('tv-') },
    { id: 'hanger', label: 'Cabideiro', icon: '👔', filter: (id: string) => id.startsWith('hanger-') },
    { id: 'frame', label: 'Quadros', icon: '🖼️', filter: (id: string) => id.startsWith('frame-') },
    { id: 'rug', label: 'Tapete', icon: '🟣', filter: (id: string) => id.startsWith('rug-') },
    { id: 'sofa', label: 'Sofá', icon: '🛋️', filter: (id: string) => id.startsWith('sofa-') },
    { id: 'table', label: 'Mesa', icon: '🪑', filter: (id: string) => id.startsWith('table-') },
    { id: 'radio', label: 'Rádio', icon: '📻', filter: (id: string) => id.startsWith('radio-') },
  ];

  const getPlacedItemForSpot = (spotId: string) => {
    const spot = furnitureSpots.find(s => s.id === spotId);
    if (!spot) return null;
    return inventory.houseFurniture.find(item => spot.filter(item.id));
  };

  const getAvailableItemsForSpot = (spotId: string) => {
    const spot = furnitureSpots.find(s => s.id === spotId);
    if (!spot) return [];
    return inventory.furniture.filter(item => !item.isUnlocked && spot.filter(item.id));
  };

  const hasUnlockedItemForSpot = (spotId: string) => {
    const spot = furnitureSpots.find(s => s.id === spotId);
    if (!spot) return false;
    return inventory.furniture.some(item => item.isUnlocked && spot.filter(item.id));
  };

  return (
    <div className="h-screen game-gradient flex flex-col overflow-hidden relative">
      {/* Top Bar */}
      <div className="p-2 flex-shrink-0">
        <div className="flex justify-between items-center bg-white/80 backdrop-blur-sm rounded-2xl p-3 shadow-kawaii">
          <Button
            variant="outline"
            onClick={() => navigate('/game')}
            className="kawaii-button flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
          
          <div className="flex items-center gap-2">
            <Home className="w-5 h-5" />
            <span className="font-bold text-lg">Casa do Gatinho</span>
          </div>
          
          <div className="flex gap-2 items-center text-sm font-bold">
            <div className="resource-coin flex items-center gap-1 px-3 py-2 rounded-full">
              <span>🪙</span>
              <span>{inventory.coins}</span>
            </div>
            <div className="resource-gem flex items-center gap-1 px-3 py-2 rounded-full">
              <span>💎</span>
              <span>{inventory.gems}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Split Screen */}
      <div className="flex-1 flex flex-col px-4 pb-4 gap-3 min-h-0">
        {/* Shop Area - Top Half - Always visible */}
        <div className="h-1/2 bg-white/90 backdrop-blur-sm rounded-2xl shadow-kawaii p-4 overflow-y-auto">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-bold text-primary">
              🛒 Loja {selectedFurnitureSpot && `- ${furnitureSpots.find(s => s.id === selectedFurnitureSpot)?.label}`}
            </h3>
          </div>
          
          {selectedFurnitureSpot ? (
            <div className="grid grid-cols-2 gap-2">
              {getAvailableItemsForSpot(selectedFurnitureSpot).map((item) => (
                <div key={item.id} className="p-3 rounded-lg border-2 border-border bg-white">
                  <div className="text-center mb-2">
                    <span className="text-3xl opacity-30">
                      {furnitureSpots.find(s => s.id === selectedFurnitureSpot)?.icon}
                    </span>
                  </div>
                  <p className="font-medium text-sm text-center mb-1">🔒 {item.name}</p>
                  <p className="text-xs text-muted-foreground text-center mb-2">{item.description}</p>
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <span className="text-sm font-bold">
                      {item.price} {item.currency === 'coins' ? '🪙' : '💎'}
                    </span>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handlePurchase(item.id)}
                    className="kawaii-button w-full text-xs"
                    disabled={
                      (item.currency === 'coins' && inventory.coins < item.price) ||
                      (item.currency === 'gems' && inventory.gems < item.price)
                    }
                  >
                    Comprar
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-8">
              <p className="mb-2">👆 Clique nos itens da sala para comprar móveis!</p>
              <p className="text-sm">Toque nos cadeados 🔒 abaixo</p>
            </div>
          )}
        </div>
        
        {/* Room Visual - Bottom Half */}
        <div className="flex-1 bg-white/90 backdrop-blur-sm rounded-2xl shadow-kawaii overflow-hidden relative">
          {/* Background Image */}
          <img 
            src={salaKawaiiImg} 
            alt="Sala Kawaii" 
            className="w-full h-full object-cover"
          />
          
          {/* Clickable Furniture Hotspots */}
          <div className="absolute inset-0">
            {/* TV - Top Left */}
            <button
              onClick={() => setSelectedFurnitureSpot('tv')}
              className="absolute top-[5%] left-[15%] w-[25%] h-[20%] bg-transparent hover:bg-white/20 border-2 border-transparent hover:border-kawaii-pink/50 rounded-lg transition-all flex items-center justify-center"
              title="TV"
            >
              {!hasUnlockedItemForSpot('tv') && (
                <span className="text-4xl">🔒</span>
              )}
            </button>
            
            {/* Frames - Top Center */}
            <button
              onClick={() => setSelectedFurnitureSpot('frame')}
              className="absolute top-[5%] left-[45%] w-[15%] h-[15%] bg-transparent hover:bg-white/20 border-2 border-transparent hover:border-kawaii-pink/50 rounded-lg transition-all flex items-center justify-center"
              title="Quadros"
            >
              {!hasUnlockedItemForSpot('frame') && (
                <span className="text-3xl">🔒</span>
              )}
            </button>
            
            {/* Hanger - Top Right */}
            <button
              onClick={() => setSelectedFurnitureSpot('hanger')}
              className="absolute top-[15%] right-[15%] w-[15%] h-[25%] bg-transparent hover:bg-white/20 border-2 border-transparent hover:border-kawaii-pink/50 rounded-lg transition-all flex items-center justify-center"
              title="Cabideiro"
            >
              {!hasUnlockedItemForSpot('hanger') && (
                <span className="text-3xl">🔒</span>
              )}
            </button>
            
            {/* Radio - Right Side */}
            <button
              onClick={() => setSelectedFurnitureSpot('radio')}
              className="absolute top-[40%] right-[10%] w-[15%] h-[20%] bg-transparent hover:bg-white/20 border-2 border-transparent hover:border-kawaii-pink/50 rounded-lg transition-all flex items-center justify-center"
              title="Rádio"
            >
              {!hasUnlockedItemForSpot('radio') && (
                <span className="text-3xl">🔒</span>
              )}
            </button>
            
            {/* Sofa - Center Left */}
            <button
              onClick={() => setSelectedFurnitureSpot('sofa')}
              className="absolute top-[45%] left-[10%] w-[35%] h-[30%] bg-transparent hover:bg-white/20 border-2 border-transparent hover:border-kawaii-pink/50 rounded-lg transition-all flex items-center justify-center"
              title="Sofá"
            >
              {!hasUnlockedItemForSpot('sofa') && (
                <span className="text-4xl">🔒</span>
              )}
            </button>
            
            {/* Table - Center */}
            <button
              onClick={() => setSelectedFurnitureSpot('table')}
              className="absolute top-[60%] left-[35%] w-[30%] h-[25%] bg-transparent hover:bg-white/20 border-2 border-transparent hover:border-kawaii-pink/50 rounded-lg transition-all flex items-center justify-center"
              title="Mesa"
            >
              {!hasUnlockedItemForSpot('table') && (
                <span className="text-3xl">🔒</span>
              )}
            </button>
            
            {/* Rug - Under Table */}
            <button
              onClick={() => setSelectedFurnitureSpot('rug')}
              className="absolute top-[70%] left-[30%] w-[40%] h-[20%] bg-transparent hover:bg-white/20 border-2 border-transparent hover:border-kawaii-pink/50 rounded-lg transition-all flex items-center justify-center"
              title="Tapete"
            >
              {!hasUnlockedItemForSpot('rug') && (
                <span className="text-3xl">🔒</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Colega Gatinho */}
      <div className="absolute bottom-4 left-4 z-10">
        <ColegaGatinho 
          message={currentReaction?.message || "Miau! Bem-vindo à minha casinha! 🏠"}
          showMessage={!!currentReaction}
        />
      </div>
    </div>
  );
};

export default GatinhoHouse;