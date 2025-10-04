import React, { useState, useEffect } from 'react';
import Joyride, { CallBackProps, STATUS, Step, EVENTS, ACTIONS } from 'react-joyride';

interface ModernWebsiteTourProps {
  isOpen: boolean;
  onComplete: () => void;
}

const ModernWebsiteTour: React.FC<ModernWebsiteTourProps> = ({ isOpen, onComplete }) => {
  const [run, setRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      // Small delay to ensure DOM elements are rendered
      const timer = setTimeout(() => {
        setRun(true);
        setStepIndex(0);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setRun(false);
    }
  }, [isOpen]);

  const steps: Step[] = [
    {
      target: '.product-grid',
      content: (
        <div className="space-y-3 p-2">
          <h3 className="text-lg font-bold text-orange-600 mb-2">Welcome to Crackers Craze!</h3>
          <div className="space-y-2">
            <p className="text-sm">🎆 Browse our premium collection of festive crackers</p>
            <p className="text-sm">🛒 Click "Add to Cart" on any product to start shopping</p>
            <p className="text-sm">🔍 Double-tap images to enlarge them for better viewing</p>
          </div>
        </div>
      ),
      placement: 'center',
      disableBeacon: true,
      styles: {
        options: {
          primaryColor: '#ea580c',
          width: 320,
          zIndex: 10000,
        }
      }
    },
    {
      target: 'input[placeholder*="Search"]',
      content: (
        <div className="space-y-2 p-2">
          <h4 className="font-semibold text-orange-600">🔍 Smart Search</h4>
          <p className="text-sm">Find specific crackers by typing names or descriptions here</p>
        </div>
      ),
      placement: 'bottom',
      styles: {
        options: {
          primaryColor: '#ea580c',
          width: 280,
          zIndex: 10000,
        }
      }
    },
    {
      target: '.filter-panel',
      content: (
        <div className="space-y-2 p-2">
          <h4 className="font-semibold text-orange-600">⚙️ Filters & Sorting</h4>
          <ul className="text-sm space-y-1">
            <li>• Filter by category and price range</li>
            <li>• Sort by price, name, or newest arrivals</li>
            <li>• Clear all filters anytime</li>
          </ul>
        </div>
      ),
      placement: 'bottom',
      styles: {
        options: {
          primaryColor: '#ea580c',
          width: 300,
          zIndex: 10000,
        }
      }
    },
    {
      target: '.cart-button',
      content: (
        <div className="space-y-2 p-2">
          <h4 className="font-semibold text-orange-600">🛒 Your Cart</h4>
          <p className="text-sm">View items, modify quantities, and track your total here</p>
        </div>
      ),
      placement: 'left',
      styles: {
        options: {
          primaryColor: '#ea580c',
          width: 280,
          zIndex: 10000,
        }
      }
    },
    {
      target: '.proceed-button',
      content: (
        <div className="space-y-2 p-2">
          <h4 className="font-semibold text-orange-600">✅ Checkout Process</h4>
          <div className="text-sm space-y-1">
            <p>• Add at least ₹3,000 worth of products</p>
            <p>• Click "Proceed" to select vendors</p>
            <p>• Complete your order and enjoy!</p>
          </div>
          <p className="text-xs text-gray-600 mt-2">💡 Need help? Click the guide button in the header anytime!</p>
        </div>
      ),
      placement: 'left',
      styles: {
        options: {
          primaryColor: '#ea580c',
          width: 320,
          zIndex: 10000,
        }
      }
    }
  ];

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status, action, index, type } = data;

    if (([STATUS.FINISHED, STATUS.SKIPPED] as string[]).includes(status)) {
      setRun(false);
      onComplete();
    } else if (([EVENTS.STEP_AFTER, EVENTS.TARGET_NOT_FOUND] as string[]).includes(type)) {
      const nextStepIndex = index + (action === ACTIONS.PREV ? -1 : 1);
      setStepIndex(nextStepIndex);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Minimal blur overlay - very light to avoid affecting highlighted component */}
      <div className="fixed inset-0 backdrop-blur-[2px] bg-white/10 z-[9999] transition-all duration-300" />
      
      <Joyride
        callback={handleJoyrideCallback}
        continuous={true}
        run={run}
        scrollToFirstStep={true}
        showProgress={true}
        showSkipButton={true}
        stepIndex={stepIndex}
        steps={steps}
        styles={{
          options: {
            arrowColor: '#fff',
            backgroundColor: '#fff',
            overlayColor: 'rgba(0, 0, 0, 0.01)',
            primaryColor: '#ea580c',
            textColor: '#333',
            width: 'auto',
            zIndex: 10000,
          },
          overlay: {
            mixBlendMode: 'normal',
            backgroundColor: 'transparent',
          },
          tooltip: {
            borderRadius: 16,
            fontSize: 14,
            padding: 20,
            maxWidth: '90vw',
            minWidth: '280px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.9)',
            border: '2px solid rgba(234, 88, 12, 0.2)',
            backgroundColor: '#ffffff',
            backdropFilter: 'blur(20px)',
          },
          tooltipContainer: {
            textAlign: 'left',
          },
          tooltipTitle: {
            fontSize: 16,
            fontWeight: 600,
            color: '#ea580c',
            marginBottom: 8,
          },
          buttonNext: {
            backgroundColor: '#16a34a',
            color: '#fff',
            fontSize: 14,
            fontWeight: 600,
            padding: '12px 20px',
            borderRadius: 10,
            border: 'none',
            cursor: 'pointer',
            minHeight: '44px',
            transition: 'all 0.2s ease',
            boxShadow: '0 4px 14px 0 rgba(22, 163, 74, 0.4)',
          },
          buttonBack: {
            color: '#666',
            backgroundColor: 'transparent',
            fontSize: 14,
            fontWeight: 500,
            marginRight: 12,
            padding: '12px 18px',
            minHeight: '44px',
            border: '2px solid #e5e7eb',
            borderRadius: 8,
            transition: 'all 0.2s ease',
          },
          buttonSkip: {
            color: '#666',
            backgroundColor: 'transparent',
            fontSize: 14,
            fontWeight: 500,
            padding: '12px 18px',
            minHeight: '44px',
            border: '2px solid #e5e7eb',
            borderRadius: 8,
            transition: 'all 0.2s ease',
          },
          buttonClose: {
            color: '#666',
            fontSize: 18,
            fontWeight: 500,
            padding: 12,
            minHeight: '44px',
            minWidth: '44px',
            borderRadius: 8,
            transition: 'all 0.2s ease',
          },
          spotlight: {
            borderRadius: 12,
            border: '4px solid rgba(234, 88, 12, 0.9)',
            boxShadow: '0 0 0 9999px rgba(255, 255, 255, 0.05), 0 0 50px rgba(234, 88, 12, 0.7)',
            backgroundColor: 'transparent',
          },
        }}
        locale={{
          back: 'Previous',
          close: '×',
          last: 'Finish Tour',
          next: 'Next',
          skip: 'Skip Tour',
        }}
        disableOverlayClose={false}
        disableScrollParentFix={true}
        spotlightClicks={true}
        hideBackButton={false}
        disableCloseOnEsc={false}
      />
    </>
  );
};

export default ModernWebsiteTour;
