import { Settings, Coins, Gem } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EnergyBar } from './EnergyBar';

interface TopBarProps {
  coins: number;
  gems: number;
  energy: number;
  energyRegenTime: number;
  onSettingsClick: () => void;
}

export const TopBar = ({ coins, gems, energy, energyRegenTime, onSettingsClick }: TopBarProps) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-2">
      <div className="flex justify-between items-center bg-white/80 backdrop-blur-sm rounded-2xl p-3 shadow-kawaii">
        <div className="flex gap-2 items-center">
          {/* Energy */}
          <div className="resource-energy flex items-center gap-1 px-3 py-2 rounded-full font-bold text-sm">
            <span className="text-lg">⚡</span>
            <span>{energy}/100</span>
            {energy < 100 && (
              <span className="text-xs ml-1">{formatTime(energyRegenTime)}</span>
            )}
          </div>
          
          {/* Coins */}
          <div className="resource-coin flex items-center gap-2 px-3 py-2 rounded-full font-bold text-sm">
            <Coins className="w-4 h-4" />
            <span>{coins.toLocaleString()}</span>
          </div>
          
          {/* Gems */}
          <div className="resource-gem flex items-center gap-2 px-3 py-2 rounded-full font-bold text-sm">
            <Gem className="w-4 h-4" />
            <span>{gems.toLocaleString()}</span>
          </div>
        </div>
        
        {/* Settings Button */}
        <Button
          variant="outline"
          size="icon"
          onClick={onSettingsClick}
          className="kawaii-button w-10 h-10 rounded-full"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};