// Component to display nearby scenic spots for sunrise viewing
import React, { useEffect, useState } from 'react';
import { findNearbyScenicSpots, type ScenicSpot } from '../../services/scenicSpots';

interface ScenicSpotsProps {
  lat: number;
  lng: number;
  city: string;
}

const ScenicSpots: React.FC<ScenicSpotsProps> = ({ lat, lng, city }) => {
  const [spots, setSpots] = useState<ScenicSpot[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadSpots() {
      setIsLoading(true);
      try {
        const nearbySpots = await findNearbyScenicSpots(lat, lng);
        if (mounted) {
          setSpots(nearbySpots);
        }
      } catch (error) {
        console.error('Error loading scenic spots:', error);
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    loadSpots();

    return () => {
      mounted = false;
    };
  }, [lat, lng]);

  if (isLoading) {
    return (
      <div className="glass-panel p-4">
        <h3 className="text-lg font-bold text-white mb-3">🌄 Nearby Sunrise Spots</h3>
        <div className="flex items-center justify-center py-8">
          <div className="w-8 h-8 border-2 rounded-full animate-spin" style={{ borderColor: 'rgba(255, 107, 53, 0.2)', borderTopColor: 'var(--sunrise-orange)' }} />
        </div>
      </div>
    );
  }

  if (spots.length === 0) {
    return (
      <div className="glass-panel p-4">
        <h3 className="text-lg font-bold text-white mb-3">🌄 Nearby Sunrise Spots</h3>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          No specific scenic spots found nearby. The sunrise from {city} will still be beautiful!
        </p>
      </div>
    );
  }

  return (
    <div className="glass-panel p-4">
      <h3 className="text-lg font-bold text-white mb-3">🌄 Nearby Sunrise Spots</h3>
      <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
        Within 30 min drive from {city}
      </p>
      
      <div className="space-y-3">
        {spots.map((spot, index) => (
          <div
            key={index}
            className="p-3 rounded-lg transition-all hover:scale-105 cursor-pointer"
            style={{ background: 'rgba(255, 107, 53, 0.1)', border: '1px solid rgba(255, 107, 53, 0.3)' }}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h4 className="font-semibold text-white text-sm mb-1">{spot.name}</h4>
                <p className="text-xs mb-1" style={{ color: 'var(--golden-yellow)' }}>
                  {spot.type}
                </p>
              </div>
              <div className="text-right ml-2">
                <div className="text-lg font-bold" style={{ color: 'var(--sunrise-orange)' }}>
                  {spot.driveTime}'
                </div>
                <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {spot.distance.toFixed(1)} km
                </div>
              </div>
            </div>
            
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {spot.description}
            </p>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-3 border-t" style={{ borderColor: 'rgba(255, 107, 53, 0.2)' }}>
        <p className="text-xs italic" style={{ color: 'var(--text-secondary)' }}>
          💡 Drive times are estimates without traffic
        </p>
      </div>
    </div>
  );
};

export default ScenicSpots;
