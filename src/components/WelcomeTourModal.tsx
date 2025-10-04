
import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, X } from 'lucide-react';

interface WelcomeTourModalProps {
  isOpen: boolean;
  onStartFilterTour: () => void;
  onSkipTour: () => void;
}

const WelcomeTourModal: React.FC<WelcomeTourModalProps> = ({ 
  isOpen, 
  onStartFilterTour, 
  onSkipTour 
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="max-w-lg mx-auto bg-white rounded-2xl shadow-2xl border-0 p-0 overflow-hidden animate-scale-in backdrop-blur-xl">
        {/* Header with gradient background */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 p-8 text-white relative">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Sparkles className="h-6 w-6" />
                </div>
                <DialogTitle className="text-2xl font-bold">Welcome to Crackers Craze!</DialogTitle>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onSkipTour}
                className="h-10 w-10 p-0 hover:bg-white/20 text-white rounded-full transition-all duration-200 hover:scale-110"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <DialogDescription className="text-orange-50 text-lg leading-relaxed">
              Discover our premium collection of festive crackers and learn how to use our powerful filtering system to find exactly what you need!
            </DialogDescription>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          <div className="text-center space-y-6">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center shadow-lg">
              <Sparkles className="h-12 w-12 text-orange-600 animate-pulse" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-gray-900">
                Ready to Explore?
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed max-w-md mx-auto">
                Would you like a quick tour to learn about our filtering options, or jump straight to browsing our products?
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <Button
              onClick={onStartFilterTour}
              className="w-full h-16 bg-green-600 hover:bg-green-700 text-white text-lg font-bold rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-xl hover:shadow-2xl"
            >
              <div className="flex items-center justify-center gap-3">
                <span>Learn Filter Options</span>
                <ArrowRight className="h-6 w-6" />
              </div>
            </Button>
            
            <Button
              onClick={onSkipTour}
              variant="outline"
              className="w-full h-16 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 font-semibold text-lg rounded-xl transition-all duration-300 hover:scale-[1.01] shadow-md hover:shadow-lg"
            >
              Skip Tour - Go to Products
            </Button>
          </div>

          <p className="text-sm text-gray-500 text-center">
            💡 You can always access the filter guide later from the help button in the header
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WelcomeTourModal;
