// SunCalc utilities for sunrise/sunset calculations
import SunCalc from 'suncalc';

export interface SunTimes {
  sunrise: Date;
  sunset: Date;
  dawn: Date;           // Civil dawn - when the sky starts to brighten
  dusk: Date;           // Civil dusk - when the sky is no longer lit
  nauticalDawn: Date;   // Nautical dawn
  nauticalDusk: Date;   // Nautical dusk
  goldenHourStart: Date; // Evening golden hour start
  goldenHourEnd: Date;   // Morning golden hour end
  solarNoon: Date;       // When the sun is at its highest
  nadir: Date;          // When the sun is at its lowest (opposite of solar noon)
  night: Date;          // When it's fully dark (astronomical)
  nightEnd: Date;       // When night ends (astronomical)
}

export interface SunPosition {
  altitude: number;     // Sun's altitude in radians
  azimuth: number;      // Sun's azimuth in radians
  altitudeDegrees: number;
  azimuthDegrees: number;
}

export interface DaylightInfo {
  dayLength: number;      // Day length in milliseconds
  dayLengthHours: number;
  dayLengthMinutes: number;
  isDaytime: boolean;
  isGoldenHour: boolean;
  isBlueHour: boolean;
  isTwilight: boolean;
  sunriseCountdown: number;  // Milliseconds until/since sunrise (negative if past)
  sunsetCountdown: number;   // Milliseconds until/since sunset
  progress: number;         // Percentage of day elapsed (0-100)
}

/**
 * Get all sun times for a specific location and date
 */
export const getSunTimes = (lat: number, lng: number, date: Date = new Date()): SunTimes => {
  const times = SunCalc.getTimes(date, lat, lng);
  
  return {
    sunrise: times.sunrise,
    sunset: times.sunset,
    dawn: times.dawn,
    dusk: times.dusk,
    nauticalDawn: times.nauticalDawn,
    nauticalDusk: times.nauticalDusk,
    goldenHourStart: times.goldenHour,      // Evening golden hour start
    goldenHourEnd: times.goldenHourEnd,     // Morning golden hour end
    solarNoon: times.solarNoon,
    nadir: times.nadir,
    night: times.night,
    nightEnd: times.nightEnd,
  };
};

/**
 * Get current sun position for a location
 */
export const getSunPosition = (lat: number, lng: number, date: Date = new Date()): SunPosition => {
  const position = SunCalc.getPosition(date, lat, lng);
  
  return {
    altitude: position.altitude,
    azimuth: position.azimuth,
    altitudeDegrees: position.altitude * (180 / Math.PI),
    azimuthDegrees: position.azimuth * (180 / Math.PI) + 180, // Convert to 0-360
  };
};

/**
 * Get detailed daylight information for current moment
 */
export const getDaylightInfo = (lat: number, lng: number, date: Date = new Date()): DaylightInfo => {
  const times = getSunTimes(lat, lng, date);
  const now = date.getTime();
  
  // Day length
  const dayLength = times.sunset.getTime() - times.sunrise.getTime();
  const dayLengthHours = Math.floor(dayLength / (1000 * 60 * 60));
  const dayLengthMinutes = Math.floor((dayLength % (1000 * 60 * 60)) / (1000 * 60));
  
  // Current state
  const isDaytime = now >= times.sunrise.getTime() && now <= times.sunset.getTime();
  
  // Golden hour check (roughly 1 hour after sunrise or before sunset)
  const goldenHourMorning = now >= times.sunrise.getTime() && now <= times.goldenHourEnd.getTime();
  const goldenHourEvening = now >= times.goldenHourStart.getTime() && now <= times.sunset.getTime();
  const isGoldenHour = goldenHourMorning || goldenHourEvening;
  
  // Blue hour (civil twilight - between dawn/dusk and sunrise/sunset)
  const blueHourMorning = now >= times.dawn.getTime() && now < times.sunrise.getTime();
  const blueHourEvening = now > times.sunset.getTime() && now <= times.dusk.getTime();
  const isBlueHour = blueHourMorning || blueHourEvening;
  
  // Twilight (between night and dawn/dusk)
  const isTwilight = 
    (now >= times.nightEnd.getTime() && now < times.sunrise.getTime()) ||
    (now > times.sunset.getTime() && now <= times.night.getTime());
  
  // Countdowns
  const sunriseCountdown = times.sunrise.getTime() - now;
  const sunsetCountdown = times.sunset.getTime() - now;
  
  // Day progress
  let progress = 0;
  if (now < times.sunrise.getTime()) {
    progress = 0;
  } else if (now > times.sunset.getTime()) {
    progress = 100;
  } else {
    progress = ((now - times.sunrise.getTime()) / dayLength) * 100;
  }
  
  return {
    dayLength,
    dayLengthHours,
    dayLengthMinutes,
    isDaytime,
    isGoldenHour,
    isBlueHour,
    isTwilight,
    sunriseCountdown,
    sunsetCountdown,
    progress: Math.round(progress),
  };
};

