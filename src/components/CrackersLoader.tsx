
import React from 'react';

interface CrackersLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
}

const CrackersLoader: React.FC<CrackersLoaderProps> = ({ 
  size = 'md', 
  message = 'Loading amazing crackers...' 
}) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'w-8 h-8';
      case 'lg':
        return 'w-20 h-20';
      default:
        return 'w-12 h-12';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      {/* Crackers burst animation */}
      <div className={`relative ${getSizeClasses()}`}>
        {/* Central cracker */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-6 bg-gradient-to-t from-red-500 to-orange-400 rounded-full animate-pulse" />
        </div>
        
        {/* Sparks/bursts radiating outward */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((rotation, index) => (
          <div
            key={index}
            className="absolute top-1/2 left-1/2 w-1 h-1"
            style={{
              transform: `rotate(${rotation}deg) translateY(-${size === 'lg' ? '32px' : size === 'sm' ? '12px' : '20px'})`,
              transformOrigin: '0 0'
            }}
          >
            <div 
              className="w-1 h-3 bg-gradient-to-t from-yellow-400 to-orange-500 rounded-full animate-bounce"
              style={{
                animationDelay: `${index * 0.1}s`,
                animationDuration: '1s'
              }}
            />
          </div>
        ))}
        
        {/* Additional sparkle effects */}
        <div className="absolute -top-2 -right-2 w-2 h-2 bg-yellow-300 rounded-full animate-ping" 
             style={{ animationDelay: '0.5s' }} />
        <div className="absolute -bottom-2 -left-2 w-1 h-1 bg-orange-400 rounded-full animate-ping" 
             style={{ animationDelay: '0.8s' }} />
        <div className="absolute top-0 left-0 w-1 h-1 bg-red-400 rounded-full animate-ping" 
             style={{ animationDelay: '1.2s' }} />
      </div>
      
      {/* Loading text */}
      <div className="mt-6 text-center">
        <div className="flex items-center gap-2 text-orange-600 font-medium">
          <span className="animate-pulse">{message}</span>
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
            <div className="w-1 h-1 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            <div className="w-1 h-1 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      </div>
      
      {/* Additional festive elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-yellow-400 rounded-full animate-ping" 
             style={{ animationDelay: '2s', animationDuration: '3s' }} />
        <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-red-400 rounded-full animate-ping" 
             style={{ animationDelay: '2.5s', animationDuration: '3s' }} />
        <div className="absolute top-2/3 left-2/3 w-1 h-1 bg-orange-400 rounded-full animate-ping" 
             style={{ animationDelay: '3s', animationDuration: '3s' }} />
      </div>
    </div>
  );
};

export default CrackersLoader;
