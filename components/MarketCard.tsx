
import React from 'react';
import { MarketItem } from '../types';
import { TrendingUp, TrendingDown, Minus, DollarSign, Coins, Gem, Bitcoin, BarChart2, Bell, Briefcase } from 'lucide-react';

interface MarketCardProps {
  item: MarketItem;
  onShowChart: (item: MarketItem) => void;
  onSetAlert: (item: MarketItem) => void;
  onTrade: (item: MarketItem) => void;
}

const getIcon = (id: string) => {
  if (id.includes('coin') || id.includes('sekee')) return <Coins className="w-6 h-6 text-yellow-500" />;
  if (id.includes('gold') || id.includes('tala')) return <Gem className="w-6 h-6 text-amber-400" />;
  if (id.includes('bit') || id.includes('btc')) return <Bitcoin className="w-6 h-6 text-orange-500" />;
  return <DollarSign className="w-6 h-6 text-emerald-400" />;
};

const MarketCard: React.FC<MarketCardProps> = ({ item, onShowChart, onSetAlert, onTrade }) => {
  const isPositive = item.trend === 'up';
  const isNeutral = item.trend === 'neutral';

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white/5 p-6 backdrop-blur-lg border border-white/10 transition-all duration-300 hover:bg-white/10 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1">
      <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 rounded-full bg-gradient-to-br from-white/5 to-transparent blur-2xl group-hover:from-emerald-500/20 transition-all"></div>
      
      <div className="relative flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 shadow-inner">
            {getIcon(item.id.toLowerCase())}
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">{item.name}</h3>
            <span className="text-xs text-slate-400 font-mono tracking-wider opacity-80">{item.englishName}</span>
          </div>
        </div>
        
        <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${
          isPositive 
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
            : isNeutral 
              ? 'bg-slate-500/10 text-slate-400 border-slate-500/20'
              : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
        }`}>
          {isPositive ? <TrendingUp size={14} /> : isNeutral ? <Minus size={14} /> : <TrendingDown size={14} />}
          <span dir="ltr">{item.changePercent}%</span>
        </div>
      </div>

      <div className="space-y-1 mb-4">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-black text-white tracking-tight">{item.price}</span>
          <span className="text-sm text-slate-400">{item.unit}</span>
        </div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-xs text-slate-500">آخرین بروزرسانی</span>
          <span className="text-xs text-slate-400 font-mono">{item.lastUpdated}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-4 gap-2 mt-4 opacity-90 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={() => onShowChart(item)}
          className="col-span-1 flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-slate-700/30 hover:bg-slate-700 text-slate-400 hover:text-white text-[10px] transition-colors"
          title="نمودار"
        >
          <BarChart2 size={16} />
        </button>
        <button 
           onClick={() => onSetAlert(item)}
           className="col-span-1 flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-slate-700/30 hover:bg-slate-700 text-slate-400 hover:text-white text-[10px] transition-colors"
           title="هشدار"
        >
          <Bell size={16} />
        </button>
        <button 
           onClick={() => onTrade(item)}
           className="col-span-2 flex items-center justify-center gap-2 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-900 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all active:scale-95"
        >
          <Briefcase size={16} />
          معامله
        </button>
      </div>
    </div>
  );
};

export default MarketCard;
