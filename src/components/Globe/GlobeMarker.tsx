// Globe marker component for selected location
import React from 'react';

interface GlobeMarkerProps {
  isGoldenHour?: boolean;
  size?: number;
}

export const GlobeMarker: React.FC<GlobeMarkerProps> = ({ 
  isGoldenHour = false,
  size = 20 
}) => {
  const color = isGoldenHour ? '#ffc947' : '#ff6b35';
  
  return (
    <div 
      className="relative flex items-center justify-center"
      style={{ width: size * 2, height: size * 2 }}
    >
      {/* Outer pulse ring */}
      <div 
        className="absolute rounded-full animate-ping"
        style={{
          width: size * 2,
          height: size * 2,
          backgroundColor: `${color}33`,
        }}
      />
      
      {/* Middle ring */}
      <div 
        className="absolute rounded-full animate-pulse"
        style={{
          width: size * 1.5,
          height: size * 1.5,
          backgroundColor: `${color}66`,
        }}
      />
      
      {/* Inner dot */}
      <div 
        className="relative rounded-full shadow-lg"
        style={{
          width: size,
          height: size,
          backgroundColor: color,
          boxShadow: `0 0 ${size}px ${color}`,
        }}
      />
    </div>
  );
};

// SVG marker for direct globe rendering
export const createMarkerSvg = (isGoldenHour: boolean = false): string => {
  const color = isGoldenHour ? '#ffc947' : '#ff6b35';
  
  return `
    <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <circle cx="25" cy="25" r="20" fill="${color}33">
        <animate attributeName="r" values="15;20;15" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="25" cy="25" r="12" fill="${color}66">
        <animate attributeName="r" values="10;12;10" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="25" cy="25" r="6" fill="${color}">
        <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite"/>
      </circle>
    </svg>
  `;
};

// Sun icon marker
export const createSunMarkerSvg = (): string => {
  return `
    <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#glow)">
        <!-- Sun rays -->
        <g stroke="#ffc947" stroke-width="2" stroke-linecap="round">
          <line x1="30" y1="5" x2="30" y2="12">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite"/>
          </line>
          <line x1="30" y1="48" x2="30" y2="55">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" begin="0.25s"/>
          </line>
          <line x1="5" y1="30" x2="12" y2="30">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" begin="0.5s"/>
          </line>
          <line x1="48" y1="30" x2="55" y2="30">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" begin="0.75s"/>
          </line>
          <line x1="12" y1="12" x2="17" y2="17">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" begin="0.125s"/>
          </line>
          <line x1="43" y1="43" x2="48" y2="48">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" begin="0.375s"/>
          </line>
          <line x1="48" y1="12" x2="43" y2="17">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" begin="0.625s"/>
          </line>
          <line x1="12" y1="48" x2="17" y2="43">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" begin="0.875s"/>
          </line>
        </g>
        <!-- Sun body -->
        <circle cx="30" cy="30" r="12" fill="#ffc947">
          <animate attributeName="r" values="11;13;11" dur="3s" repeatCount="indefinite"/>
        </circle>
        <circle cx="30" cy="30" r="8" fill="#ff6b35"/>
      </g>
    </svg>
  `;
};

export default GlobeMarker;
