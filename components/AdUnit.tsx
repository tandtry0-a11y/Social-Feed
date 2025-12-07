import React, { useEffect, useRef, useState } from 'react';

/**
 * Renders the specific ad code required.
 * Uses IntersectionObserver to only inject the script when the ad is close to the viewport.
 * This prevents the browser from crashing due to 1000+ simultaneous network requests.
 */
export const AdUnit: React.FC = () => {
  const containerRef = useRef<HTMLModElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isLoaded && containerRef.current) {
            setIsLoaded(true);
            
            // Create the script element programmatically to ensure execution
            const script = document.createElement('script');
            script.src = "//data527.click/js/responsive.js";
            script.async = true;
            
            // Append script inside the <ins> tag as per the required structure
            containerRef.current.appendChild(script);
            
            observer.disconnect();
          }
        });
      },
      { rootMargin: '200px' } // Load slightly before it comes into view
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [isLoaded]);

  return (
    <div className="w-full min-h-[250px] bg-gray-50 flex items-center justify-center border-t border-gray-100 overflow-hidden">
        {/* 
          Exact Ad Code Requirement:
          <ins style="width: 0px;height:0px" data-width="0" data-height="0" class="xda6348fd57" data-domain="//data527.click" data-affquery="/52e71dfd78914c08a980/da6348fd57/?placementName=default">
            <script src="//data527.click/js/responsive.js" async></script>
          </ins>
        */}
        <ins
          ref={containerRef}
          style={{ width: '0px', height: '0px' }}
          data-width="0"
          data-height="0"
          className="xda6348fd57 block" // Ensure block display to hold content if script expands it
          data-domain="//data527.click"
          data-affquery="/52e71dfd78914c08a980/da6348fd57/?placementName=default"
        >
          {/* Script is injected via useEffect to ensure React executes it properly */}
        </ins>
        
        {/* Placeholder while loading or if ad fails to fill */}
        {!isLoaded && <span className="text-xs text-gray-300">Advertisement Loading...</span>}
    </div>
  );
};