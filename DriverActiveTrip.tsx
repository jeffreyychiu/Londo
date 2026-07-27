import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Navigation, 
  MapPin, 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  Star, 
  CornerUpRight,
  Maximize2,
  Layers
} from 'lucide-react';

const DriverActiveTrip: React.FC = () => {
  const navigate = useNavigate();
  const [tripCompleted, setTripCompleted] = useState(false);

  const handleCompleteTrip = () => {
    setTripCompleted(true);
    setTimeout(() => {
      navigate('/driver/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] font-sans text-slate-900 overflow-hidden flex flex-col">
      
      {/* HEADER: Matches Dashboard & Incoming */}
      <header className="bg-white px-6 py-5 border-b border-slate-200 sticky top-0 z-50 shadow-sm flex justify-between items-center">
        <div className="flex items-center gap-3">
          
          <div>
            <h1 className="text-xl font-black tracking-tighter uppercase italic text-slate-900">
              LONDO
            </h1>
          </div>
        </div>
        <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center text-white font-bold shadow-md">
          JD
        </div>
      </header>

      {/* MAP AREA */}
      <main className="flex-grow relative">
        <div className="absolute inset-0 z-0 bg-slate-200">
          <img
            className="w-full h-full object-cover opacity-60 grayscale"
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000"
            alt="City map"
          />
          {/* Map Overlay Fade */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-transparent to-[#F1F5F9]" />
          
          {/* Simulated Route */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 800">
            <path
              d="M 200 600 L 200 450 L 120 400 L 120 200 L 250 150"
              fill="none"
              stroke="#2563eb"
              strokeDasharray="1 12"
              strokeLinecap="round"
              strokeWidth="8"
            />
            <circle cx="250" cy="150" fill="#2563eb" r="10" />
            <circle cx="200" cy="600" fill="white" r="12" stroke="#2563eb" strokeWidth="4" />
          </svg>
        </div>

        {/* TOP FLOATING NAV INSTRUCTION (Bento Style) */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-10">
          <div className="bg-white rounded-3xl p-5 flex items-center gap-5 shadow-[0_15px_40px_rgba(0,0,0,0.1)] border border-slate-100">
            <div className="bg-blue-600 rounded-2xl p-4 text-white shadow-lg shadow-blue-100">
              <CornerUpRight size={32} strokeWidth={3} />
            </div>
            <div>
              <p className="text-3xl font-black text-slate-900 leading-none">450 <span className="text-sm font-bold text-slate-400 uppercase">m</span></p>
              <p className="text-sm font-bold text-slate-500 mt-1 uppercase tracking-tight">Turn right on Market St.</p>
            </div>
          </div>
        </div>

        {/* SIDE MAP CONTROLS */}
        <div className="absolute top-32 right-6 flex flex-col gap-3 z-10">
          <button className="bg-white/90 backdrop-blur-md p-3.5 rounded-2xl shadow-lg border border-white text-slate-600 hover:bg-white transition-all active:scale-95">
            <Maximize2 size={20} />
          </button>
          <button className="bg-white/90 backdrop-blur-md p-3.5 rounded-2xl shadow-lg border border-white text-slate-600 hover:bg-white transition-all active:scale-95">
            <Layers size={20} />
          </button>
        </div>
      </main>

      {/* BOTTOM SHEET: Passenger & Trip Actions */}
      <div className="relative z-50 bg-white rounded-t-[3rem] shadow-[0_-20px_60px_rgba(0,0,0,0.08)] border-t border-slate-100 p-8 pb-10 space-y-6">
        
        {/* DRAG HANDLE */}
        <div className="w-12 h-1.5 bg-slate-100 rounded-full mx-auto -mt-2" />

        {/* TRIP STATS BENTO */}
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-1">Time Remaining</p>
            <h3 className="text-4xl font-black text-slate-900 tracking-tight leading-none">12 <span className="text-lg font-bold text-slate-400">min</span></h3>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">Distance</p>
            <p className="text-xl font-bold text-slate-800 italic">2.4 mi left</p>
          </div>
        </div>

        {/* PASSENGER CARD: Matches "Assist" Card Style */}
        <div className="bg-slate-50 rounded-[2rem] border border-slate-100 p-5 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4 text-left">
            <div className="relative">
              <img
                alt="Passenger"
                className="w-16 h-16 rounded-[1.25rem] object-cover ring-4 ring-white shadow-md"
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
              />
              <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-1 rounded-lg border-2 border-white">
                <Star size={10} fill="currentColor" />
              </div>
            </div>
            <div className="text-left">
              <h4 className="text-lg font-black text-slate-900 leading-tight">Alexandra Smith</h4>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Gold Member • 4.9</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button className="p-4 rounded-2xl bg-white border border-slate-100 text-blue-600 shadow-sm hover:shadow-md transition-all active:scale-90">
              <MessageCircle size={20} fill="currentColor" className="opacity-20" />
            </button>
            <button className="p-4 rounded-2xl bg-white border border-slate-100 text-blue-600 shadow-sm hover:shadow-md transition-all active:scale-90">
              <Phone size={20} fill="currentColor" className="opacity-20" />
            </button>
          </div>
        </div>

        {/* DESTINATION BENTO */}
        <div className="bg-slate-50 rounded-[2rem] border border-slate-100 p-5 flex items-start gap-4">
          <div className="p-3 bg-white rounded-2xl border border-slate-100 text-blue-600 shadow-sm shrink-0">
            <MapPin size={20} />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Dropoff Point</p>
            <p className="text-base font-bold text-slate-800 leading-snug italic">The Met Museum, 1000 5th Ave</p>
          </div>
        </div>

        {/* ACTION BUTTON */}
        <button
          onClick={handleCompleteTrip}
          disabled={tripCompleted}
          className={`w-full py-5 rounded-[2rem] font-black text-sm tracking-[0.2em] uppercase flex items-center justify-center gap-3 transition-all active:scale-[0.98] ${
            tripCompleted 
              ? 'bg-green-600 text-white shadow-lg shadow-green-100' 
              : 'bg-slate-900 text-white hover:bg-black shadow-xl shadow-slate-200'
          }`}
        >
          {tripCompleted ? (
            <><CheckCircle2 size={20} /> Trip Completed</>
          ) : (
            'Complete Trip'
          )}
        </button>
      </div>

    </div>
  );
};

export default DriverActiveTrip;