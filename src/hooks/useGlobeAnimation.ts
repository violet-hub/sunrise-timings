// Custom hook for globe camera animations
import { useCallback, useRef } from 'react';
import { easeInOutCubic } from '../utils/animations';

export interface GlobePointOfView {
  lat: number;
  lng: number;
  altitude: number;
}

export interface UseGlobeAnimationReturn {
  animateToLocation: (
    globeRef: React.MutableRefObject<{ pointOfView: (pov: GlobePointOfView, ms?: number) => void } | undefined>,
    lat: number,
    lng: number,
    altitude?: number,
    duration?: number
  ) => void;
  animateToCountry: (
    globeRef: React.MutableRefObject<{ pointOfView: (pov: GlobePointOfView, ms?: number) => void } | undefined>,
    lat: number,
    lng: number
  ) => void;
  resetView: (
    globeRef: React.MutableRefObject<{ pointOfView: (pov: GlobePointOfView, ms?: number) => void } | undefined>
  ) => void;
  cancelAnimation: () => void;
}

// Default camera positions
const DEFAULT_ALTITUDE = 2.5;
const LOCATION_ALTITUDE = 0.8;   // Closer for specific location
const COUNTRY_ALTITUDE = 1.5;    // Medium zoom for country view
const ANIMATION_DURATION = 1500; // 1.5 seconds

export const useGlobeAnimation = (): UseGlobeAnimationReturn => {
  const animationRef = useRef<number | null>(null);
  
  const cancelAnimation = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  }, []);
  
  const animateToLocation = useCallback((
    globeRef: React.MutableRefObject<{ pointOfView: (pov: GlobePointOfView, ms?: number) => void } | undefined>,
    lat: number,
    lng: number,
    altitude: number = LOCATION_ALTITUDE,
    duration: number = ANIMATION_DURATION
  ) => {
    if (!globeRef.current) return;
    
    cancelAnimation();
    
    // globe.gl has built-in smooth animation when you pass duration
    globeRef.current.pointOfView(
      { lat, lng, altitude },
      duration
    );
  }, [cancelAnimation]);
  
  const animateToCountry = useCallback((
    globeRef: React.MutableRefObject<{ pointOfView: (pov: GlobePointOfView, ms?: number) => void } | undefined>,
    lat: number,
    lng: number
  ) => {
    if (!globeRef.current) return;
    
    cancelAnimation();
    
    globeRef.current.pointOfView(
      { lat, lng, altitude: COUNTRY_ALTITUDE },
      ANIMATION_DURATION
    );
  }, [cancelAnimation]);
  
  const resetView = useCallback((
    globeRef: React.MutableRefObject<{ pointOfView: (pov: GlobePointOfView, ms?: number) => void } | undefined>
  ) => {
    if (!globeRef.current) return;
    
    cancelAnimation();
    
    globeRef.current.pointOfView(
      { lat: 20, lng: 0, altitude: DEFAULT_ALTITUDE },
      ANIMATION_DURATION
    );
  }, [cancelAnimation]);
  
  return {
    animateToLocation,
    animateToCountry,
    resetView,
    cancelAnimation,
  };
};

// Custom animation with easing (for manual control)
export const animateCamera = (
  getCurrentPov: () => GlobePointOfView,
  setPov: (pov: GlobePointOfView) => void,
  targetPov: GlobePointOfView,
  duration: number = ANIMATION_DURATION,
  easingFn: (t: number) => number = easeInOutCubic
): (() => void) => {
  const startPov = getCurrentPov();
  const startTime = performance.now();
  let animationFrame: number;
  
  const animate = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easingFn(progress);
    
    const currentPov: GlobePointOfView = {
      lat: startPov.lat + (targetPov.lat - startPov.lat) * easedProgress,
      lng: startPov.lng + (targetPov.lng - startPov.lng) * easedProgress,
      altitude: startPov.altitude + (targetPov.altitude - startPov.altitude) * easedProgress,
    };
    
    setPov(currentPov);
    
    if (progress < 1) {
      animationFrame = requestAnimationFrame(animate);
    }
  };
  
  animationFrame = requestAnimationFrame(animate);
  
  return () => cancelAnimationFrame(animationFrame);
};

export default useGlobeAnimation;
