import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Percent, Zap, Gift } from 'lucide-react';

interface BannerMessage {
  id: string;
  text: string;
  type: 'offer' | 'announcement' | 'flash';
  icon?: React.ReactNode;
}

interface RunningInfoBannerProps {
  messages?: BannerMessage[];
}

const defaultMessages: BannerMessage[] = [
  {
    id: '1',
    text: '🎆 20% OFF on all crackers! Limited time offer',
    type: 'offer',
    icon: <Percent className="h-4 w-4" />
  },
  {
    id: '2', 
    text: '🎉 Free delivery on orders above ₹3000',
    type: 'announcement',
    icon: <Gift className="h-4 w-4" />
  },
  {
    id: '3',
    text: '⚡ Flash Sale: Extra 15% off on Gift Boxes!',
    type: 'flash',
    icon: <Zap className="h-4 w-4" />
  }
];

const RunningInfoBanner: React.FC<RunningInfoBannerProps> = ({ messages = defaultMessages }) => {
  const [currentMessageIndex, setCurrentMessageIndex] = React.useState(0);

  React.useEffect(() => {
    if (messages.length > 1) {
      const interval = setInterval(() => {
        setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [messages.length]);

  if (!messages.length) return null;

  const currentMessage = messages[currentMessageIndex];

  const getBannerStyles = (type: string) => {
    switch (type) {
      case 'offer':
        return 'bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 text-white shadow-2xl';
      case 'flash':
        return 'bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 text-white animate-pulse shadow-2xl';
      case 'announcement':
        return 'bg-gradient-to-r from-green-500 via-emerald-500 to-green-600 text-white shadow-2xl';
      default:
        return 'bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 text-white shadow-2xl';
    }
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Main Banner - Increased Height */}
      <div className={`${getBannerStyles(currentMessage.type)} py-6 sm:py-8 md:py-10 px-4 sm:px-6 md:px-8 shadow-xl transition-all duration-500`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6">
            {/* Icon - Larger */}
            <div className="flex-shrink-0 p-3 sm:p-4 rounded-full bg-white/25 backdrop-blur-sm shadow-lg">
              {currentMessage.icon || <Gift className="h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10" />}
            </div>
            
            {/* Message Text - Larger */}
            <div className="flex-1 text-center">
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-wide animate-fade-in leading-tight">
                {currentMessage.text}
              </p>
            </div>

            {/* Message Type Badge - Larger */}
            <Badge 
              variant="outline" 
              className="hidden sm:flex bg-white/25 border-white/40 text-white text-sm sm:text-base font-semibold px-3 py-1.5 backdrop-blur-sm shadow-md"
            >
              {currentMessage.type.charAt(0).toUpperCase() + currentMessage.type.slice(1)}
            </Badge>
          </div>
        </div>

        {/* Enhanced Animated Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full opacity-15">
            <div className="absolute top-1/4 left-8 w-12 h-12 bg-white rounded-full animate-bounce delay-1000"></div>
            <div className="absolute top-1/2 right-1/4 w-8 h-8 bg-white rounded-full animate-bounce delay-2000"></div>
            <div className="absolute bottom-1/4 right-12 w-10 h-10 bg-white rounded-full animate-bounce delay-3000"></div>
            <div className="absolute top-3/4 left-1/3 w-6 h-6 bg-white rounded-full animate-bounce delay-4000"></div>
          </div>
        </div>
      </div>

      {/* Enhanced Message Indicators */}
      {messages.length > 1 && (
        <div className="flex justify-center gap-2 py-3 bg-background/90 backdrop-blur-sm border-b shadow-sm">
          {messages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentMessageIndex(index)}
              className={`h-2.5 w-8 sm:w-10 rounded-full transition-all duration-300 hover:scale-110 ${
                index === currentMessageIndex 
                  ? 'bg-primary shadow-md' 
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/60'
              }`}
              aria-label={`Go to message ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default RunningInfoBanner;