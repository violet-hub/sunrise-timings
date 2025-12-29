// Visual sun timeline component showing day progress
import React from 'react';
import { formatTime } from '../../utils/formatters';
import type { SunTimes, DaylightInfo } from '../../services/sunCalculations';

interface SunTimelineProps {
  sunTimes: SunTimes;
  daylightInfo: DaylightInfo;
}

const SunTimeline: React.FC<SunTimelineProps> = ({ sunTimes, daylightInfo }) => {
  const { progress, isDaytime, isGoldenHour, isBlueHour, isTwilight } = daylightInfo;
  
  // Get current phase description
  const getCurrentPhase = () => {
    if (isDaytime) {
      if (isGoldenHour) {
        return { emoji: '✨', name: 'Golden Hour', color: '#ffc947' };
      }
      return { emoji: '☀️', name: 'Daytime', color: '#ff6b35' };
    } else if (isBlueHour) {
      return { emoji: '🌆', name: 'Blue Hour', color: '#4cc9f0' };
    } else if (isTwilight) {
      return { emoji: '🌅', name: 'Twilight', color: '#ff8fab' };
    } else {
      return { emoji: '🌙', name: 'Night', color: '#4a3f6b' };
    }
  };
  
  const currentPhase = getCurrentPhase();
  
  // Calculate progress bar width
  const progressWidth = isDaytime ? `${progress}%` : progress === 0 ? '0%' : '100%';
  
  return (
    <div className="space-y-6">
      {/* Current phase indicator */}
      <div className="flex items-center justify-center gap-3 py-3 px-4 glass-panel-darker rounded-lg">
        <span className="text-2xl">{currentPhase.emoji}</span>
        <div>
          <div className="text-sm font-medium" style={{ color: currentPhase.color }}>
            Current Phase
          </div>
          <div className="text-lg font-display font-semibold text-white">
            {currentPhase.name}
          </div>
        </div>
      </div>
      
      {/* Timeline visualization */}
      <div className="relative">
        {/* Timeline labels */}
        <div className="flex justify-between mb-2 text-xs text-text-secondary">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-dawn-pink" />
            <span>Dawn</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-sunrise-orange" />
            <span>Sunrise</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-golden-yellow" />
            <span>Noon</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-sunrise-orange" />
            <span>Sunset</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-twilight-purple" />
            <span>Dusk</span>
          </div>
        </div>
        
        {/* Progress bar container */}
        <div className="relative h-3 bg-deep-space rounded-full overflow-hidden border border-white/10">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-dawn-pink via-sunrise-orange to-golden-yellow opacity-20" />
          
          {/* Progress indicator */}
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-dawn-pink via-sunrise-orange to-golden-yellow transition-all duration-1000 ease-out"
            style={{ width: progressWidth }}
          >
            <div className="absolute right-0 top-0 w-1 h-full bg-white shadow-lg shadow-sunrise-orange/50" />
          </div>
        </div>
        
        {/* Current time marker */}
        {isDaytime && (
          <div 
            className="absolute -top-1 w-4 h-4 bg-white border-2 border-sunrise-orange rounded-full shadow-lg transform -translate-x-1/2 animate-pulse"
            style={{ left: progressWidth }}
          />
        )}
      </div>
      
      {/* Key times grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Dawn */}
        <div className="flex flex-col items-center p-3 glass-panel-darker rounded-lg">
          <div className="text-xs text-text-secondary mb-1">Dawn</div>
          <div className="font-mono text-base font-semibold text-dawn-pink">
            {formatTime(sunTimes.dawn)}
          </div>
        </div>
        
        {/* Sunrise */}
        <div className="flex flex-col items-center p-3 glass-panel-darker rounded-lg border border-sunrise-orange/30">
          <div className="text-xs text-text-secondary mb-1">Sunrise</div>
          <div className="font-mono text-base font-semibold text-sunrise-orange">
            {formatTime(sunTimes.sunrise)}
          </div>
        </div>
        
        {/* Solar Noon */}
        <div className="flex flex-col items-center p-3 glass-panel-darker rounded-lg">
          <div className="text-xs text-text-secondary mb-1">Solar Noon</div>
          <div className="font-mono text-base font-semibold text-golden-yellow">
            {formatTime(sunTimes.solarNoon)}
          </div>
        </div>
        
        {/* Sunset */}
        <div className="flex flex-col items-center p-3 glass-panel-darker rounded-lg">
          <div className="text-xs text-text-secondary mb-1">Sunset</div>
          <div className="font-mono text-base font-semibold text-sunrise-orange">
            {formatTime(sunTimes.sunset)}
          </div>
        </div>
        
        {/* Golden Hour Start */}
        <div className="flex flex-col items-center p-3 glass-panel-darker rounded-lg">
          <div className="text-xs text-text-secondary mb-1">Golden Hour</div>
          <div className="font-mono text-sm font-semibold text-golden-yellow">
            {formatTime(sunTimes.goldenHourEnd)}
          </div>
        </div>
        
        {/* Dusk */}
        <div className="flex flex-col items-center p-3 glass-panel-darker rounded-lg">
          <div className="text-xs text-text-secondary mb-1">Dusk</div>
          <div className="font-mono text-sm font-semibold text-twilight-purple">
            {formatTime(sunTimes.dusk)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SunTimeline;
