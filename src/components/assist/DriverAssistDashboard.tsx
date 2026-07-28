import React, { useState } from "react";
import {
  Navigation,
  Package,
  MapPin,
  CheckCircle2,
  ShoppingCart,
  Pill,
  Clock,
  Wallet,
  ArrowRight,
  TrendingUp,
  Map as MapIcon,
  ListTodo
} from "lucide-react";
import londoLogo from '../assets/logo.png';

// TYPES
interface AssistOrder {
  id: string;
  service_type: "grocery" | "pharmacy" | "errand" | "custom";
  shopping_list: string;
  budget_limit: number;
  pickup_address: string;
  delivery_address: string;
  status: "pending" | "accepted" | "shopping" | "delivering" | "completed";
  customer_name: string;
}

const mockAssistOrders: AssistOrder[] = [
  {
    id: "LN-4401",
    service_type: "grocery",
    shopping_list: "Milk, Whole Wheat Bread, Eggs, Butter",
    budget_limit: 80,
    pickup_address: "Walmart Supercentre, Downtown",
    delivery_address: "123 Main St, Apt 4B",
    status: "pending",
    customer_name: "Sarah B."
  },
  {
    id: "LN-4402",
    service_type: "pharmacy",
    shopping_list: "Tylenol 500mg, Vitamin C 1000mg, Cough Syrup",
    budget_limit: 40,
    pickup_address: "Shoppers Drug Mart, King St",
    delivery_address: "45 King St, North Tower",
    status: "pending",
    customer_name: "Michael R."
  }
];

