import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MarketItem } from '../types';
import { X } from 'lucide-react';

interface PriceChartProps {
  item: MarketItem;
  onClose: () => void;
}

const PriceChart: React.FC<PriceChartProps> = ({ item, onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1e293b] w-full max-w-3xl rounded-3xl border border-white/10 shadow-2xl p-6 relative">
        
        <button 
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-1">{item.name}</h2>
          <p className="text-emerald-400 font-mono text-lg">{String(item.price)} {item.unit}</p>
        </div>

        {/* Recharts requires LTR context for axes to render correctly in some browsers */}
        <div className="h-[300px] w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={item.history}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis 
                dataKey="date" 
                stroke="#94a3b8" 
                tick={{fill: '#94a3b8', fontSize: 12}}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                stroke="#94a3b8" 
                tick={{fill: '#94a3b8', fontSize: 12}}
                axisLine={false}
                tickLine={false}
                domain={['auto', 'auto']}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                itemStyle={{ color: '#10b981' }}
                formatter={(value: number) => [value.toLocaleString(), 'قیمت']}
              />
              <Area 
                type="monotone" 
                dataKey="price" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorPrice)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 flex justify-center gap-2">
           <button className="px-4 py-1.5 rounded-full bg-emerald-500 text-white text-xs font-bold">هفتگی</button>
           <button className="px-4 py-1.5 rounded-full bg-slate-800 text-slate-400 hover:bg-slate-700 transition-colors text-xs">ماهانه</button>
           <button className="px-4 py-1.5 rounded-full bg-slate-800 text-slate-400 hover:bg-slate-700 transition-colors text-xs">سالانه</button>
        </div>
      </div>
    </div>
  );
};

export default PriceChart;