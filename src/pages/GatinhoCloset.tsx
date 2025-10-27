import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Shirt } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ColegaGatinho } from '@/components/ColegaGatinho';
import { useInventory } from '@/hooks/useInventory';
import { useGameLogic } from '@/hooks/useGameLogic';
import { ShopItem } from '@/types/inventory';
import colegaImg from '@/assets/colega-gatinho.png';

const GatinhoCloset = () => {
  const navigate = useNavigate();
  const { gameState } = useGameLogic();
  const { inventory, currentReaction, updateCurrency, purchaseItem, equipClothing, setWelcomeReaction, clearReaction } = useInventory();
  const [showShop, setShowShop] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'hat' | 'glasses' | 'bow' | 'scarf' | 'collar'>('hat');

  // Sync currency with game state
  useEffect(() => {
    updateCurrency(gameState.coins, gameState.gems);
  }, [gameState.coins, gameState.gems, updateCurrency]);

  // Show welcome message on mount
  useEffect(() => {
    setWelcomeReaction('closet');
    const timer = setTimeout(() => clearReaction(), 4000);
    return () => clearTimeout(timer);
  }, [setWelcomeReaction, clearReaction]);

  const handlePurchase = (itemId: string) => {
    purchaseItem(itemId, 'clothing');
    // TODO: Update game state with new currency values
  };

  const handleEquip = (itemId: string) => {
    equipClothing(itemId);
  };

  const getCategoryItems = (category: string) => {
    return inventory.clothing.filter(item => item.type.startsWith(category));
  };

  const getEquippedItem = (category: string) => {
    return inventory.clothing.find(item => 
      item.type.startsWith(category) && item.isEquipped
    );
  };

  const categories = [
    { id: 'hat', name: 'Chapéus', icon: '🎩' },
    { id: 'glasses', name: 'Óculos', icon: '👓' },
    { id: 'bow', name: 'Laços', icon: '🎀' },
    { id: 'scarf', name: 'Cachecóis', icon: '🧣' },
    { id: 'collar', name: 'Coleiras', icon: '📿' },
  ];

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
            <Shirt className="w-5 h-5" />
            <span className="font-bold text-lg">Armário do Gatinho</span>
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

      {/* Main Content */}
      <div className="flex-1 flex px-4 pb-4 min-h-0">
        {/* Gatinho Preview */}
        <div className="w-80 bg-white/90 backdrop-blur-sm rounded-2xl shadow-kawaii p-4 mr-4 flex flex-col">
          <h3 className="text-lg font-bold mb-4 text-center text-primary">👗 Preview</h3>
          
          {/* Gatinho Avatar with equipped items */}
          <div className="flex-1 flex items-center justify-center relative">
            <div className="w-48 h-48 bg-kawaii-pink/20 rounded-full flex items-center justify-center relative border-4 border-kawaii-pink/30">
              {/* Base Gatinho */}
              <img 
                src={colegaImg}
                alt="Colega Gatinho"
                className="w-40 h-40 object-cover rounded-full"
              />
              
              {/* Equipped items display */}
              {getEquippedItem('hat') && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-3xl">
                  🎩
                </div>
              )}
              {getEquippedItem('glasses') && (
                <div className="absolute top-16 left-1/2 transform -translate-x-1/2 text-3xl">
                  👓
                </div>
              )}
              {getEquippedItem('bow') && (
                <div className="absolute top-8 right-12 text-2xl">
                  🎀
                </div>
              )}
              {getEquippedItem('scarf') && (
                <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-3xl">
                  🧣
                </div>
              )}
              {getEquippedItem('collar') && (
                <div className="absolute top-24 left-1/2 transform -translate-x-1/2 text-2xl">
                  📿
                </div>
              )}
            </div>
          </div>

          {/* Currently Equipped */}
          <div className="mt-4">
            <h4 className="font-bold text-sm text-primary mb-2">Equipado:</h4>
            <div className="space-y-1 text-xs">
              {categories.map(category => {
                const equipped = getEquippedItem(category.id);
                return (
                  <div key={category.id} className="flex justify-between">
                    <span>{category.name}:</span>
                    <span className="text-muted-foreground">
                      {equipped ? equipped.name : 'Nenhum'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Closet Content */}
        <div className="flex-1 bg-white/90 backdrop-blur-sm rounded-2xl shadow-kawaii p-4 flex flex-col">
          {/* Toggle Buttons */}
          <div className="flex gap-2 mb-4">
            <Button
              variant={!showShop ? "default" : "outline"}
              onClick={() => setShowShop(false)}
              className="flex-1 kawaii-button"
            >
              👗 Meu Armário
            </Button>
            <Button
              variant={showShop ? "default" : "outline"}
              onClick={() => setShowShop(true)}
              className="flex-1 kawaii-button"
            >
              <ShoppingCart className="w-4 h-4 mr-1" />
              Loja
            </Button>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-1 mb-4 overflow-x-auto">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id as any)}
                className="kawaii-button text-xs whitespace-nowrap"
                size="sm"
              >
                {category.icon} {category.name}
              </Button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {!showShop ? (
              // My Closet
              <div className="grid grid-cols-2 gap-2">
                {getCategoryItems(selectedCategory).filter(item => item.isUnlocked).map((item) => (
                  <div
                    key={item.id}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      item.isEquipped
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-white hover:border-primary/50'
                    }`}
                    onClick={() => handleEquip(item.id)}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-1">
                        {selectedCategory === 'hat' && '🎩'}
                        {selectedCategory === 'glasses' && '👓'}
                        {selectedCategory === 'bow' && '🎀'}
                        {selectedCategory === 'scarf' && '🧣'}
                        {selectedCategory === 'collar' && '📿'}
                        {item.rarity === 'magic' && '✨'}
                      </div>
                      <p className="font-medium text-xs">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                      {item.isEquipped && (
                        <div className="text-xs text-primary font-bold mt-1">✓ Equipado</div>
                      )}
                    </div>
                  </div>
                ))}
                {getCategoryItems(selectedCategory).filter(item => item.isUnlocked).length === 0 && (
                  <div className="col-span-2 text-center py-8 text-muted-foreground">
                    <p className="text-sm">Nenhum item nesta categoria.</p>
                    <p className="text-xs">Compre alguns na loja! 🛒</p>
                  </div>
                )}
              </div>
            ) : (
              // Shop
              <div className="grid grid-cols-2 gap-2">
                {getCategoryItems(selectedCategory).filter(item => !item.isUnlocked).map((item) => (
                  <div key={item.id} className="p-3 rounded-lg border-2 border-border bg-white">
                    <div className="text-center">
                      <div className="text-2xl mb-1 opacity-30">
                        {selectedCategory === 'hat' && '🎩'}
                        {selectedCategory === 'glasses' && '👓'}
                        {selectedCategory === 'bow' && '🎀'}
                        {selectedCategory === 'scarf' && '🧣'}
                        {selectedCategory === 'collar' && '📿'}
                        {item.rarity === 'magic' && '✨'}
                      </div>
                      <p className="font-medium text-xs flex items-center justify-center gap-1">
                        🔒 {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground mb-2">{item.description}</p>
                      <div className="text-xs font-bold mb-2">
                        {item.price} {item.currency === 'coins' ? '🪙' : '💎'}
                      </div>
                      <Button
                        size="sm"
                        onClick={() => handlePurchase(item.id)}
                        className="kawaii-button text-xs w-full"
                        disabled={
                          (item.currency === 'coins' && inventory.coins < item.price) ||
                          (item.currency === 'gems' && inventory.gems < item.price)
                        }
                      >
                        Comprar
                      </Button>
                    </div>
                  </div>
                ))}
                {getCategoryItems(selectedCategory).filter(item => !item.isUnlocked).length === 0 && (
                  <div className="col-span-2 text-center py-8 text-muted-foreground">
                    <p className="text-sm">Todos os itens já foram comprados! 🎉</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Colega Gatinho */}
      <div className="absolute bottom-4 left-4 z-10">
        <ColegaGatinho 
          message={currentReaction?.message || "Miau! Qual roupinha vamos escolher hoje? 👗"}
          showMessage={!!currentReaction}
        />
      </div>
    </div>
  );
};

export default GatinhoCloset;