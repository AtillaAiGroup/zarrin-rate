import React, { useState } from 'react';
import { MarketItem, Alert } from '../types';
import { X, Bell, BellRing } from 'lucide-react';

interface AlertModalProps {
  item: MarketItem;
  onClose: () => void;
  onSave: (alert: Alert) => void;
}

const AlertModal: React.FC<AlertModalProps> = ({ item, onClose, onSave }) => {
  const currentPrice = parseFloat(String(item.price).replace(/,/g, ''));
  const [targetPrice, setTargetPrice] = useState<string>(currentPrice.toString());
  const [condition, setCondition] = useState<'above' | 'below'>('above');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const alert: Alert = {
      id: Date.now().toString(),
      itemId: item.id,
      targetPrice: parseFloat(targetPrice),
      condition,
      isActive: true
    };
    onSave(alert);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1e293b] w-full max-w-md rounded-3xl border border-white/10 shadow-2xl p-6 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6 text-emerald-400">
          <BellRing className="w-6 h-6" />
          <h2 className="text-xl font-bold text-white">تنظیم هشدار قیمت</h2>
        </div>
        
        <p className="text-slate-400 text-sm mb-6">
          هنگامی که قیمت <span className="text-white font-bold">{item.name}</span> به شرایط زیر برسد، به شما اطلاع می‌دهیم.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-slate-400 block mb-2">قیمت فعلی: {item.price}</label>
            <div className="flex gap-2 bg-slate-900/50 p-1 rounded-xl border border-slate-700">
              <button 
                type="button"
                onClick={() => setCondition('above')}
                className={`flex-1 py-2 rounded-lg text-sm transition-all ${condition === 'above' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:bg-white/5'}`}
              >
                بیشتر از
              </button>
              <button 
                 type="button"
                 onClick={() => setCondition('below')}
                 className={`flex-1 py-2 rounded-lg text-sm transition-all ${condition === 'below' ? 'bg-rose-600 text-white shadow' : 'text-slate-400 hover:bg-white/5'}`}
              >
                کمتر از
              </button>
            </div>
          </div>

          <div>
             <label className="text-xs text-slate-400 block mb-2">قیمت هدف (تومان)</label>
             <input 
               type="number" 
               value={targetPrice}
               onChange={(e) => setTargetPrice(e.target.value)}
               className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:outline-none"
             />
          </div>

          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-3.5 rounded-xl hover:shadow-lg hover:shadow-emerald-500/20 active:scale-[0.98] transition-all mt-4"
          >
            ثبت هشدار
          </button>
        </form>

      </div>
    </div>
  );
};

export default AlertModal;