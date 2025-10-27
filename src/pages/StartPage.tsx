import { Button } from '@/components/ui/button';
import { ColegaGatinho } from '@/components/ColegaGatinho';
import { useNavigate } from 'react-router-dom';

const StartPage = () => {
  const navigate = useNavigate();

  const handleStartGame = () => {
    navigate('/game');
  };

  return (
    <div className="h-screen game-gradient flex flex-col items-center justify-center relative overflow-hidden">
      {/* Title */}
      <div className="text-center mb-16 z-10">
        <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-2xl">
          Cat Cute 🐾
        </h1>
        <p className="text-2xl text-white/90 drop-shadow-lg">
          Fazenda Mágica Kawaii
        </p>
      </div>

      {/* Start Button */}
      <Button
        onClick={handleStartGame}
        size="lg"
        className="bg-kawaii-pink hover:bg-kawaii-pink/90 text-white text-2xl px-16 py-8 rounded-full shadow-2xl border-4 border-white/30 transition-all duration-300 hover:scale-110 z-10 mb-16"
      >
        🎮 Start
      </Button>

      {/* Colega Gatinho */}
      <div className="absolute bottom-8 right-8">
        <ColegaGatinho />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-20 text-6xl opacity-20 animate-pulse">🍎</div>
      <div className="absolute top-32 right-32 text-5xl opacity-20 animate-pulse delay-1000">🍌</div>
      <div className="absolute bottom-40 left-16 text-4xl opacity-20 animate-pulse delay-2000">🍇</div>
      <div className="absolute bottom-32 right-20 text-5xl opacity-20 animate-pulse delay-500">🥝</div>
    </div>
  );
};

export default StartPage;