/**
 * Check if sun rises/sets at this location on this date
 * (handles polar day/night scenarios)
 */
export const hasSunriseToday = (lat: number, lng: number, date: Date = new Date()): {
  hasSunrise: boolean;
  hasSunset: boolean;
  isPolarDay: boolean;
  isPolarNight: boolean;
  message: string;
} => {
  const times = getSunTimes(lat, lng, date);
  
  const hasSunrise = !isNaN(times.sunrise.getTime());
  const hasSunset = !isNaN(times.sunset.getTime());
  
  // Check for polar conditions
  const position = getSunPosition(lat, lng, new Date(date.setHours(12, 0, 0, 0)));
  const isPolarDay = !hasSunrise && !hasSunset && position.altitudeDegrees > 0;
  const isPolarNight = !hasSunrise && !hasSunset && position.altitudeDegrees < 0;
  
  let message = '';
  if (isPolarDay) {
    message = "The sun doesn't set here today! ☀️ It's polar day - the midnight sun.";
  } else if (isPolarNight) {
    message = "The sun doesn't rise here today. 🌙 It's polar night.";
  } else if (hasSunrise && hasSunset) {
    message = '';
  }
  
  return {
    hasSunrise,
    hasSunset,
    isPolarDay,
    isPolarNight,
    message,
  };
};

/**
 * Get the next sunrise from the current moment
 */
export const getNextSunrise = (lat: number, lng: number): Date => {
  const now = new Date();
  let checkDate = new Date(now);
  
  // Check up to 365 days ahead (for polar regions)
  for (let i = 0; i < 365; i++) {
    const times = getSunTimes(lat, lng, checkDate);
    
    if (!isNaN(times.sunrise.getTime()) && times.sunrise.getTime() > now.getTime()) {
      return times.sunrise;
    }
    
    // Move to next day
    checkDate.setDate(checkDate.getDate() + 1);
  }
  
  // Fallback: return tomorrow's calculated time even if NaN
  return getSunTimes(lat, lng, new Date(now.getTime() + 24 * 60 * 60 * 1000)).sunrise;
};

/**
 * Generate sun path points for visualization
 */
export const getSunPathPoints = (
  lat: number, 
  lng: number, 
  date: Date = new Date(),
  numPoints: number = 48
): Array<{ time: Date; altitude: number; azimuth: number }> => {
  const points: Array<{ time: Date; altitude: number; azimuth: number }> = [];
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  for (let i = 0; i <= numPoints; i++) {
    const time = new Date(startOfDay.getTime() + (i / numPoints) * 24 * 60 * 60 * 1000);
    const position = getSunPosition(lat, lng, time);
    
    points.push({
      time,
      altitude: position.altitudeDegrees,
      azimuth: position.azimuthDegrees,
    });
  }
  
  return points;
};

/**
 * Get moon illumination and phase
 */
export const getMoonInfo = (date: Date = new Date()): {
  fraction: number;  // Illuminated fraction (0-1)
  phase: number;     // Moon phase (0-1, 0 and 1 are new moon, 0.5 is full moon)
  phaseName: string;
} => {
  const illumination = SunCalc.getMoonIllumination(date);
  
  const phase = illumination.phase;
  let phaseName: string;
  
  if (phase < 0.03 || phase > 0.97) {
    phaseName = 'New Moon 🌑';
  } else if (phase < 0.22) {
    phaseName = 'Waxing Crescent 🌒';
  } else if (phase < 0.28) {
    phaseName = 'First Quarter 🌓';
  } else if (phase < 0.47) {
    phaseName = 'Waxing Gibbous 🌔';
  } else if (phase < 0.53) {
    phaseName = 'Full Moon 🌕';
  } else if (phase < 0.72) {
    phaseName = 'Waning Gibbous 🌖';
  } else if (phase < 0.78) {
    phaseName = 'Last Quarter 🌗';
  } else {
    phaseName = 'Waning Crescent 🌘';
  }
  
  return {
    fraction: illumination.fraction,
    phase,
    phaseName,
  };
};
