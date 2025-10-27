import { Progress } from '@/components/ui/progress';

interface EnergyBarProps {
  energy: number;
  maxEnergy?: number;
  regenTime: number;
}

export const EnergyBar = ({ energy, maxEnergy = 100, regenTime }: EnergyBarProps) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-2 p-3 bg-gradient-to-r from-kawaii-yellow to-kawaii-mint rounded-xl border-2 border-primary shadow-kawaii">
      <div className="flex flex-col items-center">
        <div className="text-2xl">⚡</div>
        {energy < maxEnergy && (
          <div className="text-xs font-bold text-foreground mt-1">
            {formatTime(regenTime)}
          </div>
        )}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-bold text-foreground">Energia</span>
          <span className="text-sm font-bold text-foreground">{energy}/{maxEnergy}</span>
        </div>
        <Progress 
          value={(energy / maxEnergy) * 100} 
          className="h-3 bg-white/50"
        />
      </div>
    </div>
  );
};