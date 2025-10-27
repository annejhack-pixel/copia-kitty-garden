import { GameItem } from '@/types/game';
import { cn } from '@/lib/utils';

// Import game item images
import appleImg from '@/assets/apple.png';
import orangeImg from '@/assets/orange.png';
import grapesImg from '@/assets/grapes.png';
import strawberryImg from '@/assets/strawberry.png';
import bananaImg from '@/assets/banana.png';
import kiwiImg from '@/assets/kiwi.png';
import basketImg from '@/assets/basket.png';
import pouchImg from '@/assets/pouch.png';

// Import tree images
import treeAppleImg from '@/assets/tree-apple.png';
import treeOrangeImg from '@/assets/tree-orange.png';
import treeGrapesImg from '@/assets/tree-grapes.png';
import treeStrawberryImg from '@/assets/tree-strawberry.png';
import treeBananaImg from '@/assets/tree-banana.png';
import treeKiwiImg from '@/assets/tree-kiwi.png';

// Import juice images
import juiceAppleImg from '@/assets/juice-apple.png';
import juiceOrangeImg from '@/assets/juice-orange.png';
import juiceGrapesImg from '@/assets/juice-grapes.png';
import juiceStrawberryImg from '@/assets/juice-strawberry.png';
import juiceBananaImg from '@/assets/juice-banana.png';
import juiceKiwiImg from '@/assets/juice-kiwi.png';

// Import pie images
import pieAppleImg from '@/assets/pie-apple.png';
import pieOrangeImg from '@/assets/pie-orange.png';
import pieGrapesImg from '@/assets/pie-grapes.png';
import pieStrawberryImg from '@/assets/pie-strawberry.png';
import pieBananaImg from '@/assets/pie-banana.png';
import pieKiwiImg from '@/assets/pie-kiwi.png';

// Import cake images
import cakeAppleImg from '@/assets/cake-apple.png';
import cakeOrangeImg from '@/assets/cake-orange.png';
import cakeGrapesImg from '@/assets/cake-grapes.png';
import cakeStrawberryImg from '@/assets/cake-strawberry.png';
import cakeBananaImg from '@/assets/cake-banana.png';
import cakeKiwiImg from '@/assets/cake-kiwi.png';

const itemImages: Record<string, string> = {
  'apple': appleImg,
  'orange': orangeImg,
  'grapes': grapesImg,
  'strawberry': strawberryImg,
  'banana': bananaImg,
  'kiwi': kiwiImg,
  'basket': basketImg,
  'pouch': pouchImg,
  // Tree images
  'tree-apple': treeAppleImg,
  'tree-orange': treeOrangeImg,
  'tree-grapes': treeGrapesImg,
  'tree-strawberry': treeStrawberryImg,
  'tree-banana': treeBananaImg,
  'tree-kiwi': treeKiwiImg,
  // Juice images
  'juice-apple': juiceAppleImg,
  'juice-orange': juiceOrangeImg,
  'juice-grapes': juiceGrapesImg,
  'juice-strawberry': juiceStrawberryImg,
  'juice-banana': juiceBananaImg,
  'juice-kiwi': juiceKiwiImg,
  // Pie images
  'pie-apple': pieAppleImg,
  'pie-orange': pieOrangeImg,
  'pie-grapes': pieGrapesImg,
  'pie-strawberry': pieStrawberryImg,
  'pie-banana': pieBananaImg,
  'pie-kiwi': pieKiwiImg,
  // Cake images
  'cake-apple': cakeAppleImg,
  'cake-orange': cakeOrangeImg,
  'cake-grapes': cakeGrapesImg,
  'cake-strawberry': cakeStrawberryImg,
  'cake-banana': cakeBananaImg,
  'cake-kiwi': cakeKiwiImg,
};

interface GameTileProps {
  item: GameItem | null;
  isSelected: boolean;
  isDragOver: boolean;
  onTileClick: () => void;
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
}

