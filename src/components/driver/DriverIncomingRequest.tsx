import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Navigation, 
  MapPin, 
  Clock, 
  Wallet, 
  CheckCircle2, 
  X, 
  Zap,
  ChevronRight
} from 'lucide-react';

const DriverIncomingRequest: React.FC = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(12);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev <= 0 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (timeLeft / 12) * circumference;

  return (
    <div className="fixed inset-0 min-h-screen bg-[#F1F5F9] font-sans text-slate-900 overflow-hidden flex flex-col">
      
      {/* MAP BACKGROUND LAYER */}
      <div className="absolute inset-0 z-0 opacity-40 grayscale">
        <img
          className="w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000"
          alt="City Map"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F1F5F9] via-transparent to-[#F1F5F9]" />
      </div>

      {/* TOP NAV BAR (Matches Assist Vibe) */}
      <header className="relative z-20 bg-white border-b border-slate-200 px-6 py-5 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
         
          <span className="text-xl font-black tracking-tighter uppercase italic text-slate-900">
            LONDO 
          </span>
        </div>
        
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 p-1.5 rounded-2xl">
          <div className="px-3">
            <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Earnings</p>
            <p className="text-sm font-bold text-slate-900">$142.50</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center text-white text-xs font-bold">
            JD
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 relative z-10 flex items-center justify-center p-4">
        <div className={`w-full max-w-lg transition-all duration-700 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden">
            
            {/* PROGRESS HEADER */}
            <div className="p-8 pb-4 flex justify-between items-start">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 text-blue-600 rounded-full mb-4">
                  <Zap size={14} fill="currentColor" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-left">High Priority Ride</span>
                </div>
                <h2 className="text-4xl font-black tracking-tight text-slate-900 leading-none text-left">New Trip</h2>
                <p className="text-slate-400 font-bold text-sm mt-1 text-left uppercase tracking-tighter italic">Accept within {timeLeft}s</p>
              </div>

              {/* RADIAL TIMER */}
              <div className="relative flex items-center justify-center">
                <svg className="w-20 h-20 -rotate-90">
                  <circle cx="40" cy="40" r={radius} stroke="currentColor" strokeWidth="6" fill="transparent" className="text-slate-100" />
                  <circle
                    cx="40" cy="40" r={radius}
                    stroke="currentColor" strokeWidth="6" fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    className="text-blue-600 transition-all duration-1000 ease-linear"
                  />
                </svg>
                <span className="absolute text-2xl font-black font-mono text-slate-900">{timeLeft}</span>
              </div>
            </div>

            {/* BENTO STATS GRID */}
            <div className="px-8 grid grid-cols-2 gap-4">
              <div className="bg-blue-600 rounded-3xl p-5 text-white shadow-lg shadow-blue-100">
                <div className="flex justify-between items-start mb-1">
                  <p className="text-[10px] font-bold text-blue-100 uppercase tracking-widest text-left">Est. Fare</p>
                  <Wallet size={14} className="opacity-60" />
                </div>
                <p className="text-3xl font-black text-left">$22.00</p>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-3xl p-5">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 text-left">Pickup Dist.</p>
                <p className="text-3xl font-black text-slate-900 text-left">1.2<span className="text-xs ml-1 text-slate-400 uppercase">km</span></p>
              </div>
            </div>

            {/* ROUTE DETAILS */}
            <div className="p-8 space-y-4">
              {/* Pickup */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <div className="flex gap-4 items-start text-left">
                  <MapPin size={18} className="text-blue-600 mt-1 shrink-0" />
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest text-left">Pickup Location</p>
                    <p className="text-lg font-bold text-slate-800 text-left">Grand Central Terminal</p>
                    <p className="text-xs text-slate-500 text-left">89 E 42nd St, New York</p>
                  </div>
                </div>
              </div>

              {/* Dropoff */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 opacity-80">
                <div className="flex gap-4 items-start text-left">
                  <Navigation size={18} className="text-slate-400 mt-1 shrink-0" />
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest text-left">Dropoff Point</p>
                    <p className="text-lg font-bold text-slate-800 text-left">The Met Museum</p>
                    <p className="text-xs text-slate-500 text-left">1000 5th Ave, New York</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="p-8 pt-0 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/driver/dashboard')}
                className="flex-1 py-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-500 font-bold transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <X size={18} />
                Decline
              </button>
              <button
                onClick={() => navigate('/driver/active-trip')}
                className="flex-[1.5] py-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-lg transition-all shadow-lg shadow-blue-200 active:scale-95 flex items-center justify-center gap-2 group"
              >
                <CheckCircle2 size={20} />
                Accept Request
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>
        </div>
      </main>

      {/* STATUS BAR (Matches Dash Nav) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 flex justify-center gap-8 md:hidden z-20">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Network Stable</span>
        </div>
        <div className="w-px h-3 bg-slate-200 my-auto" />
        <div className="flex items-center gap-2">
          <Clock size={12} className="text-slate-400" />
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Online: 4h 22m</span>
        </div>
      </div>

    </div>
  );
};

export default DriverIncomingRequest;