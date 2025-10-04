import React, { useState, useEffect } from 'react';
import Joyride, { CallBackProps, STATUS, Step, EVENTS, ACTIONS } from 'react-joyride';

interface FilterTourProps {
  isOpen: boolean;
  onComplete: () => void;
}

const FilterTour: React.FC<FilterTourProps> = ({ isOpen, onComplete }) => {
  const [run, setRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setRun(true);
        setStepIndex(0);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setRun(false);
    }
  }, [isOpen]);

  const steps: Step[] = [
    {
      target: 'input[placeholder*="Search"]',
      content: (
        <div className="space-y-4 p-3">
          <h3 className="text-xl font-bold text-orange-600 mb-3">🔍 Smart Search</h3>
          <div className="space-y-3">
            <p className="text-sm leading-relaxed">Type product names like "Rocket", "Sparkler", or "Kids"</p>
            <p className="text-sm leading-relaxed">Search descriptions for specific effects or features</p>
            <div className="bg-orange-50 p-3 rounded-lg">
              <p className="text-sm font-semibold text-orange-700">Try it: Type "sound" to find all sound crackers!</p>
            </div>
          </div>
        </div>
      ),
      placement: 'bottom',
      disableBeacon: true,
      styles: {
        options: {
          primaryColor: '#ea580c',
          width: 360,
          zIndex: 10000,
        }
      }
    },
    {
      target: '.filter-panel',
      content: (
        <div className="space-y-4 p-3">
          <h3 className="text-xl font-bold text-orange-600 mb-3">⚙️ Filters Overview</h3>
          <div className="space-y-3">
            <p className="text-sm leading-relaxed">Use these filters to narrow down your search:</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="bg-orange-50 p-2 rounded">
                <strong>Category:</strong> Browse by type
              </div>
              <div className="bg-orange-50 p-2 rounded">
                <strong>Price Range:</strong> Set budget
              </div>
              <div className="bg-orange-50 p-2 rounded">
                <strong>Sort By:</strong> Organize results
              </div>
              <div className="bg-orange-50 p-2 rounded">
                <strong>Order:</strong> Ascending/descending
              </div>
            </div>
          </div>
        </div>
      ),
      placement: 'bottom',
      styles: {
        options: {
          primaryColor: '#ea580c',
          width: 380,
          zIndex: 10000,
        }
      }
    },
    {
      target: '[data-tour="category-selector"]',
      content: (
        <div className="space-y-3 p-3">
          <h4 className="text-lg font-bold text-orange-600">📂 Category Filter</h4>
          <p className="text-sm leading-relaxed">Select from our organized categories:</p>
          <div className="grid grid-cols-2 gap-1 text-xs bg-orange-50 p-3 rounded-lg">
            <span className="py-1">• Sound Crackers</span>
            <span className="py-1">• Sparklers</span>
            <span className="py-1">• Rockets</span>
            <span className="py-1">• Fountains</span>
            <span className="py-1">• Chakras</span>
            <span className="py-1">• Kids Special</span>
            <span className="py-1">• Fancy Items</span>
            <span className="py-1">• Gift Boxes</span>
          </div>
        </div>
      ),
      placement: 'bottom',
      styles: {
        options: {
          primaryColor: '#ea580c',
          width: 340,
          zIndex: 10000,
        }
      }
    },
    {
      target: '[data-tour="price-range"]',
      content: (
        <div className="space-y-3 p-3">
          <h4 className="text-lg font-bold text-orange-600">💰 Price Range</h4>
          <div className="space-y-2">
            <p className="text-sm leading-relaxed">Drag the slider to set your budget range</p>
            <div className="bg-orange-50 p-3 rounded-lg">
              <p className="text-sm"><strong>Range:</strong> ₹0 - ₹500</p>
              <p className="text-sm font-medium text-orange-700">Perfect for finding crackers within your budget!</p>
            </div>
          </div>
        </div>
      ),
      placement: 'bottom',
      styles: {
        options: {
          primaryColor: '#ea580c',
          width: 320,
          zIndex: 10000,
        }
      }
    },
    {
      target: '[data-tour="sort-by"]',
      content: (
        <div className="space-y-3 p-3">
          <h4 className="text-lg font-bold text-orange-600">🔄 Sort Options</h4>
          <div className="space-y-2">
            <div className="bg-orange-50 p-3 rounded-lg space-y-1">
              <p className="text-sm"><strong>Price:</strong> Low to high or high to low</p>
              <p className="text-sm"><strong>Name:</strong> Alphabetical order</p>
              <p className="text-sm"><strong>Newest:</strong> Latest arrivals first</p>
            </div>
          </div>
        </div>
      ),
      placement: 'bottom',
      styles: {
        options: {
          primaryColor: '#ea580c',
          width: 320,
          zIndex: 10000,
        }
      }
    },
    {
      target: '[data-tour="sort-order"]',
      content: (
        <div className="space-y-3 p-3">
          <h4 className="text-lg font-bold text-orange-600">📊 Sort Order</h4>
          <div className="space-y-2">
            <div className="bg-orange-50 p-3 rounded-lg space-y-1">
              <p className="text-sm"><strong>Ascending:</strong> Lowest to highest</p>
              <p className="text-sm"><strong>Descending:</strong> Highest to lowest</p>
            </div>
            <p className="text-xs text-gray-600">Works with any sort option above!</p>
          </div>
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
      target: '.product-grid',
      content: (
        <div className="space-y-4 p-3">
          <h3 className="text-xl font-bold text-orange-600 mb-3">✨ Pro Filter Tips</h3>
          <div className="space-y-3 text-sm">
            <div className="bg-gradient-to-r from-orange-50 to-red-50 p-3 rounded-lg">
              <p className="font-semibold mb-2">🎯 <strong>Combine filters:</strong></p>
              <p>Use category + price range together for precise results</p>
            </div>
            <div className="bg-gradient-to-r from-orange-50 to-red-50 p-3 rounded-lg">
              <p className="font-semibold mb-2">🏷️ <strong>Active filters:</strong></p>
              <p>See applied filters as badges below the filter panel</p>
            </div>
            <div className="bg-gradient-to-r from-orange-50 to-red-50 p-3 rounded-lg">
              <p className="font-semibold mb-2">🗑️ <strong>Clear all:</strong></p>
              <p>Reset all filters with one click</p>
            </div>
          </div>
          <div className="mt-4 p-3 bg-gradient-to-r from-orange-100 to-red-100 rounded-lg">
            <p className="text-sm font-bold text-orange-800">
              Try this: Select "Kids Special" category and set price to ₹50-₹150!
            </p>
          </div>
        </div>
      ),
      placement: 'center',
      styles: {
        options: {
          primaryColor: '#ea580c',
          width: 420,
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
      <div className="fixed inset-0 backdrop-blur-[2px] bg-white/10 z-[9999] transition-all duration-500" />
      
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
            padding: 0,
            maxWidth: '95vw',
            minWidth: '320px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.9)',
            border: '3px solid rgba(234, 88, 12, 0.3)',
            overflow: 'hidden',
            backgroundColor: '#ffffff',
            backdropFilter: 'blur(20px)',
          },
          tooltipContainer: {
            textAlign: 'left',
          },
          tooltipContent: {
            padding: 0,
          },
          tooltipTitle: {
            fontSize: 18,
            fontWeight: 700,
            color: '#ea580c',
            marginBottom: 12,
          },
          tooltipFooter: {
            marginTop: 16,
            padding: '16px 20px',
            backgroundColor: '#fafafa',
            borderTop: '1px solid #e5e7eb',
          },
          buttonNext: {
            backgroundColor: '#16a34a',
            color: '#fff',
            fontSize: 14,
            fontWeight: 700,
            padding: '14px 24px',
            borderRadius: 12,
            border: 'none',
            cursor: 'pointer',
            minHeight: '48px',
            minWidth: '100px',
            transition: 'all 0.2s ease',
            boxShadow: '0 4px 14px 0 rgba(22, 163, 74, 0.4)',
          },
          buttonBack: {
            color: '#666',
            backgroundColor: 'transparent',
            fontSize: 14,
            fontWeight: 600,
            marginRight: 12,
            padding: '14px 20px',
            minHeight: '48px',
            border: '2px solid #e5e7eb',
            borderRadius: 10,
            transition: 'all 0.2s ease',
          },
          buttonSkip: {
            color: '#666',
            backgroundColor: 'transparent',
            fontSize: 14,
            fontWeight: 600,
            padding: '14px 20px',
            minHeight: '48px',
            border: '2px solid #e5e7eb',
            borderRadius: 10,
            transition: 'all 0.2s ease',
          },
          buttonClose: {
            color: '#666',
            fontSize: 20,
            fontWeight: 600,
            padding: 14,
            minHeight: '48px',
            minWidth: '48px',
            borderRadius: 10,
            transition: 'all 0.2s ease',
          },
          spotlight: {
            borderRadius: 12,
            border: '4px solid rgba(234, 88, 12, 0.9)',
            boxShadow: '0 0 0 9999px rgba(255, 255, 255, 0.05), 0 0 60px rgba(234, 88, 12, 0.8)',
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

export default FilterTour;
