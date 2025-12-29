// Time and date formatting utilities

/**
 * Format a Date object to display time in 12-hour format
 */
export const formatTime = (date: Date | null | undefined): string => {
  if (!date || isNaN(date.getTime())) {
    return '--:--';
  }
  
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

/**
 * Format a Date object to display time in 24-hour format
 */
export const formatTime24 = (date: Date | null | undefined): string => {
  if (!date || isNaN(date.getTime())) {
    return '--:--';
  }
  
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
};

/**
 * Format duration between two dates
 */
export const formatDuration = (start: Date, end: Date): string => {
  const diff = Math.abs(end.getTime() - start.getTime());
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};

/**
 * Format time difference from now (countdown or elapsed)
 */
export const formatTimeFromNow = (targetDate: Date | null | undefined): {
  text: string;
  isFuture: boolean;
  hours: number;
  minutes: number;
  seconds: number;
} => {
  if (!targetDate || isNaN(targetDate.getTime())) {
    return { text: '--', isFuture: true, hours: 0, minutes: 0, seconds: 0 };
  }
  
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();
  const isFuture = diff > 0;
  const absDiff = Math.abs(diff);
  
  const hours = Math.floor(absDiff / (1000 * 60 * 60));
  const minutes = Math.floor((absDiff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((absDiff % (1000 * 60)) / 1000);
  
  let text: string;
  
  if (hours > 24) {
    const days = Math.floor(hours / 24);
    text = isFuture ? `in ${days} day${days > 1 ? 's' : ''}` : `${days} day${days > 1 ? 's' : ''} ago`;
  } else if (hours > 0) {
    text = isFuture 
      ? `in ${hours}h ${minutes}m`
      : `${hours}h ${minutes}m ago`;
  } else if (minutes > 0) {
    text = isFuture 
      ? `in ${minutes}m ${seconds}s`
      : `${minutes}m ago`;
  } else {
    text = isFuture 
      ? `in ${seconds}s`
      : 'just now';
  }
  
  return { text, isFuture, hours, minutes, seconds };
};

/**
 * Format day length (hours of daylight)
 */
export const formatDayLength = (sunrise: Date | null, sunset: Date | null): string => {
  if (!sunrise || !sunset || isNaN(sunrise.getTime()) || isNaN(sunset.getTime())) {
    return '--';
  }
  
  const diff = sunset.getTime() - sunrise.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  return `${hours}h ${minutes}m`;
};

/**
 * Get timezone name from coordinates (approximate)
 */
export const getTimezoneOffset = (lng: number): string => {
  const offset = Math.round(lng / 15);
  const sign = offset >= 0 ? '+' : '';
  return `UTC${sign}${offset}`;
};

/**
 * Format a date for display
 */
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Format a short date
 */
export const formatShortDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Check if a date is today
 */
export const isToday = (date: Date): boolean => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Get greeting based on time of day
 */
export const getTimeGreeting = (): string => {
  const hour = new Date().getHours();
  
  if (hour >= 5 && hour < 12) {
    return 'Good morning';
  } else if (hour >= 12 && hour < 17) {
    return 'Good afternoon';
  } else if (hour >= 17 && hour < 21) {
    return 'Good evening';
  } else {
    return 'Good night';
  }
};

/**
 * Format coordinates for display
 */
export const formatCoordinates = (lat: number, lng: number): string => {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  
  return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lng).toFixed(4)}°${lngDir}`;
};

/**
 * Calculate percentage of day that has passed
 */
export const getDayProgress = (sunrise: Date | null, sunset: Date | null): number => {
  if (!sunrise || !sunset || isNaN(sunrise.getTime()) || isNaN(sunset.getTime())) {
    return 0;
  }
  
  const now = new Date();
  const dayStart = sunrise.getTime();
  const dayEnd = sunset.getTime();
  const current = now.getTime();
  
  if (current < dayStart) return 0;
  if (current > dayEnd) return 100;
  
  return Math.round(((current - dayStart) / (dayEnd - dayStart)) * 100);
};
