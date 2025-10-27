import { useGameLogic } from '@/hooks/useGameLogic';
import { TopBar } from '@/components/TopBar';
import { GameBoard } from '@/components/GameBoard';
import { CustomerArea } from '@/components/CustomerArea';
import { ColegaGatinho } from '@/components/ColegaGatinho';
import { Button } from '@/components/ui/button';
import { Home, Shirt } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Index = () => {
  const navigate = useNavigate();
  
  const [colegaMessage, setColegaMessage] = useState("Miau! Bem-vindo à fazenda mágica do Cat Cute! 🐾");
  const [showMessage, setShowMessage] = useState(true);

  const showColegaMessage = (message: string, duration = 3000) => {
    setColegaMessage(message);
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), duration);
  };

  const {
    gameState,
    dragOverTile,
    handleTileClick,
    handleTileDragStart,
    handleTileDragOver,
    handleTileDrop,
    fulfillOrder,
    handleSettingsClick,
  } = useGameLogic({ onColegaSay: showColegaMessage });

  return (
    <div className="h-screen game-gradient flex flex-col overflow-hidden relative">
      {/* Top Resources Bar */}
      <div className="flex-shrink-0">
        <TopBar 
          coins={gameState.coins}
          gems={gameState.gems}
          energy={gameState.energy}
          energyRegenTime={gameState.energyRegenTime}
          onSettingsClick={handleSettingsClick}
        />
      </div>
      
      {/* Game Board - Optimized positioning */}
      <div className="flex-1 flex items-start justify-center pt-4 px-2 min-h-0">
        <GameBoard
          board={gameState.board}
          selectedTile={gameState.selectedTile}
          dragOverTile={dragOverTile}
          onTileClick={handleTileClick}
          onTileDragStart={handleTileDragStart}
          onTileDragOver={handleTileDragOver}
          onTileDrop={handleTileDrop}
        />
      </div>
      
      {/* Customer Area - Fixed at bottom */}
      <div className="flex-shrink-0 pb-20">
        <CustomerArea 
          customers={gameState.customers}
          onFulfillOrder={fulfillOrder}
        />
      </div>
      
      {/* Colega Gatinho - Fixed position to avoid customer overlap */}
      <div className="absolute bottom-20 left-1 z-10">
        <ColegaGatinho 
          message={colegaMessage}
          showMessage={showMessage}
        />
      </div>
      
      {/* New Feature Buttons - Bottom Right */}
      <div className="absolute bottom-20 right-4 flex flex-col gap-2 z-10">
        <Button 
          onClick={() => navigate('/gatinho-house')}
          className="kawaii-button w-12 h-12 rounded-full p-0 shadow-kawaii"
          title="Casa do Gatinho"
        >
          <Home className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
};

export default Index;