export const GameTile = ({
  item,
  isSelected,
  isDragOver,
  onTileClick,
  onDragStart,
  onDragOver,
  onDrop,
  onTouchStart,
  onTouchMove,
  onTouchEnd
}: GameTileProps) => {
  // Get background color based on item type
  const getBackgroundClass = () => {
    if (!item) return "bg-gray-100/50 border border-gray-200/30";
    
    if (item.type === 'basket') {
      switch (item.basketType) {
        case 'A': return "bg-orange-100 border-2 border-orange-300 shadow-lg"; // Orange & Kiwi
        case 'B': return "bg-purple-100 border-2 border-purple-300 shadow-lg"; // Grapes & Banana
        case 'C': return "bg-pink-100 border-2 border-pink-300 shadow-lg";     // Strawberry & Apple
        default: return "bg-red-100 border-2 border-red-300 shadow-lg";
      }
    }
    
    return "bg-gradient-to-br from-white/80 to-gray-50/80 border border-gray-200/50";
  };

  return (
    <div
      className={cn(
        "game-tile w-12 h-12 rounded-xl flex items-center justify-center cursor-pointer relative transition-all duration-200",
        "active:scale-95 select-none",
        getBackgroundClass(),
        isSelected && "ring-4 ring-kawaii-pink shadow-sparkle",
        isDragOver && "bg-kawaii-mint/30 scale-105",
        item && "hover:scale-105"
      )}
      onClick={onTileClick}
      onDragOver={onDragOver}
      onDrop={onDrop}
      style={{ touchAction: 'manipulation' }}
    >
      {item && (
        <div
          draggable={true}
          onDragStart={onDragStart}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className="w-10 h-10 flex items-center justify-center kawaii-bounce cursor-grab active:cursor-grabbing select-none touch-manipulation"
          style={{ touchAction: 'none' }}
        >
          {itemImages[item.type] ? (
            <img 
              src={itemImages[item.type]} 
              alt={item.type}
              className="w-8 h-8 object-contain kawaii-sparkle pointer-events-none"
            />
          ) : (
            // Fallback for evolved items (trees, juices, pies, cakes)
            <div className="w-8 h-8 rounded-full bg-gradient-kawaii flex items-center justify-center text-xs font-bold text-white">
              {/* Different trees for each fruit type */}
              {item.type === 'tree-apple' && '🍎🌳'}
              {item.type === 'tree-orange' && '🍊🌳'}
              {item.type === 'tree-grapes' && '🍇🌳'}
              {item.type === 'tree-strawberry' && '🍓🌳'}
              {item.type === 'tree-banana' && '🍌🌳'}
              {item.type === 'tree-kiwi' && '🥝🌳'}
              {/* Juices with fruit colors */}
              {item.type === 'juice-apple' && '🍎🧃'}
              {item.type === 'juice-orange' && '🍊🧃'}
              {item.type === 'juice-grapes' && '🍇🧃'}
              {item.type === 'juice-strawberry' && '🍓🧃'}
              {item.type === 'juice-banana' && '🍌🧃'}
              {item.type === 'juice-kiwi' && '🥝🧃'}
              {/* Pies with fruit indicator */}
              {item.type === 'pie-apple' && '🍎🥧'}
              {item.type === 'pie-orange' && '🍊🥧'}
              {item.type === 'pie-grapes' && '🍇🥧'}
              {item.type === 'pie-strawberry' && '🍓🥧'}
              {item.type === 'pie-banana' && '🍌🥧'}
              {item.type === 'pie-kiwi' && '🥝🥧'}
              {/* Cakes with fruit indicator */}
              {item.type === 'cake-apple' && '🍎🎂'}
              {item.type === 'cake-orange' && '🍊🎂'}
              {item.type === 'cake-grapes' && '🍇🎂'}
              {item.type === 'cake-strawberry' && '🍓🎂'}
              {item.type === 'cake-banana' && '🍌🎂'}
              {item.type === 'cake-kiwi' && '🥝🎂'}
              {/* Special items */}
              {item.type === 'mixed-basket' && '🧺'}
              {item.type === 'special-banquet' && '🎉'}
            </div>
          )}
          
          {/* Level indicator for evolved items */}
          {item.level > 1 && (
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-kawaii-yellow rounded-full flex items-center justify-center text-xs font-bold">
              {item.level}
            </div>
          )}
          
          {/* Basket type indicator */}
          {item.type === 'basket' && item.basketType && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-kawaii-yellow rounded-full flex items-center justify-center text-xs font-bold text-foreground">
              {item.basketType}
            </div>
          )}
        </div>
      )}
    </div>
  );
};