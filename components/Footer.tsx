import React from 'react';
import { ExternalLink } from 'lucide-react';

interface FooterProps {
  sources: { title: string; uri: string }[];
}

const Footer: React.FC<FooterProps> = ({ sources }) => {
  if (sources.length === 0) return null;

  return (
    <footer className="mt-12 pt-6 border-t border-white/5 text-center">
      <p className="text-slate-500 text-sm mb-3">منابع نرخ‌دهی لحظه‌ای</p>
      <div className="flex flex-wrap justify-center gap-4">
        {sources.map((source, idx) => (
          <a 
            key={idx} 
            href={source.uri} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-emerald-400/80 hover:text-emerald-300 transition-colors bg-emerald-900/10 px-3 py-1.5 rounded-full border border-emerald-500/10"
          >
            <span>{source.title.length > 30 ? source.title.substring(0, 30) + '...' : source.title}</span>
            <ExternalLink size={10} />
          </a>
        ))}
      </div>
      <p className="text-[10px] text-slate-600 mt-4">
        تمامی قیمت‌ها به صورت تقریبی و بر اساس جستجوی لحظه‌ای وب محاسبه شده‌اند.
      </p>
    </footer>
  );
};

export default Footer;