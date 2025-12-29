// Surprise me button - random destination selector
import React from 'react';
import { getRandomDestination, type SurpriseDestination } from '../../utils/countries';

interface SurpriseButtonProps {
  onSelectDestination: (destination: SurpriseDestination) => void;
  disabled?: boolean;
}

const SurpriseButton: React.FC<SurpriseButtonProps> = ({
  onSelectDestination,
  disabled = false,
}) => {
  const [isSpinning, setIsSpinning] = React.useState(false);
  const [lastDestination, setLastDestination] = React.useState<SurpriseDestination | null>(null);
  const [showFunFact, setShowFunFact] = React.useState(false);
  
  const handleSurprise = () => {
    if (disabled || isSpinning) return;
    
    setIsSpinning(true);
    setShowFunFact(false);
    
    // Simulate slot machine effect
    setTimeout(() => {
      const destination = getRandomDestination();
      setLastDestination(destination);
      setIsSpinning(false);
      setShowFunFact(true);
      onSelectDestination(destination);
    }, 1000);
  };
  
  return (
    <div className="glass-panel p-6 space-y-4">
      <div className="text-center">
        <h3 className="text-lg font-display font-semibold text-white mb-2">
          Feeling Adventurous?
        </h3>
        <p className="text-sm text-text-secondary mb-4">
          Let us pick a magical sunrise destination for you
        </p>
        
        <button
          onClick={handleSurprise}
          disabled={disabled || isSpinning}
          className={`
            w-full py-4 px-6 rounded-xl font-display font-bold text-lg
            transition-all duration-300 ease-out
            ${!disabled && !isSpinning
              ? 'bg-gradient-to-r from-dawn-pink via-sunrise-orange to-golden-yellow text-cosmic-black hover:scale-[1.02] hover:shadow-xl hover:shadow-sunrise-orange/30'
              : 'bg-deep-space text-text-secondary cursor-not-allowed opacity-60'
            }
            ${isSpinning ? 'animate-pulse' : ''}
          `}
        >
          {isSpinning ? (
            <span className="flex items-center justify-center gap-3">
              <div className="w-5 h-5 border-2 border-cosmic-black/30 border-t-cosmic-black rounded-full animate-spin" />
              Choosing...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              🎲
              Surprise Me!
            </span>
          )}
        </button>
      </div>
      
      {/* Fun fact display */}
      {showFunFact && lastDestination && (
        <div className="animate-float">
          <div className="p-4 glass-panel-darker rounded-lg border border-golden-yellow/30">
            <div className="flex items-start gap-3">
              <div className="text-3xl flex-shrink-0">🌟</div>
              <div>
                <div className="font-display font-semibold text-white mb-1">
                  {lastDestination.city}, {lastDestination.country}
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {lastDestination.funFact}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Previous destinations hint */}
      {!showFunFact && (
        <div className="text-center text-xs text-text-secondary opacity-60">
          Discover iconic sunrise spots from around the world
        </div>
      )}
    </div>
  );
};

export default SurpriseButton;
