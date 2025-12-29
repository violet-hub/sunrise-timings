// Main 3D Globe component using globe.gl
import React, { useEffect, useRef, useState } from 'react';
import Globe, { type GlobeInstance } from 'globe.gl';
import { createSunMarkerSvg } from './GlobeMarker';

export interface Location {
  lat: number;
  lng: number;
  city?: string;
  country?: string;
}

export interface SavedLocation extends Location {
  id: string;
  savedAt: Date;
}

interface SunriseGlobeProps {
  selectedLocation: Location | null;
  savedLocations?: SavedLocation[];
  onLocationClick?: (lat: number, lng: number) => void;
  className?: string;
}

const SunriseGlobe: React.FC<SunriseGlobeProps> = ({
  selectedLocation,
  savedLocations = [],
  onLocationClick,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<GlobeInstance | undefined>(undefined);
  const [isLoaded, setIsLoaded] = useState(false);
  const isInitializingRef = useRef(false);
  const isUnmountedRef = useRef(false);
  
  // Initialize globe
  useEffect(() => {
    if (!containerRef.current || globeRef.current || isInitializingRef.current || isUnmountedRef.current) return;
    
    isInitializingRef.current = true;
    
    try {
      // Create a dedicated div for Globe to manage
      const globeContainer = document.createElement('div');
      globeContainer.style.width = '100%';
      globeContainer.style.height = '100%';
      containerRef.current.appendChild(globeContainer);
      
      const globe = new Globe(globeContainer)
        .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
        .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
        .backgroundImageUrl('https://unpkg.com/three-globe/example/img/night-sky.png')
        .showAtmosphere(true)
        .atmosphereColor('#ff6b35')
        .atmosphereAltitude(0.2)
        .pointOfView({ lat: 20, lng: 0, altitude: 2.5 })
        .width(globeContainer.clientWidth)
        .height(globeContainer.clientHeight);
      
      // Enable orbit controls
      const controls = globe.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.3;
      controls.enableZoom = true;
      controls.minDistance = 120;
      controls.maxDistance = 500;
      
      // Handle click events on globe
      globe.onGlobeClick((coords: { lat: number; lng: number }) => {
        if (onLocationClick) {
          onLocationClick(coords.lat, coords.lng);
          controls.autoRotate = false;
        }
      });
      
      globeRef.current = globe;
      setIsLoaded(true);
      isInitializingRef.current = false;
    } catch (error) {
      console.error('Failed to initialize globe:', error);
      setIsLoaded(true); // Still set loaded to show error state
      isInitializingRef.current = false;
    }
    
    // Handle resize
    const handleResize = () => {
      if (containerRef.current && globeRef.current) {
        globeRef.current
          .width(containerRef.current.clientWidth)
          .height(containerRef.current.clientHeight);
      }
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      isUnmountedRef.current = true;
      window.removeEventListener('resize', handleResize);
      
      // Clear the globe ref first
      globeRef.current = undefined;
      isInitializingRef.current = false;
      
      // Clear container completely - this avoids removeChild errors
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [onLocationClick]);
  
  // Update selected location marker
  useEffect(() => {
    if (!globeRef.current || !isLoaded) return;
    
    if (selectedLocation) {
      // Stop auto-rotation when location is selected
      const controls = globeRef.current.controls();
      controls.autoRotate = false;
      
      // Create marker data
      const markerData = [{
        lat: selectedLocation.lat,
        lng: selectedLocation.lng,
        size: 30,
        color: '#ff6b35',
        label: selectedLocation.city || 'Selected Location',
      }];
      
      // Add HTML marker
      globeRef.current
        .htmlElementsData(markerData)
        .htmlLat('lat')
        .htmlLng('lng')
        .htmlElement(() => {
          const el = document.createElement('div');
          el.innerHTML = createSunMarkerSvg();
          el.style.width = '60px';
          el.style.height = '60px';
          el.style.transform = 'translate(-50%, -50%)';
          el.style.pointerEvents = 'none';
          return el;
        });
      
      // Animate to location
      if (globeRef.current && 'pointOfView' in globeRef.current) {
        globeRef.current.pointOfView(
          { lat: selectedLocation.lat, lng: selectedLocation.lng, altitude: 0.8 },
          1500
        );
      }
    } else {
      // Clear markers
      globeRef.current.htmlElementsData([]);
    }
  }, [selectedLocation, isLoaded]);
  
  // Update saved locations as points
  useEffect(() => {
    if (!globeRef.current || !isLoaded) return;
    
    if (savedLocations.length > 0) {
      const pointsData = savedLocations.map(loc => ({
        lat: loc.lat,
        lng: loc.lng,
        size: 0.5,
        color: '#4cc9f0',
      }));
      
      globeRef.current
        .pointsData(pointsData)
        .pointLat('lat')
        .pointLng('lng')
        .pointRadius('size')
        .pointColor('color')
        .pointAltitude(0.01)
        .pointResolution(12);
      
      // Draw arcs connecting saved locations
      if (savedLocations.length > 1) {
        const arcsData = savedLocations.slice(0, -1).map((loc, i) => ({
          startLat: loc.lat,
          startLng: loc.lng,
          endLat: savedLocations[i + 1].lat,
          endLng: savedLocations[i + 1].lng,
          color: ['#ff6b3566', '#4cc9f066'],
        }));
        
        globeRef.current
          .arcsData(arcsData)
          .arcStartLat('startLat')
          .arcStartLng('startLng')
          .arcEndLat('endLat')
          .arcEndLng('endLng')
          .arcColor('color')
          .arcDashLength(0.5)
          .arcDashGap(0.2)
          .arcDashAnimateTime(2000)
          .arcStroke(0.5);
      }
    } else {
      globeRef.current.pointsData([]).arcsData([]);
    }
  }, [savedLocations, isLoaded]);
  
  return (
    <div 
      ref={containerRef} 
      className={`globe-container ${className}`}
      style={{ 
        width: '100%', 
        height: '100%',
        background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a0f 100%)',
      }}
    >
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="spinner w-12 h-12 border-4 border-sunrise-orange/20 border-t-sunrise-orange rounded-full animate-spin" />
            <p className="text-text-secondary animate-pulse">Loading globe...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SunriseGlobe;
