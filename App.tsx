import React, { useEffect, useState, useCallback } from 'react';
import { fetchLiveMarketData } from './services/geminiService';
import { MarketItem, ApiResponse, Alert, Holding } from './types';
import MarketCard from './components/MarketCard';
import Footer from './components/Footer';
import Converter from './components/Converter';
import PriceChart from './components/PriceChart';
import AlertModal from './components/AlertModal';
import TradeModal from './components/TradeModal';
import Portfolio from './components/Portfolio';
import NewsTicker from './components/NewsTicker';
import { RefreshCw, Wallet, AlertCircle, Bell, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [items, setItems] = useState<MarketItem[]>([]);
  const [marketStatus, setMarketStatus] = useState<string>('');
  const [sources, setSources] = useState<{ title: string; uri: string }[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // User State (Mock)
  const [balance, setBalance] = useState<number>(500000000); // 500 Million Tomans initial
  const [holdings, setHoldings] = useState<Holding[]>([]);

  // Modals
  const [selectedChartItem, setSelectedChartItem] = useState<MarketItem | null>(null);
  const [selectedAlertItem, setSelectedAlertItem] = useState<MarketItem | null>(null);
  const [selectedTradeItem, setSelectedTradeItem] = useState<MarketItem | null>(null);

  // Alerts State
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [notifications, setNotifications] = useState<string[]>([]);

  // Check alerts against new data
  const checkAlerts = (currentItems: MarketItem[]) => {
    const newNotifications: string[] = [];
    
    alerts.forEach(alert => {
      const item = currentItems.find(i => i.id === alert.itemId);
      if (item && alert.isActive) {
        // Safe Parse
        const currentPrice = parseFloat(String(item.price).replace(/,/g, ''));
        
        if (alert.condition === 'above' && currentPrice >= alert.targetPrice) {
          newNotifications.push(`هشدار: ${item.name} به بالای ${alert.targetPrice.toLocaleString()} رسید.`);
        } else if (alert.condition === 'below' && currentPrice <= alert.targetPrice) {
          newNotifications.push(`هشدار: ${item.name} به زیر ${alert.targetPrice.toLocaleString()} رسید.`);
        }
      }
    });

    if (newNotifications.length > 0) {
      setNotifications(prev => [...newNotifications, ...prev]);
      // Auto-clear notifications after 8 seconds
      setTimeout(() => {
        setNotifications([]);
      }, 8000);
    }
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data: ApiResponse = await fetchLiveMarketData();
      setItems(data.items);
      setMarketStatus(data.marketStatus);
      setSources(data.sources);
      
      // Check alerts immediately after loading
      checkAlerts(data.items);

    } catch (err) {
      setError("خطا در دریافت اطلاعات. لطفا دوباره تلاش کنید.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [alerts]);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 

  const handleSaveAlert = (newAlert: Alert) => {
    setAlerts(prev => [...prev, newAlert]);
  };

  const executeTrade = async (type: 'buy' | 'sell', amount: number, totalCost: number) => {
    if (!selectedTradeItem) return;

    if (type === 'buy') {
       // Deduct Balance
       setBalance(prev => prev - totalCost);
       // Add to Holdings
       setHoldings(prev => {
         const existing = prev.find(h => h.itemId === selectedTradeItem.id);
         if (existing) {
           return prev.map(h => h.itemId === selectedTradeItem.id ? { ...h, amount: h.amount + amount } : h);
         }
         return [...prev, { itemId: selectedTradeItem.id, amount, averageBuyPrice: totalCost / amount }];
       });
    } else {
       // Add Balance
       setBalance(prev => prev + totalCost);
       // Remove from Holdings
       setHoldings(prev => {
         const existing = prev.find(h => h.itemId === selectedTradeItem.id);
         if (existing) {
           const newAmount = existing.amount - amount;
           if (newAmount <= 0) return prev.filter(h => h.itemId !== selectedTradeItem.id);
           return prev.map(h => h.itemId === selectedTradeItem.id ? { ...h, amount: newAmount } : h);
         }
         return prev;
       });
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0f172a] to-black text-slate-200 font-sans selection:bg-emerald-500/30 pb-20">
      
      {/* Notifications Toast */}
      <div className="fixed bottom-4 left-4 z-[90] flex flex-col gap-2">
        {notifications.map((note, idx) => (
          <div key={idx} className="bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-in slide-in-from-bottom duration-300">
            <Bell size={18} />
            <span className="text-sm">{note}</span>
          </div>
        ))}
      </div>

      {/* Modals */}
      {selectedChartItem && (
        <PriceChart item={selectedChartItem} onClose={() => setSelectedChartItem(null)} />
      )}
      {selectedAlertItem && (
        <AlertModal 
          item={selectedAlertItem} 
          onClose={() => setSelectedAlertItem(null)} 
          onSave={handleSaveAlert}
        />
      )}
      {selectedTradeItem && (
        <TradeModal 
           item={selectedTradeItem}
           userBalance={balance}
           currentHolding={holdings.find(h => h.itemId === selectedTradeItem.id)}
           onClose={() => setSelectedTradeItem(null)}
           onExecute={executeTrade}
        />
      )}

      {/* News Ticker */}
      <NewsTicker items={sources.map(s => s.title)} />

      {/* Navbar / Header */}
      <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#0f172a]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-2.5 rounded-xl shadow-lg shadow-emerald-500/20">
                <Wallet className="text-white w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white tracking-wide">نرخ زرین</span>
                <span className="text-xs text-emerald-400/80 font-medium">پلتفرم هوشمند معاملات</span>
              </div>
            </div>
            
            <button 
              onClick={loadData}
              disabled={loading}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all
                ${loading 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-slate-800 hover:bg-slate-700 text-white hover:shadow-lg active:scale-95'
                }`}
            >
              <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
              <span className="hidden sm:inline">{loading ? 'در حال بروزرسانی...' : 'بروزرسانی قیمت‌ها'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Portfolio Section */}
        <Portfolio balance={balance} holdings={holdings} items={items} />

        {/* Status Bar */}
        <div className="mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="bg-white/5 backdrop-blur-md rounded-2xl px-6 py-5 border border-white/5 w-full flex items-start gap-4 shadow-lg shadow-black/20">
            <div className="bg-indigo-500/10 p-3 rounded-xl mt-1 shrink-0">
              <Sparkles className="text-indigo-400 w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                 <h3 className="text-sm font-bold text-indigo-300">تحلیل هوشمند بازار</h3>
                 <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/10">AI Analysis</span>
              </div>
              {loading && !marketStatus ? (
                 <div className="space-y-2 animate-pulse">
                    <div className="h-4 w-full bg-slate-700/50 rounded"></div>
                    <div className="h-4 w-3/4 bg-slate-700/50 rounded"></div>
                 </div>
              ) : (
                <p className="text-sm text-slate-300 leading-7 text-justify font-light">
                  {marketStatus || "در حال تحلیل بازار..."}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Converter Section */}
        <Converter items={items} />

        {/* Error State */}
        {error && (
          <div className="mb-8 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-3 text-rose-300">
            <AlertCircle size={24} />
            <p>{error}</p>
          </div>
        )}

        {/* Data Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading && items.length === 0 ? (
             [...Array(8)].map((_, i) => (
              <div key={i} className="bg-white/5 rounded-2xl p-6 h-64 animate-pulse border border-white/5">
                <div className="flex justify-between mb-4">
                   <div className="h-12 w-12 bg-slate-700/50 rounded-xl"></div>
                   <div className="h-6 w-16 bg-slate-700/50 rounded-full"></div>
                </div>
                <div className="h-6 w-32 bg-slate-700/50 rounded mb-2"></div>
                <div className="h-8 w-24 bg-slate-700/50 rounded mt-4 mb-6"></div>
                <div className="flex gap-2">
                    <div className="h-8 flex-1 bg-slate-700/50 rounded"></div>
                    <div className="h-8 flex-1 bg-slate-700/50 rounded"></div>
                </div>
              </div>
            ))
          ) : (
            items.map((item) => (
              <MarketCard 
                key={item.id} 
                item={item} 
                onShowChart={setSelectedChartItem}
                onSetAlert={setSelectedAlertItem}
                onTrade={setSelectedTradeItem}
              />
            ))
          )}
        </div>

        <Footer sources={sources} />
      </main>
    </div>
  );
};

export default App;