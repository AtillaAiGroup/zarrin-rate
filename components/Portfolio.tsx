import React from 'react';
import { MarketItem, Holding } from '../types';
import { PieChart, Wallet, CreditCard, ArrowUpRight } from 'lucide-react';

interface PortfolioProps {
  balance: number;
  holdings: Holding[];
  items: MarketItem[];
}

const Portfolio: React.FC<PortfolioProps> = ({ balance, holdings, items }) => {
  // Calculate total portfolio value
  const holdingsValue = holdings.reduce((total, holding) => {
    const item = items.find(i => i.id === holding.itemId);
    if (item) {
      const price = parseFloat(String(item.price).replace(/,/g, ''));
      return total + (price * holding.amount);
    }
    return total;
  }, 0);

  const totalNetWorth = balance + holdingsValue;

  return (
    <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 mb-8 shadow-2xl relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-6 text-slate-300">
          <PieChart size={20} className="text-emerald-400" />
          <h2 className="text-lg font-bold">کیف پول سرمایه شما</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Balance Card */}
          <div className="col-span-1 md:col-span-2 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 shadow-lg shadow-emerald-500/20 text-white relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <CreditCard size={120} />
             </div>
             
             <div className="relative z-10">
               <p className="text-emerald-100 text-sm mb-1 font-medium">ارزش کل دارایی‌ها</p>
               <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
                 {totalNetWorth.toLocaleString()} <span className="text-lg font-normal opacity-80">تومان</span>
               </h3>
               
               <div className="flex gap-4">
                 <div className="bg-white/10 rounded-lg px-3 py-2 backdrop-blur-sm">
                   <p className="text-[10px] text-emerald-100">موجودی نقد</p>
                   <p className="font-bold">{balance.toLocaleString()}</p>
                 </div>
                 <div className="bg-white/10 rounded-lg px-3 py-2 backdrop-blur-sm">
                   <p className="text-[10px] text-emerald-100">ارزش سهام</p>
                   <p className="font-bold">{holdingsValue.toLocaleString()}</p>
                 </div>
               </div>
             </div>
          </div>

          {/* Holdings List */}
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-white/5 flex flex-col h-full">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-sm font-bold text-slate-300">دارایی‌های من</h4>
              <button className="text-[10px] bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded-md transition-colors text-slate-300">مشاهده همه</button>
            </div>
            
            <div className="flex-1 overflow-y-auto max-h-[140px] space-y-2 pr-1 custom-scrollbar">
              {holdings.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 text-xs gap-2">
                   <Wallet size={24} className="opacity-50" />
                   <p>هنوز دارایی ندارید</p>
                </div>
              ) : (
                holdings.map(holding => {
                  const item = items.find(i => i.id === holding.itemId);
                  if (!item) return null;
                  const currentPrice = parseFloat(String(item.price).replace(/,/g, ''));
                  const totalVal = currentPrice * holding.amount;
                  return (
                    <div key={holding.itemId} className="flex justify-between items-center bg-slate-900/50 p-2 rounded-lg border border-white/5">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-8 bg-amber-500 rounded-full"></div>
                        <div>
                          <p className="text-xs font-bold text-slate-200">{item.name}</p>
                          <p className="text-[10px] text-slate-500">{holding.amount} واحد</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-emerald-400">{totalVal.toLocaleString()}</p>
                        <p className="text-[10px] text-slate-500">تومان</p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;