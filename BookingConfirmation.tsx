import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Phone, 
  Share2, 
  ShieldCheck, 
  Zap, 
  Star 
} from 'lucide-react';

// Ensure this path matches your project structure
import londoLogo from '../assets/logo.png'; 

const BookingConfirmation = ({
  driver = {
    name: 'Marcus Thompson',
    rating: 4.9,
    image: 'https://i.pravatar.cc/150?u=marcus',
    isVerified: true,
  },
  car = {
    license: 'LON-5529',
    model: 'Tesla Model 3',
    color: 'Midnight Black',
    isEV: true,
  },
  tripId = 'TX-9921',
  arrivalTime = '12:45 PM',
  onCancel
}) => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative h-screen w-full bg-[#F8FAFC] overflow-hidden font-sans selection:bg-blue-100 text-slate-900">
      
      <header className="fixed top-0 inset-x-0 h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 z-[100] px-9 flex items-center justify-between">
        <div className="flex items-center gap-4">
                    <button 
                    onClick={() => navigate(-1)} 
                    className="group flex items-center gap-3 pr-3 pl-3 bg-slate-100/50 border border-slate-200 rounded-full hover:bg-white hover:border-blue-900 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 active:scale-95"
                  >
                    <div className="w-8 h-8 flex items-center justify-center bg-white rounded-full border border-slate-200 group-hover:bg-blue-600 transition-colors duration-300">
                      <span className="material-symbols-outlined text-[18px] text-slate-600 group-hover:text-white transition-colors">
                        arrow_back_ios_new
                      </span>
                    </div>
                   
                  </button>
                  <img src={londoLogo} alt="Londo" className="h-10 w-auto select-none" />
                </div>

        <div className="flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-2xl border border-slate-200/50">
          <img
            className="w-10 h-10 rounded-xl object-cover border border-white"
            src="https://i.pravatar.cc/150?u=alex"
            alt="User"
          />
          <div className="text-left leading-tight">
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">
              Gold Member
            </p>
            <p className="text-sm font-bold text-slate-800">
              Alex Newman
            </p>
          </div>
        </div>
      </header>

        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/20 z-10 pointer-events-none" />
        <img
          src="https://api.mapbox.com/styles/v1/mapbox/light-v11/static/pin-s-a+3b82f6(-122.4194,37.7749),pin-s-b+6366f1(-122.4294,37.7849)/-122.4244,37.7799,14/1200x800?access_token=YOUR_MAPBOX_TOKEN"
          alt="Route Map"
          className="w-full h-full object-cover saturate-[0.8]"
        />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
           <div className="relative flex h-6 w-6">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-40"></span>
            <span className="relative inline-flex rounded-full h-6 w-6 bg-white border-[3px] border-blue-600 shadow-xl"></span>
          </div>
        </div>

      <div className="absolute top-28 left-0 right-0 flex justify-center z-20 px-6">
        <motion.div 
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-blue-600 px-6 py-3 rounded-full shadow-xl shadow-blue-500/30 flex items-center gap-3"
        >
          <div className="flex space-x-1">
            {[1, 2, 3].map((i) => (
              <motion.div 
                key={i}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                className="w-1.5 h-1.5 bg-white rounded-full" 
              />
            ))}
          </div>
          <p className="text-white text-sm font-bold tracking-tight">Driver is 0.8 miles away</p>
        </motion.div>
      </div>

      <AnimatePresence>
        {isLoaded && (
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="absolute bottom-0 inset-x-0 z-50 p-4"
          >
            <div className="max-w-xl mx-auto bg-white/95 backdrop-blur-2xl rounded-[3.5rem] border border-white shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] p-8 overflow-hidden relative">
              
              <div className="w-12 h-1.5 bg-slate-100 rounded-full mx-auto mb-8" />

              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <img
                      src={driver.image}
                      className="w-20 h-20 rounded-[2rem] object-cover ring-4 ring-slate-50 shadow-md"
                      alt={driver.name}
                    />
                    <div className="absolute -bottom-1 -right-1 bg-white p-1.5 rounded-xl shadow-lg border border-slate-50 text-blue-600">
                      <ShieldCheck size={16} fill="currentColor" className="text-blue-500 fill-blue-50" />
                    </div>
                  </div>
                  <div className="text-left">
                    <h2 className="text-2xl font-black text-slate-900 tracking-tighter leading-none mb-2">{driver.name}</h2>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center px-2 py-0.5 bg-amber-50 border border-amber-100 rounded-lg">
                        <Star size={12} className="text-amber-500 fill-amber-500 mr-1" />
                        <span className="text-amber-600 text-xs font-black">{driver.rating}</span>
                      </div>
                      <span className="text-slate-400 text-sm font-bold tracking-tight">{car.model}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Arriving</p>
                  <p className="text-2xl font-black text-slate-900 tabular-nums">
                    {arrivalTime.split(' ')[0]}
                    <span className="text-blue-600 text-sm ml-1">PM</span>
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-[2.5rem] p-5 mb-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                    <Zap size={22} fill="currentColor" />
                  </div>
                  <div className="text-left">
                    <p className="text-slate-900 font-black tracking-tight leading-none">{car.license}</p>
                    <p className="text-slate-500 text-xs mt-1 font-medium">{car.color} • Eco EV</p>
                  </div>
                </div>
                <div className="h-8 w-[1px] bg-slate-200" />
                <div className="text-right">
                  <p className="text-blue-600 font-black text-sm uppercase tracking-tighter">Top Rated</p>
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Professional</p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-8">
                <button className="col-span-2 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black transition-all active:scale-[0.98] shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2">
                  <Share2 size={18} />
                  Share Trip
                </button>
                <button className="h-16 bg-white border border-slate-100 hover:bg-slate-50 text-slate-600 rounded-2xl transition-all shadow-sm flex items-center justify-center active:scale-95">
                  <MessageSquare size={20} />
                </button>
                <button className="h-16 bg-white border border-slate-100 hover:bg-slate-50 text-slate-600 rounded-2xl transition-all shadow-sm flex items-center justify-center active:scale-95">
                  <Phone size={20} />
                </button>
              </div>

              <button
                onClick={onCancel}
                className="w-full py-4 text-[11px] font-black bg-red-50 text-red-600 rounded-2xl transition-all hover:bg-red-100 uppercase tracking-[0.2em]"
              >
                Cancel Request
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookingConfirmation;