// Main sunrise info card component
import React from 'react';
import { formatTime, formatDayLength, formatCoordinates } from '../../utils/formatters';
import type { SunTimes, DaylightInfo } from '../../services/sunCalculations';
import Countdown from './Countdown';
import SunTimeline from './SunTimeline';

export interface SunriseCardProps {
  location: {
    city: string;
    country: string;
    lat: number;
    lng: number;
  };
  sunTimes: SunTimes;
  daylightInfo: DaylightInfo;
  polarInfo: {
    hasSunrise: boolean;
    hasSunset: boolean;
    isPolarDay: boolean;
    isPolarNight: boolean;
    message: string;
  } | null;
  moonInfo: {
    fraction: number;
    phase: number;
    phaseName: string;
  };
  onSave?: () => void;
  onShare?: () => void;
  isSaved?: boolean;
}

const SunriseCard: React.FC<SunriseCardProps> = ({
  location,
  sunTimes,
  daylightInfo,
  polarInfo,
  moonInfo,
  onSave,
  onShare,
  isSaved = false,
}) => {
  const [activeTab, setActiveTab] = React.useState<'countdown' | 'timeline'>('countdown');
  
  // Handle polar conditions
  if (polarInfo && (polarInfo.isPolarDay || polarInfo.isPolarNight)) {
    return (
      <div className="glass-panel p-6 space-y-4 animate-float">
        {/* Header */}
        <div className="text-center border-b border-white/10 pb-4">
          <div className="text-2xl mb-2">
            {polarInfo.isPolarDay ? '☀️' : '🌙'}
          </div>
          <h2 className="text-xl font-display font-semibold text-white mb-1">
            {location.city}, {location.country}
          </h2>
          <p className="text-sm text-text-secondary">
            {formatCoordinates(location.lat, location.lng)}
          </p>
        </div>
        
        {/* Polar message */}
        <div className="text-center py-8">
          <div className="text-6xl mb-4">
            {polarInfo.isPolarDay ? '🌞' : '🌌'}
          </div>
          <p className="text-lg font-medium text-white mb-2">
            {polarInfo.isPolarDay ? 'Polar Day - Midnight Sun' : 'Polar Night'}
          </p>
          <p className="text-text-secondary">
            {polarInfo.message}
          </p>
        </div>
        
        {/* Moon info */}
        <div className="flex items-center justify-center gap-2 py-3 px-4 glass-panel-darker rounded-lg">
          <span className="text-xl">{moonInfo.phaseName.split(' ')[1]}</span>
          <div className="text-sm">
            <div className="text-text-secondary">Moon Phase</div>
            <div className="text-white font-medium">{moonInfo.phaseName.split(' ')[0]}</div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="glass-panel p-6 space-y-6 animate-float">
      {/* Header */}
      <div className="text-center border-b border-white/10 pb-4">
        <div className="text-3xl mb-2">🌅</div>
        <h2 className="text-2xl font-display font-bold text-white mb-1">
          {location.city}
        </h2>
        <p className="text-text-secondary">
          {location.country}
        </p>
        <p className="text-xs text-text-secondary/70 mt-1">
          {formatCoordinates(location.lat, location.lng)}
        </p>
      </div>
      
      {/* Main sunrise time display */}
      <div className="text-center py-6 px-4 glass-panel-darker rounded-xl border border-sunrise-orange/20">
        <div className="text-sm text-text-secondary mb-2">
          {daylightInfo.isDaytime ? 'Sun Rose At' : 'Next Sunrise'}
        </div>
        <div className="text-5xl font-mono font-bold text-glow text-white mb-2">
          {formatTime(sunTimes.sunrise)}
        </div>
        <div className="text-sm text-golden-yellow">
          Day Length: {formatDayLength(sunTimes.sunrise, sunTimes.sunset)}
        </div>
      </div>
      
      {/* Tab selector */}
      <div className="flex gap-2 p-1 glass-panel-darker rounded-lg">
        <button
          onClick={() => setActiveTab('countdown')}
          className={`flex-1 py-2 px-4 rounded-md font-medium text-sm transition-all ${
            activeTab === 'countdown'
              ? 'bg-sunrise-orange text-cosmic-black'
              : 'text-text-secondary hover:text-white'
          }`}
        >
          ⏱️ Countdown
        </button>
        <button
          onClick={() => setActiveTab('timeline')}
          className={`flex-1 py-2 px-4 rounded-md font-medium text-sm transition-all ${
            activeTab === 'timeline'
              ? 'bg-sunrise-orange text-cosmic-black'
              : 'text-text-secondary hover:text-white'
          }`}
        >
          🌄 Timeline
        </button>
      </div>
      
      {/* Tab content */}
      <div className="min-h-[280px]">
        {activeTab === 'countdown' ? (
          <Countdown targetDate={sunTimes.sunrise} />
        ) : (
          <SunTimeline sunTimes={sunTimes} daylightInfo={daylightInfo} />
        )}
      </div>
      
      {/* Additional info grid */}
      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
        <div className="text-center p-3 glass-panel-darker rounded-lg">
          <div className="text-xs text-text-secondary mb-1">Sunset</div>
          <div className="font-mono font-semibold text-white">
            {formatTime(sunTimes.sunset)}
          </div>
        </div>
        
        <div className="text-center p-3 glass-panel-darker rounded-lg">
          <div className="text-xs text-text-secondary mb-1">Moon</div>
          <div className="text-sm font-medium text-white">
            {moonInfo.phaseName}
          </div>
        </div>
      </div>
      
      {/* Action buttons */}
      <div className="flex gap-3 pt-2">
        {onSave && (
          <button
            onClick={onSave}
            className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm transition-all ${
              isSaved
                ? 'bg-horizon-blue text-cosmic-black'
                : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
            }`}
          >
            {isSaved ? '✓ Saved' : '♥ Save'}
          </button>
        )}
        
        {onShare && (
          <button
            onClick={onShare}
            className="flex-1 py-3 px-4 rounded-lg bg-white/10 text-white hover:bg-white/20 border border-white/20 font-medium text-sm transition-all"
          >
            🔗 Share
          </button>
        )}
      </div>
    </div>
  );
};

export default SunriseCard;
