// Motivational quote component
import React, { useState, useEffect } from 'react';

const quotes = [
  "Every sunrise is an invitation to brighten someone's day",
  "The sun watches what I do, but the moon knows all my secrets",
  "Wake up early. Drink coffee. Work hard. Be ambitious. Keep your priorities straight.",
  "There's always a sunrise and always a sunset, and it's up to you to choose to be there for it",
  "The sunrise, of course, doesn't care if we watch it or not. It will keep on being beautiful, even if no one bothers to look at it",
  "Every sunrise is a poem written on the earth with words of light",
  "The same sun that rises here will greet every corner of the world",
  "Don't forget: beautiful sunsets need cloudy skies",
  "The breeze at dawn has secrets to tell you. Don't go back to sleep",
  "May every sunrise hold more promise and every sunset hold more peace",
  "Let the morning sky remind you that every day is a new beginning",
  "The sun will rise and set regardless. What we choose to do with the light while it's here is up to us",
  "Each sunrise brings a new day filled with new hopes for a new beginning",
  "The darkness that follows a sunset is never so dark that it can change the inevitability of a sunrise",
  "A single sunbeam is enough to drive away many shadows"
];

interface MotivationalQuoteProps {
  visitedCount?: number;
  totalCountries?: number;
}

const MotivationalQuote: React.FC<MotivationalQuoteProps> = ({
  visitedCount = 0,
  totalCountries = 195,
}) => {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  
  // Rotate quotes every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
        setIsVisible(true);
      }, 500);
    }, 10000);
    
    return () => clearInterval(interval);
  }, []);
  
  // Personal progress quote
  const progressQuote = visitedCount > 0 
    ? `You've explored sunrises in ${visitedCount} location${visitedCount > 1 ? 's' : ''}. The world has ${totalCountries} countries waiting.`
    : "Start your journey to experience sunrises around the world";
  
  return (
    <div className="glass-panel p-6 space-y-4">
      {/* Main motivational quote */}
      <div 
        className={`transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="text-center">
          <div className="text-4xl mb-4">✨</div>
          <blockquote className="text-lg font-display italic text-white leading-relaxed">
            "{quotes[currentQuoteIndex]}"
          </blockquote>
        </div>
      </div>
      
      {/* Progress indicator */}
      {visitedCount > 0 && (
        <div className="pt-4 border-t border-white/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-secondary">Your Journey</span>
            <span className="text-sm font-mono font-semibold text-horizon-blue">
              {visitedCount} / {totalCountries}
            </span>
          </div>
          <div className="relative h-2 bg-deep-space rounded-full overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-sunrise-orange to-golden-yellow transition-all duration-1000"
              style={{ width: `${(visitedCount / totalCountries) * 100}%` }}
            />
          </div>
          <p className="text-xs text-text-secondary mt-2 text-center">
            {progressQuote}
          </p>
        </div>
      )}
      
      {/* Quote indicators */}
      <div className="flex justify-center gap-1.5 pt-2">
        {quotes.slice(0, 5).map((_, index) => (
          <div
            key={index}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              index === currentQuoteIndex % 5
                ? 'bg-sunrise-orange w-6'
                : 'bg-white/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default MotivationalQuote;
