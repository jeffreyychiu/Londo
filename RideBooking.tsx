import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../common';
import londoLogo from '../assets/logo.png';

type RideType = 'standard' | 'xl' | 'premium';
type FilterType = 'recommended' | 'cheapest' | 'fastest';

interface CarOption {
  id: string;
  category: RideType;
  model: string;
  image: string;
  price: number;
  eta: string;
  etaMinutes: number; 
  driver: { name: string; rating: number; image: string };
  description: string;
}

const RideBooking: React.FC = () => {
  const navigate = useNavigate();

  const [pickupLocation, setPickupLocation] = useState('The Contemporary Austin');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<RideType>('standard');
  const [activeFilter, setActiveFilter] = useState<FilterType>('recommended');
  const [isExpress, setIsExpress] = useState(false);
  const [isAccessible, setIsAccessible] = useState(false);

  const allCars: CarOption[] = [
    { id: 's1', category: 'standard', model: 'Tesla Model 3', price: 18.40, eta: '4 mins', etaMinutes: 4, image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&q=80&w=400', driver: { name: 'Alex P.', rating: 4.9, image: 'https://i.pravatar.cc/150?u=1' }, description: 'Clean, quiet electric.' },
    { id: 's2', category: 'standard', model: 'Toyota Prius', price: 15.20, eta: '7 mins', etaMinutes: 7, image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=400', driver: { name: 'Sarah M.', rating: 4.8, image: 'https://i.pravatar.cc/150?u=2' }, description: 'Reliable hybrid.' },
    { id: 's3', category: 'standard', model: 'Honda Civic', price: 14.50, eta: '5 mins', etaMinutes: 5, image: 'https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&q=80&w=400', driver: { name: 'Jason T.', rating: 4.7, image: 'https://i.pravatar.cc/150?u=11' }, description: 'Affordable and quick.' },
    { id: 'x1', category: 'xl', model: 'Kia Carnival', price: 28.50, eta: '8 mins', etaMinutes: 8, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400', driver: { name: 'Marcus J.', rating: 4.9, image: 'https://i.pravatar.cc/150?u=3' }, description: 'Seats up to 6.' },
    { id: 'x2', category: 'xl', model: 'Honda Odyssey', price: 26.00, eta: '11 mins', etaMinutes: 11, image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=400', driver: { name: 'David L.', rating: 4.7, image: 'https://i.pravatar.cc/150?u=4' }, description: 'Great for luggage.' },
    { id: 'x3', category: 'xl', model: 'Chevy Tahoe', price: 34.20, eta: '6 mins', etaMinutes: 6, image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=400', driver: { name: 'Robert K.', rating: 4.8, image: 'https://i.pravatar.cc/150?u=12' }, description: 'Spacious SUV.' },
    { id: 'p1', category: 'premium', model: 'Lexus ES Lux', price: 42.00, eta: '12 mins', etaMinutes: 12, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=400', driver: { name: 'Julian W.', rating: 5.0, image: 'https://i.pravatar.cc/150?u=5' }, description: 'Premium luxury sedan.' },
    { id: 'p2', category: 'premium', model: 'BMW 5 Series', price: 48.50, eta: '15 mins', etaMinutes: 15, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=400', driver: { name: 'Emma S.', rating: 4.9, image: 'https://i.pravatar.cc/150?u=6' }, description: 'Executive level style.' },
    { id: 'p3', category: 'premium', model: 'Audi A8 L', price: 55.00, eta: '10 mins', etaMinutes: 10, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=400', driver: { name: 'Sophia R.', rating: 5.0, image: 'https://i.pravatar.cc/150?u=13' }, description: 'The ultimate experience.' },
  ];

  const filteredCars = useMemo(() => {
    let cars = allCars.filter(car => car.category === selectedCategory);
    if (activeFilter === 'cheapest') return [...cars].sort((a, b) => a.price - b.price);
    if (activeFilter === 'fastest') return [...cars].sort((a, b) => a.etaMinutes - b.etaMinutes);
    return cars; 
  }, [selectedCategory, activeFilter]);

  const [selectedCarId, setSelectedCarId] = useState<string | null>(null);

  useEffect(() => {
    if (filteredCars.length > 0) setSelectedCarId(filteredCars[0].id);
  }, [selectedCategory, activeFilter]);

  const selectedCarData = useMemo(() => 
    allCars.find(c => c.id === selectedCarId) || filteredCars[0], [selectedCarId, filteredCars]
  );

  const handleSwitch = () => {
    const temp = pickupLocation;
    setPickupLocation(dropoffLocation);
    setDropoffLocation(temp);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100 relative overflow-hidden text-left">
      
      <header className="fixed top-0 inset-x-0 h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 z-[100] px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="group flex items-center gap-3 pr-3 pl-3 bg-slate-100/50 border border-slate-200 rounded-full hover:bg-white hover:border-blue-900 transition-all active:scale-95">
            <div className="w-8 h-8 flex items-center justify-center bg-white rounded-full border border-slate-200 group-hover:bg-blue-600 transition-colors">
              <span className="material-symbols-outlined text-[18px] text-slate-600 group-hover:text-white">arrow_back_ios_new</span>
            </div>
          </button>
          <img src={londoLogo} alt="Londo" className="h-10 w-auto select-none" />
        </div>
        
        <div className="flex items-center gap-4 bg-slate-50 p-1.5 pr-5 rounded-2xl border border-slate-200/50">
          <img className="w-10 h-10 rounded-xl object-cover shadow-sm border border-white" src="https://i.pravatar.cc/150?u=alex" alt="User" />
          <div className="hidden sm:block leading-tight">
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Gold Member</p>
            <p className="text-sm font-bold text-slate-800">Alex Newman</p>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-40 px-6 max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-5xl font-black tracking-tight text-slate-900 mb-3">Book a Ride</h2>
          <p className="text-slate-500 text-lg font-medium">Premium travel tailored to your schedule.</p>
        </div>

        <div className="space-y-8">
          
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:block">
              <button type="button" onClick={handleSwitch} className="group flex items-center justify-center w-12 h-12 bg-white border border-slate-200 rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all">
                <span className="material-symbols-outlined text-slate-400 group-hover:text-blue-600 group-hover:rotate-180 transition-transform duration-500">swap_horiz</span>
              </button>
            </div>
            
            <div className="bg-white p-7 rounded-[2.5rem] border border-slate-200/60 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-blue-600">
                <span className="material-symbols-outlined text-[22px]">location_on</span>
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">Pickup Location</h3>
              </div>
              <input value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)} placeholder="From where?" className="w-full bg-slate-50 rounded-2xl px-5 py-4 border-none font-medium" />
            </div>

            <div className="bg-white p-7 rounded-[2.5rem] border border-slate-200/60 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-orange-600">
                <span className="material-symbols-outlined text-[22px]">near_me</span>
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">Dropoff Location</h3>
              </div>
              <input value={dropoffLocation} onChange={(e) => setDropoffLocation(e.target.value)} placeholder="Where to?" className="w-full bg-slate-50 rounded-2xl px-5 py-4 border-none font-medium" />
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 px-1">Select Service</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {(['standard', 'xl', 'premium'] as RideType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedCategory(type)}
                  className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col items-start gap-4 w-full ${
                    selectedCategory === type ? 'border-blue-600 bg-blue-50/50' : 'border-transparent bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${selectedCategory === type ? 'bg-blue-600 text-white' : 'bg-white text-slate-400'}`}>
                    <span className="material-symbols-outlined text-2xl">
                      {type === 'standard' ? 'directions_car' : type === 'xl' ? 'airport_shuttle' : 'workspace_premium'}
                    </span>
                  </div>
                  <p className={`font-black text-lg ${selectedCategory === type ? 'text-blue-900' : 'text-slate-800'}`}>
                    {type === 'standard' ? 'Londo' : type === 'xl' ? 'Londo XL' : 'Londo Lux'}
                  </p>
                </button>
              ))}
            </div>

            <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
              {(['recommended', 'cheapest', 'fastest'] as FilterType[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeFilter === f ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-50 text-slate-500 border border-slate-100'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="grid gap-4">
              <AnimatePresence mode="popLayout">
                {filteredCars.map((car) => (
                  <motion.div
                    layout
                    key={car.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`group p-4 rounded-[2rem] border-2 transition-all cursor-pointer flex items-center gap-6 ${
                      selectedCarId === car.id ? 'border-blue-500 bg-blue-50/20' : 'border-slate-50 bg-slate-50/50'
                    }`}
                    onClick={() => setSelectedCarId(car.id)}
                  >
                    <div className="w-32 h-24 rounded-2xl overflow-hidden shrink-0 shadow-sm border border-white">
                      <img src={car.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={car.model} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-black text-slate-800 text-lg">{car.model}</h4>
                        <p className="font-black text-xl">${car.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <img src={car.driver.image} className="w-5 h-5 rounded-full" alt="dr" />
                        <p className="text-[13px] font-bold text-slate-700">{car.driver.name} • ★ {car.driver.rating}</p>
                        <span className="text-[10px] font-black text-green-600 ml-auto uppercase tracking-wider">{car.eta} away</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-blue-500">payments</span>
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">Payment Method</h3>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-6 bg-slate-900 rounded flex items-center justify-center text-[10px] font-black text-white italic">VISA</div>
                  <span className="text-sm font-bold text-slate-700">•••• 4242</span>
                </div>
                <button className="text-[10px] bg-blue-600 font-black text-white px-3 py-1 rounded-lg uppercase tracking-wider">Change</button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div 
                onClick={() => setIsExpress(!isExpress)}
                className={`flex items-center justify-between p-6 rounded-[2rem] border-2 cursor-pointer transition-all ${isExpress ? 'border-blue-500 bg-blue-50' : 'bg-white border-slate-100 shadow-sm'}`}
              >
                <div className="flex items-center gap-3">
                    <span className={`material-symbols-outlined ${isExpress ? 'text-blue-600' : 'text-slate-400'}`}>auto_awesome</span>
                    <span className={`text-sm font-black uppercase tracking-wider ${isExpress ? 'text-blue-700' : 'text-slate-400'}`}>Priority Pickup</span>
                </div>
                <div className={`w-10 h-6 rounded-full relative transition-colors ${isExpress ? 'bg-blue-500' : 'bg-slate-300'}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isExpress ? 'left-5' : 'left-1'}`} />
                </div>
              </div>

              <div 
                onClick={() => setIsAccessible(!isAccessible)}
                className={`flex items-center justify-between p-6 rounded-[2rem] border-2 cursor-pointer transition-all ${isAccessible ? 'border-blue-500 bg-blue-50' : 'bg-white border-slate-100 shadow-sm'}`}
              >
                <div className="flex items-center gap-3">
                    <span className={`material-symbols-outlined ${isAccessible ? 'text-blue-600' : 'text-slate-400'}`}>accessible_forward</span>
                    <span className={`text-sm font-black uppercase tracking-wider ${isAccessible ? 'text-blue-700' : 'text-slate-400'}`}>Accessibility Req.</span>
                </div>
                <div className={`w-10 h-6 rounded-full relative transition-colors ${isAccessible ? 'bg-blue-500' : 'bg-slate-300'}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isAccessible ? 'left-5' : 'left-1'}`} />
                </div>
              </div>
            </div>
          </div>

          {selectedCarData && (
            <div className="relative overflow-hidden bg-slate-900/5 p-1 rounded-[2.8rem] shadow-2xl shadow-blue-500/20">
                <div className="relative flex flex-col sm:flex-row justify-between items-center bg-gradient-to-br from-blue-500 to-indigo-600 p-8 rounded-[2.6rem] gap-6 overflow-hidden">
                <div className="z-10 text-center sm:text-left text-white">
                    <p className="text-[11px] font-black uppercase tracking-[0.3em] mb-1 opacity-90">Estimated Fare</p>
                    <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold opacity-60">$</span>
                    <span className="text-5xl font-black tracking-tighter">{selectedCarData.price.toFixed(2)}</span>
                    </div>
                </div>
                <Button onClick={() => navigate('/user/booking-confirmation')} className="group z-10 w-full sm:w-auto bg-transparent hover:border-transparent hover:bg-transparent px-12 py-5 text-xl hover:scale-[1.06] active:scale-95 transition-all duration-300 ease-out flex items-center justify-center gap-3">
                    Confirm {selectedCarData.model}
                    <span className="material-symbols-outlined font-bold group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Button>
                </div>
            </div>
          )}
        </div>
     <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md rounded-t-2xl shadow-[0px_-12px_32px_rgba(25,27,35,0.06)] border-t border-primary/10 dark:border-slate-800">

        <button
          onClick={() => navigate('/user/home')}
          className="flex flex-col items-center justify-center px-5 py-1 rounded-full bg-blue-500 text-white"
        >
          <span className="material-symbols-outlined">home</span>
          <span className="text-xs font-bold tracking-wider">Home</span>
        </button>

        <button
          onClick={() => navigate('/user/ride-request')}
          className="flex flex-col items-center justify-center px-5 py-1 rounded-full bg-transparent text-slate-400 dark:bg-slate-950"
        >
          <span className="material-symbols-outlined">local_shipping</span>
          <span className="text-xs font-bold tracking-wider">Deliveries</span>
        </button>

        <button
          onClick={() => navigate('/user/wallet')}
          className="flex flex-col items-center justify-center px-5 py-1 rounded-full bg-transparent text-slate-400 dark:bg-slate-950"
        >
          <span className="material-symbols-outlined">payments</span>
          <span className="text-xs font-bold tracking-wider">Wallet</span>
        </button>

        <button
          onClick={() => navigate('/user/profile')}
          className="flex flex-col items-center justify-center px-5 py-1 rounded-full bg-transparent text-slate-400 dark:bg-slate-950"
        >
          <span className="material-symbols-outlined">person</span>
          <span className="text-xs font-bold tracking-wider">Profile</span>
        </button>

      </nav>
      </main>
    </div>
  );
};

export default RideBooking;