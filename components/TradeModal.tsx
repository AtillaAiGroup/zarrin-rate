import React, { useState, useEffect } from 'react';
import { MarketItem, Holding } from '../types';
import { X, ArrowRightLeft, Briefcase, Loader2, CheckCircle2 } from 'lucide-react';

interface TradeModalProps {
  item: MarketItem;
  currentHolding?: Holding;
  userBalance: number;
  onClose: () => void;
  onExecute: (type: 'buy' | 'sell', amount: number, totalCost: number) => Promise<void>;
}

const TradeModal: React.FC<TradeModalProps> = ({ item, currentHolding, userBalance, onClose, onExecute }) => {
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState<string>('1');
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);

  // Parse price (remove commas) - Defensive coding
  const unitPrice = parseFloat(String(item.price).replace(/,/g, ''));
  const parsedAmount = parseFloat(amount) || 0;
  const totalCost = parsedAmount * unitPrice;

  const canAfford = tradeType === 'buy' ? userBalance >= totalCost : true;
  const hasAsset = tradeType === 'sell' ? (currentHolding?.amount || 0) >= parsedAmount : true;
  const isValid = parsedAmount > 0 && canAfford && hasAsset;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setLoading(true);
    // Simulate API delay
    setTimeout(async () => {
      await onExecute(tradeType, parsedAmount, totalCost);
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
         onClose();
      }, 2000);
    }, 1500);
  };

  if (success) {
    return (
      <div className="fixed inset-0 z-[80] flex items-center justify-center px-4 bg-black/80 backdrop-blur-sm">
        <div className="bg-[#1e293b] w-full max-w-sm rounded-3xl border border-emerald-500/50 shadow-2xl p-8 text-center animate-in zoom-in duration-300">
          <div className="mx-auto w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
             <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">تراکنش موفق</h2>
          <p className="text-slate-400">سفارش شما با موفقیت ثبت شد.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#1e293b] w-full max-w-md rounded-3xl border border-white/10 shadow-2xl overflow-hidden relative">
        <button 
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="p-6 pb-0">
          <div className="flex items-center gap-3 mb-6">
             <div className="p-3 bg-amber-500/10 rounded-xl">
               <Briefcase className="w-6 h-6 text-amber-500" />
             </div>
             <div>
               <h2 className="text-xl font-bold text-white">معامله {item.name}</h2>
               <p className="text-xs text-slate-400 font-mono">قیمت واحد: {item.price} {item.unit}</p>
             </div>
          </div>

          {/* Tabs */}
          <div className="flex p-1 bg-slate-900/50 rounded-xl mb-6 border border-slate-700">
            <button 
              onClick={() => setTradeType('buy')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${tradeType === 'buy' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              خرید
            </button>
            <button 
              onClick={() => setTradeType('sell')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${tradeType === 'sell' ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              فروش
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
               <div className="flex justify-between text-xs text-slate-400">
                 <label>مقدار (واحد)</label>
                 <span>موجودی شما: {tradeType === 'sell' ? `${currentHolding?.amount || 0} واحد` : `${userBalance.toLocaleString()} تومان`}</span>
               </div>
               <div className="relative">
                 <input 
                   type="number"
                   step="any"
                   value={amount}
                   onChange={(e) => setAmount(e.target.value)}
                   className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 text-xl font-bold text-white focus:border-emerald-500 focus:outline-none transition-colors"
                 />
                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">
                   {item.englishName}
                 </span>
               </div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-4 border border-white/5 space-y-3">
               <div className="flex justify-between items-center text-sm">
                 <span className="text-slate-400">قیمت کل تخمینی</span>
                 <span className="text-white font-bold text-lg">{totalCost.toLocaleString()} <span className="text-xs font-normal text-slate-500">تومان</span></span>
               </div>
               <div className="flex justify-between items-center text-xs text-slate-500 border-t border-white/5 pt-2">
                 <span>کارمزد شبکه (شبیه‌سازی)</span>
                 <span>{(totalCost * 0.001).toLocaleString()} تومان</span>
               </div>
            </div>

            {!canAfford && tradeType === 'buy' && (
              <p className="text-rose-500 text-xs text-center bg-rose-500/10 py-2 rounded-lg border border-rose-500/20">
                موجودی کیف پول کافی نیست.
              </p>
            )}
            
            {!hasAsset && tradeType === 'sell' && (
              <p className="text-rose-500 text-xs text-center bg-rose-500/10 py-2 rounded-lg border border-rose-500/20">
                موجودی این دارایی کافی نیست.
              </p>
            )}
          </form>
        </div>

        <div className="p-6 bg-slate-900/50 border-t border-white/5 mt-6">
           <button 
             onClick={handleSubmit}
             disabled={!isValid || loading}
             className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all
               ${!isValid ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 
                 tradeType === 'buy' 
                   ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:shadow-lg hover:shadow-emerald-500/20 text-white' 
                   : 'bg-gradient-to-r from-rose-500 to-red-500 hover:shadow-lg hover:shadow-rose-500/20 text-white'
               }`}
           >
             {loading ? <Loader2 className="animate-spin" /> : <ArrowRightLeft size={20} />}
             {loading ? 'در حال پردازش...' : (tradeType === 'buy' ? 'ثبت سفارش خرید' : 'ثبت سفارش فروش')}
           </button>
        </div>

      </div>
    </div>
  );
};

export default TradeModal;