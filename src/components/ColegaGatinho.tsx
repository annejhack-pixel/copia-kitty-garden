import { useState } from 'react';
import colegaImg from '@/assets/colega-gatinho.png';

interface ColegaGatinhoProps {
  message?: string;
  showMessage?: boolean;
}

export const ColegaGatinho = ({ message, showMessage = false }: ColegaGatinhoProps) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <div className="relative">
      {/* Speech Bubble */}
      {showMessage && message && (
        <div className="absolute bottom-full left-0 mb-1 max-w-40">
          <div className="bg-white rounded-xl p-2 shadow-kawaii border-2 border-kawaii-pink relative">
            <p className="text-xs font-medium text-foreground">{message}</p>
            {/* Speech bubble tail */}
            <div className="absolute top-full left-3 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-kawaii-pink"></div>
            <div className="absolute top-full left-3 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-white translate-y-[-2px]"></div>
          </div>
        </div>
      )}
      
      {/* Colega Gatinho - Smaller */}
      <div
        onClick={handleClick}
        className={`cursor-pointer transition-transform duration-300 ${
          isAnimating ? 'kawaii-bounce' : 'hover:scale-110'
        }`}
      >
        <div className="w-14 h-14 rounded-full bg-white/90 border-2 border-kawaii-pink shadow-kawaii flex items-center justify-center overflow-hidden">
          <img 
            src={colegaImg} 
            alt="Colega Gatinho - Fazendeiro Fofo"
            className="w-12 h-12 object-cover kawaii-sparkle rounded-full"
          />
        </div>
      </div>
    </div>
  );
};