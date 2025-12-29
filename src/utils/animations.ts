// Animation utilities and easing functions

/**
 * Easing function: ease-in-out-cubic
 * Creates smooth acceleration and deceleration
 */
export const easeInOutCubic = (t: number): number => {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

/**
 * Easing function: ease-out-cubic
 * Smooth deceleration
 */
export const easeOutCubic = (t: number): number => {
  return 1 - Math.pow(1 - t, 3);
};

/**
 * Easing function: ease-in-cubic
 * Smooth acceleration
 */
export const easeInCubic = (t: number): number => {
  return t * t * t;
};

/**
 * Easing function: ease-out-elastic
 * Bouncy spring effect
 */
export const easeOutElastic = (t: number): number => {
  const c4 = (2 * Math.PI) / 3;
  
  return t === 0
    ? 0
    : t === 1
    ? 1
    : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
};

/**
 * Easing function: ease-out-back
 * Slight overshoot
 */
export const easeOutBack = (t: number): number => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

/**
 * Animate a value over time
 */
export const animateValue = (
  from: number,
  to: number,
  duration: number,
  easingFn: (t: number) => number,
  onUpdate: (value: number) => void,
  onComplete?: () => void
): (() => void) => {
  const startTime = performance.now();
  let animationFrame: number;
  
  const animate = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easingFn(progress);
    const value = from + (to - from) * easedProgress;
    
    onUpdate(value);
    
    if (progress < 1) {
      animationFrame = requestAnimationFrame(animate);
    } else {
      onComplete?.();
    }
  };
  
  animationFrame = requestAnimationFrame(animate);
  
  // Return cancel function
  return () => cancelAnimationFrame(animationFrame);
};

/**
 * Animate multiple values over time
 */
export const animateValues = (
  from: { lat: number; lng: number; altitude: number },
  to: { lat: number; lng: number; altitude: number },
  duration: number,
  easingFn: (t: number) => number,
  onUpdate: (values: { lat: number; lng: number; altitude: number }) => void,
  onComplete?: () => void
): (() => void) => {
  const startTime = performance.now();
  let animationFrame: number;
  
  const animate = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easingFn(progress);
    
    const values = {
      lat: from.lat + (to.lat - from.lat) * easedProgress,
      lng: from.lng + (to.lng - from.lng) * easedProgress,
      altitude: from.altitude + (to.altitude - from.altitude) * easedProgress,
    };
    
    onUpdate(values);
    
    if (progress < 1) {
      animationFrame = requestAnimationFrame(animate);
    } else {
      onComplete?.();
    }
  };
  
  animationFrame = requestAnimationFrame(animate);
  
  return () => cancelAnimationFrame(animationFrame);
};

/**
 * Debounce function
 */
export const debounce = <F extends (...args: any[]) => any>(
  func: F,
  wait: number
): ((...args: Parameters<F>) => void) => {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  
  return (...args: Parameters<F>) => {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Throttle function
 */
export const throttle = <F extends (...args: any[]) => any>(
  func: F,
  limit: number
): ((...args: Parameters<F>) => void) => {
  let inThrottle = false;
  
  return (...args: Parameters<F>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Lerp (linear interpolation) between two values
 */
export const lerp = (start: number, end: number, t: number): number => {
  return start + (end - start) * t;
};

/**
 * Clamp a value between min and max
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Map a value from one range to another
 */
export const mapRange = (
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number => {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
};

/**
 * Generate points along an arc (for sun path visualization)
 */
export const generateArcPoints = (
  startAngle: number,
  endAngle: number,
  radius: number,
  centerLat: number,
  centerLng: number,
  numPoints: number = 50
): Array<{ lat: number; lng: number }> => {
  const points: Array<{ lat: number; lng: number }> = [];
  
  for (let i = 0; i <= numPoints; i++) {
    const t = i / numPoints;
    const angle = lerp(startAngle, endAngle, t);
    const lat = centerLat + radius * Math.sin(angle * (Math.PI / 180));
    const lng = centerLng + radius * Math.cos(angle * (Math.PI / 180));
    points.push({ lat, lng });
  }
  
  return points;
};

/**
 * Calculate great circle distance between two points
 */
export const haversineDistance = (
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  return R * c;
};