const DriverAssistDashboard: React.FC = () => {
  const [orders, setOrders] = useState<AssistOrder[]>(mockAssistOrders);

  const updateStatus = (id: string, newStatus: AssistOrder["status"]) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
    );
  };

  const activeJob = orders.find(o => ["accepted", "shopping", "delivering"].includes(o.status));

  const getIcon = (type: string) => {
    switch (type) {
      case "grocery": return <ShoppingCart size={20} />;
      case "pharmacy": return <Pill size={20} />;
      default: return <Package size={20} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans pb-32 text-left">

      {/* --- HEADER (UNTOUCHED) --- */}
      <header className="fixed top-0 inset-x-0 h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 z-[100] px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="group flex items-center gap-3 p-2 bg-slate-100/50 border border-slate-200 rounded-full hover:bg-white hover:border-blue-900 transition-all active:scale-95">
            <div className="w-8 h-8 flex items-center justify-center bg-white rounded-full border border-slate-200 group-hover:bg-blue-600 transition-colors">
              <span className="material-symbols-outlined text-[16px] text-slate-600 group-hover:text-white text-left">
                arrow_back_ios_new
              </span>
            </div>
          </button>
          <img src={londoLogo} alt="Londo" className="h-12 w-auto select-none" />
        </div>
        
        <div className="flex items-center gap-3 bg-white p-1.5 pr-4 rounded-2xl border border-slate-200 shadow-sm">
          <img className="w-9 h-9 rounded-xl object-cover" src="https://i.pravatar.cc/150?u=alex" alt="User" />
          <div className="hidden sm:block leading-tight text-left">
            <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest text-left">Pro Driver</p>
            <p className="text-sm font-bold text-slate-800 text-left">Alex Newman</p>
          </div>
        </div>
      </header>

      <main className="pt-24 p-4 max-w-2xl mx-auto space-y-6 text-left">

        {/* 1. PREMIUM GLASS LIVE ACTIVITY */}
        {activeJob ? (
          <section className="relative overflow-hidden bg-blue-600 rounded-[2.5rem] p-7 shadow-2xl shadow-blue-100 border border-blue-500 text-left transition-all">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
            
            <div className="relative z-10 flex justify-between items-center mb-6">
              <div className="bg-white/20 backdrop-blur-md rounded-lg px-3 py-1 border border-white/20">
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <p className="text-[10px] font-black text-white uppercase tracking-widest">Active Task</p>
                </span>
              </div>
              <p className="text-[10px] font-bold text-blue-100 uppercase tracking-widest opacity-70 italic">{activeJob.status}</p>
            </div>
            
            <div className="relative z-10 flex items-center gap-5">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-[1.5rem] border border-white/20 flex items-center justify-center text-white shadow-inner">
                <Navigation size={28} className="animate-pulse" />
              </div>
              <div className="flex-1">
                <h4 className="text-white font-black text-xl leading-tight">
                  {activeJob.status === 'delivering' ? 'Out for Delivery' : activeJob.status === 'shopping' ? 'Shopping Items' : 'At the Store'}
                </h4>
                <p className="text-blue-50 text-xs font-bold mt-1 opacity-90 truncate max-w-[200px]">
                  {activeJob.status === 'delivering' ? activeJob.delivery_address : activeJob.pickup_address}
                </p>
              </div>
              <div className="bg-white text-blue-600 p-3 rounded-2xl shadow-xl active:scale-95 transition-transform">
                <ArrowRight size={22} />
              </div>
            </div>
          </section>
        ) : (
          <section className="bg-white rounded-[2.5rem] p-8 border-2 border-dashed border-blue-100 flex flex-col items-center justify-center space-y-2 opacity-60">
             <Clock size={24} className="text-blue-300" />
             <p className="text-blue-500 font-black text-[10px] uppercase tracking-widest">Ready for New Orders</p>
          </section>
        )}

        {/* 2. STATS BENTO */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-[2rem] p-5 border border-slate-100 shadow-sm">
            <TrendingUp size={18} className="text-blue-600 mb-2" />
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Session Earnings</p>
            <h3 className="text-2xl font-black text-slate-900">$142.50</h3>
          </div>
          <div className="bg-white rounded-[2rem] p-5 border border-slate-100 shadow-sm">
            <MapIcon size={18} className="text-blue-600 mb-2" />
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Active Area</p>
            <h3 className="text-2xl font-black text-slate-900">Downtown</h3>
          </div>
        </section>

        {/* 3. JOB QUEUE */}
        <div className="flex items-center gap-3 px-2">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.6)]"></div>
          <h3 className="text-lg font-black text-slate-800 tracking-tight">Trip Schedule</h3>
        </div>

        <section className="space-y-4">
          {orders
            .filter((o) => o.status !== "completed")
            .map((order) => (
              <div key={order.id} className="group bg-white rounded-[2.2rem] border border-slate-100 p-5 shadow-sm transition-all hover:border-blue-200">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      {getIcon(order.service_type)}
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 leading-tight capitalize text-base">{order.service_type} Assist</h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">#{order.id} • {order.customer_name}</p>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-blue-50/50 rounded-lg border border-blue-100">
                    <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest">{order.status}</p>
                  </div>
                </div>

                {/* --- ITEM LIST (VERTICAL, NO CHECKLIST) --- */}
                <div className="mb-4 px-1">
                  <div className="flex items-center gap-2 mb-2">
                    <ListTodo size={14} className="text-slate-400" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Items to collect</span>
                  </div>
                  <div className="flex flex-col gap-1.5 pl-6 border-l-2 border-slate-100">
                    {order.shopping_list.split(',').map((item, index) => (
                      <p key={index} className="text-sm font-bold text-slate-600">
                        {item.trim()}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 mb-6 flex items-center gap-3">
                  <MapPin size={14} className="text-blue-400" />
                  <p className="text-sm font-bold text-slate-600 truncate">{order.delivery_address}</p>
                </div>

                {/* --- FULL STATUS FLOW BUTTONS --- */}
                <div className="pt-2">
                  {order.status === "pending" && (
                    <button 
                      onClick={() => updateStatus(order.id, "accepted")} 
                      className="w-full h-14 bg-slate-900 text-white rounded-2xl font-black text-xs tracking-[0.2em] shadow-lg shadow-slate-200 active:scale-[0.98] transition-all"
                    >
                      ACCEPT ASSIGNMENT
                    </button>
                  )}
                  {order.status === "accepted" && (
                    <button 
                      onClick={() => updateStatus(order.id, "shopping")} 
                      className="w-full h-14 bg-blue-600 text-white rounded-2xl font-black text-xs tracking-[0.2em] shadow-lg shadow-blue-100 active:scale-[0.98] transition-all"
                    >
                      START SHOPPING
                    </button>
                  )}
                  {order.status === "shopping" && (
                    <button 
                      onClick={() => updateStatus(order.id, "delivering")} 
                      className="w-full h-14 bg-blue-800 text-white rounded-2xl font-black text-xs tracking-[0.2em] active:scale-[0.98] transition-all"
                    >
                      OUT FOR DELIVERY
                    </button>
                  )}
                  {order.status === "delivering" && (
                    <button 
                      onClick={() => updateStatus(order.id, "completed")} 
                      className="w-full h-14 bg-green-600 text-white rounded-2xl font-black text-xs tracking-[0.2em] flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-lg shadow-green-100"
                    >
                      <CheckCircle2 size={16} /> COMPLETE TRIP
                    </button>
                  )}
                </div>
              </div>
            ))}
        </section>
      </main>

      {/* --- FOOTER NAV --- */}
      <nav className="fixed bottom-6 left-6 right-6 h-20 bg-white/90 backdrop-blur-xl border border-slate-200/50 rounded-[2.5rem] shadow-2xl flex items-center justify-around px-8 z-[100] md:hidden">
        <div className="flex flex-col items-center gap-1 text-blue-600">
          <Package size={22} strokeWidth={2.5} />
          <span className="text-[9px] font-black uppercase tracking-tighter">Orders</span>
        </div>
        <div className="text-slate-300 flex flex-col items-center gap-1">
          <MapIcon size={22} />
          <span className="text-[9px] font-black uppercase tracking-tighter">Map</span>
        </div>
        <div className="text-slate-300 flex flex-col items-center gap-1">
          <Wallet size={22} />
          <span className="text-[9px] font-black uppercase tracking-tighter">Vault</span>
        </div>
      </nav>
    </div>
  );
};

export default DriverAssistDashboard;