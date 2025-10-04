
// Performance monitoring and optimization utilities

export interface PerformanceMetrics {
  pageLoadTime: number;
  apiResponseTime: number;
  renderTime: number;
  memoryUsage?: number;
}

class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: Map<string, PerformanceMetrics> = new Map();
  
  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  // Measure page load performance
  measurePageLoad(pageName: string): void {
    if (typeof window !== 'undefined' && window.performance) {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const loadTime = navigation.loadEventEnd - navigation.fetchStart;
      
      this.updateMetrics(pageName, { pageLoadTime: loadTime });
      
      // Log performance warning if load time > 3 seconds
      if (loadTime > 3000) {
        console.warn(`Slow page load detected for ${pageName}: ${loadTime}ms`);
      }
    }
  }

  // Measure API response time
  measureApiCall<T>(
    apiCall: () => Promise<T>,
    endpoint: string
  ): Promise<T> {
    const startTime = performance.now();
    
    return apiCall().then(result => {
      const endTime = performance.now();
      const responseTime = endTime - startTime;
      
      this.updateMetrics(`api_${endpoint}`, { apiResponseTime: responseTime });
      
      // Log slow API warning if > 2 seconds
      if (responseTime > 2000) {
        console.warn(`Slow API response for ${endpoint}: ${responseTime}ms`);
      }
      
      return result;
    });
  }

  // Measure component render time
  measureRender(componentName: string, renderFn: () => void): void {
    const startTime = performance.now();
    renderFn();
    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    this.updateMetrics(`component_${componentName}`, { renderTime });
    
    // Log slow render warning if > 100ms
    if (renderTime > 100) {
      console.warn(`Slow render detected for ${componentName}: ${renderTime}ms`);
    }
  }

  // Get memory usage (if available)
  getMemoryUsage(): number | undefined {
    if (typeof window !== 'undefined' && 'memory' in performance) {
      return (performance as any).memory.usedJSHeapSize;
    }
    return undefined;
  }

  // Update metrics for a given key
  private updateMetrics(key: string, newMetrics: Partial<PerformanceMetrics>): void {
    const existing = this.metrics.get(key) || {
      pageLoadTime: 0,
      apiResponseTime: 0,
      renderTime: 0
    };
    
    this.metrics.set(key, { ...existing, ...newMetrics });
  }

  // Get all metrics
  getAllMetrics(): Map<string, PerformanceMetrics> {
    return new Map(this.metrics);
  }

  // Export metrics for monitoring services
  exportMetrics(): Record<string, PerformanceMetrics> {
    return Object.fromEntries(this.metrics);
  }

  // Clear metrics
  clearMetrics(): void {
    this.metrics.clear();
  }
}

// Export singleton instance
export const performanceMonitor = PerformanceMonitor.getInstance();

// React hook for performance monitoring
export const usePerformanceMonitoring = (componentName: string) => {
  const measureRender = (renderFn: () => void) => {
    performanceMonitor.measureRender(componentName, renderFn);
  };

  const measureApiCall = <T>(apiCall: () => Promise<T>, endpoint: string) => {
    return performanceMonitor.measureApiCall(apiCall, endpoint);
  };

  return { measureRender, measureApiCall };
};

// Debounce utility for performance optimization
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Throttle utility for performance optimization
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};
