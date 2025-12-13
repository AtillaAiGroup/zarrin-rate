import React, { useState, useEffect } from 'react';
import { MarketItem } from '../types';
import { ArrowLeftRight, Calculator } from 'lucide-react';

interface ConverterProps {
  items: MarketItem[];
}

const parsePrice = (priceStr: string | number): number => {
  return parseFloat(String(priceStr).replace(/,/g, ''));
};

const Converter: React.FC<ConverterProps> = ({ items }) => {
  const [amount, setAmount] = useState<number>(1);
  const [fromId, setFromId] = useState<string>('');
  const [toId, setToId] = useState<string>('toman'); // Default target: Toman
  const [result, setResult] = useState<string>('0');

  // Add Toman as a base currency for conversion logic
  const conversionItems = [
    { id: 'toman', name: 'تومان ایران', price: '1', unit: 'تومان' },
    ...items
  ];

  useEffect(() => {
    if (items.length > 0 && !fromId) {
      setFromId(items[0]?.id || '');
    }
  }, [items, fromId]);

  useEffect(() => {
    const fromItem = conversionItems.find(i => i.id === fromId);
    const toItem = conversionItems.find(i => i.id === toId);

    if (fromItem && toItem) {
      const fromPrice = parsePrice(fromItem.price);
      const toPrice = parsePrice(toItem.price);

      // Conversion Logic: (Amount * FromPrice) / ToPrice
      const value = (amount * fromPrice) / toPrice;
      
      setResult(value.toLocaleString(undefined, { maximumFractionDigits: 2 }));
    }
  }, [amount, fromId, toId, items]);

  if (items.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-10 shadow-xl">
      <div className="flex items-center gap-2 mb-6 text-emerald-400">
        <Calculator size={20} />
        <h3 className="text-lg font-bold">مبدل سریع ارز و طلا</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
        
        {/* FROM */}
        <div className="space-y-2">
          <label className="text-xs text-slate-400 block">تبدیل از</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <select
              value={fromId}
              onChange={(e) => setFromId(e.target.value)}
              className="bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              {conversionItems.map(item => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* ICON */}
        <div className="flex justify-center md:pb-3 text-slate-500">
          <ArrowLeftRight className="hidden md:block" />
          <div className="md:hidden rotate-90 my-2"><ArrowLeftRight /></div>
        </div>

        {/* TO */}
        <div className="space-y-2">
          <label className="text-xs text-slate-400 block">به</label>
          <div className="flex gap-2 relative">
             <div className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-emerald-300 font-mono text-lg font-bold flex items-center">
                {result}
             </div>
             <select
              value={toId}
              onChange={(e) => setToId(e.target.value)}
              className="bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 cursor-pointer w-32"
            >
              {conversionItems.map(item => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Converter;