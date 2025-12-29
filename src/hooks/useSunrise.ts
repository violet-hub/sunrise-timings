// Custom hook for sunrise/sunset calculations
import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  getSunTimes,
  getSunPosition,
  getDaylightInfo,
  hasSunriseToday,
  getNextSunrise,
  getMoonInfo,
  type SunTimes,
  type SunPosition,
  type DaylightInfo,
} from '../services/sunCalculations';

export interface UseSunriseOptions {
  autoRefresh?: boolean;
  refreshInterval?: number; // in milliseconds
}

export interface UseSunriseReturn {
  sunTimes: SunTimes | null;
  sunPosition: SunPosition | null;
  daylightInfo: DaylightInfo | null;
  polarInfo: {
    hasSunrise: boolean;
    hasSunset: boolean;
    isPolarDay: boolean;
    isPolarNight: boolean;
    message: string;
  } | null;
  nextSunrise: Date | null;
  moonInfo: {
    fraction: number;
    phase: number;
    phaseName: string;
  };
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
}

export const useSunrise = (
  lat: number | null,
  lng: number | null,
  options: UseSunriseOptions = {}
): UseSunriseReturn => {
  const { autoRefresh = true, refreshInterval = 60000 } = options;
  
  const [sunTimes, setSunTimes] = useState<SunTimes | null>(null);
  const [sunPosition, setSunPosition] = useState<SunPosition | null>(null);
  const [daylightInfo, setDaylightInfo] = useState<DaylightInfo | null>(null);
  const [polarInfo, setPolarInfo] = useState<{
    hasSunrise: boolean;
    hasSunset: boolean;
    isPolarDay: boolean;
    isPolarNight: boolean;
    message: string;
  } | null>(null);
  const [nextSunrise, setNextSunrise] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const moonInfo = useMemo(() => getMoonInfo(), []);
  
  const calculateSunData = useCallback(() => {
    if (lat === null || lng === null) {
      setSunTimes(null);
      setSunPosition(null);
      setDaylightInfo(null);
      setPolarInfo(null);
      setNextSunrise(null);
      return;
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      const now = new Date();
      
      // Get sun times
      const times = getSunTimes(lat, lng, now);
      setSunTimes(times);
      
      // Get current sun position
      const position = getSunPosition(lat, lng, now);
      setSunPosition(position);
      
      // Get daylight info
      const daylight = getDaylightInfo(lat, lng, now);
      setDaylightInfo(daylight);
      
      // Check polar conditions
      const polar = hasSunriseToday(lat, lng, now);
      setPolarInfo(polar);
      
      // Get next sunrise
      const nextRise = getNextSunrise(lat, lng);
      setNextSunrise(nextRise);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to calculate sun data');
    } finally {
      setIsLoading(false);
    }
  }, [lat, lng]);
  
  // Initial calculation
  useEffect(() => {
    calculateSunData();
  }, [calculateSunData]);
  
  // Auto-refresh
  useEffect(() => {
    if (!autoRefresh || lat === null || lng === null) return;
    
    const interval = setInterval(() => {
      calculateSunData();
    }, refreshInterval);
    
    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, lat, lng, calculateSunData]);
  
  return {
    sunTimes,
    sunPosition,
    daylightInfo,
    polarInfo,
    nextSunrise,
    moonInfo,
    isLoading,
    error,
    refresh: calculateSunData,
  };
};

// Countdown hook for live updates
export const useSunriseCountdown = (targetDate: Date | null): {
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
  totalSeconds: number;
} => {
  const [countdown, setCountdown] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
    totalSeconds: 0,
  });
  
  useEffect(() => {
    if (!targetDate) return;
    
    const updateCountdown = () => {
      const now = new Date().getTime();
      const target = targetDate.getTime();
      const diff = target - now;
      const isPast = diff < 0;
      const absDiff = Math.abs(diff);
      
      const totalSeconds = Math.floor(absDiff / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      
      setCountdown({ hours, minutes, seconds, isPast, totalSeconds });
    };
    
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    
    return () => clearInterval(interval);
  }, [targetDate]);
  
  return countdown;
};

export default useSunrise;
