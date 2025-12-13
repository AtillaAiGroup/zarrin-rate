
import React from 'react';

interface NewsTickerProps {
  items: string[];
}

const NewsTicker: React.FC<NewsTickerProps> = ({ items }) => {
  if (items.length === 0) return null;

  return (
    <div className="w-full bg-slate-950 border-b border-white/5 py-2 overflow-hidden relative z-40">
      <div className="flex whitespace-nowrap animate-marquee hover:pause-animation">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center mx-8">
            <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3 animate-pulse"></span>
            <span className="text-xs text-slate-300 font-medium">{item}</span>
          </div>
        ))}
        {/* Duplicate for seamless loop */}
        {items.map((item, idx) => (
          <div key={`dup-${idx}`} className="flex items-center mx-8">
            <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3 animate-pulse"></span>
            <span className="text-xs text-slate-300 font-medium">{item}</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(50%); } 
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .pause-animation {
            animation-play-state: paused;
        }
        /* RTL Marquee needs positive translation for 'flowing' effect usually, but depends on dir */
      `}</style>
    </div>
  );
};

export default NewsTicker;
