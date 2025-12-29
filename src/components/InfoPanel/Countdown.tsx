// Live countdown component to sunrise
import React from 'react';
import { useSunriseCountdown } from '../../hooks/useSunrise';

interface CountdownProps {
  targetDate: Date | null;
  label?: string;
}

const Countdown: React.FC<CountdownProps> = ({ 
  targetDate,
  label = 'Sunrise',
}) => {
  const { hours, minutes, seconds, isPast, totalSeconds } = useSunriseCountdown(targetDate);
  
  if (!targetDate) {
    return (
      <div className="text-center text-text-secondary">
        Select a location to see countdown
      </div>
    );
  }
  
  // Format numbers with leading zeros
  const formatNum = (num: number) => num.toString().padStart(2, '0');
  
  return (
    <div className="text-center">
      {/* Status label */}
      <div className={`text-sm font-medium mb-3 ${isPast ? 'text-golden-yellow' : 'text-dawn-pink'}`}>
        {isPast ? `${label} was` : `${label} in`}
      </div>
      
      {/* Countdown display */}
      <div className="flex items-center justify-center gap-2">
        {/* Hours */}
        <div className="flex flex-col items-center">
          <div className="font-mono text-4xl font-bold text-white tabular-nums tracking-tight">
            {formatNum(hours)}
          </div>
          <div className="text-xs text-text-secondary mt-1 uppercase tracking-wider">
            Hours
          </div>
        </div>
        
        <div className="text-3xl text-sunrise-orange font-light animate-pulse mb-5">:</div>
        
        {/* Minutes */}
        <div className="flex flex-col items-center">
          <div className="font-mono text-4xl font-bold text-white tabular-nums tracking-tight">
            {formatNum(minutes)}
          </div>
          <div className="text-xs text-text-secondary mt-1 uppercase tracking-wider">
            Minutes
          </div>
        </div>
        
        <div className="text-3xl text-sunrise-orange font-light animate-pulse mb-5">:</div>
        
        {/* Seconds */}
        <div className="flex flex-col items-center">
          <div className="font-mono text-4xl font-bold text-white tabular-nums tracking-tight">
            {formatNum(seconds)}
          </div>
          <div className="text-xs text-text-secondary mt-1 uppercase tracking-wider">
            Seconds
          </div>
        </div>
      </div>
      
      {/* Status message */}
      <div className="mt-4 text-sm text-text-secondary">
        {isPast ? (
          <span className="text-golden-yellow">
            ✨ The sun has risen! Golden hour may still be active.
          </span>
        ) : totalSeconds < 3600 ? (
          <span className="text-dawn-pink animate-pulse">
            🌅 Almost time! Get ready for the magic.
          </span>
        ) : totalSeconds < 7200 ? (
          <span className="text-horizon-blue">
            🌙 Not long now. The sky is preparing.
          </span>
        ) : (
          <span>
            🌃 Rest well. The dawn will come.
          </span>
        )}
      </div>
    </div>
  );
};

export default Countdown;
