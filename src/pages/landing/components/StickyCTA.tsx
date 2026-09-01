import React, { useEffect, useState } from 'react';
import { MessageCircle, LayoutGrid } from 'lucide-react';

interface StickyCTAProps {
  onBrowse: () => void;
}

// Appears only after the visitor has scrolled past the hero, so it never
// covers the first screen or competes with the hero's own call to action.
// Almost all of our traffic is mobile, where the page is long enough that a
// visitor deep in the FAQ has no CTA in view otherwise.
export const StickyCTA: React.FC<StickyCTAProps> = ({ onBrowse }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-purple-100 px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center gap-2">
        <button
          onClick={onBrowse}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-[#B24BF3] hover:bg-[#9f35e3] text-white font-bold text-xs cursor-pointer transition-colors"
        >
          <LayoutGrid className="w-4 h-4" />
          Browse Products
        </button>
        <a
          href="https://wa.me/211911267703?text=Hi%20Juba%20Fashion%20Hub%2C%20I%27d%20like%20help%20choosing%20a%20product."
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Ask
        </a>
      </div>
    </div>
  );
};
