import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import londoLogo from '../assets/logo.png';

// Mock Data
const TRIPS_DATA = [
  { id: 1, driver: "Sarah Jenkins", vehicle: "Tesla Model Y", type: "Sedan", departure: "08:30 AM", arrival: "11:45 AM", duration: "3h 15m", price: 42, seats: 3, rating: 4.9, reviews: 128, flightNo: "LD-882", features: ["AC", "Heated Seats", "Pet Friendly", "Wheelchair"] },
  { id: 2, driver: "Marcus Chen", vehicle: "BMW i4", type: "Sedan", departure: "10:15 AM", arrival: "01:30 PM", duration: "3h 15m", price: 38, seats: 2, rating: 4.8, reviews: 94, flightNo: "LD-412", features: ["AC", "Heated Seats"] },
  { id: 3, driver: "Elena Rodriguez", vehicle: "Chevy Tahoe", type: "SUV", departure: "02:00 PM", arrival: "05:15 PM", duration: "3h 15m", price: 45, seats: 4, rating: 5.0, reviews: 215, flightNo: "LD-901", features: ["AC", "Heated Seats", "Wheelchair"] },
];

const RideSharing: React.FC = () => {
  const navigate = useNavigate();

  const [departureCity, setDepartureCity] = useState('');
  const [arrivalCity, setArrivalCity] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState<typeof TRIPS_DATA[0] | null>(null);

  // Payment States
  const [paymentMethod, setPaymentMethod] = useState<'saved' | 'new' | 'apple' | 'cash'>('saved');

  const [travelDate, setTravelDate] = useState('2026-04-30');
  const [travelTime, setTravelTime] = useState('12:00');
  const [passengers, setPassengers] = useState(1);
  const [bags, setBags] = useState(0);
  const [isPetFriendly, setIsPetFriendly] = useState(false);
  const [accessibilityNote, setAccessibilityNote] = useState('');

  // Booking Confirmation States
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmedTrip, setConfirmedTrip] = useState<typeof TRIPS_DATA[0] | null>(null);
  const [showDriverProfile, setShowDriverProfile] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  // 💳 LONDO DYNAMIC FEE & TAX ENGINE
  const calculateLondoFees = (basePrice: number) => {
    const service_fee = 3.50;
    const distance_fee = 2.50;
    const subtotal = basePrice + service_fee + distance_fee;

    const input = departureCity.toUpperCase();
    let tax_rate = 0.05;
    let tax_type = "GST";

    if (input.includes("ON") || input.includes("TORONTO") || input.includes("OTTAWA")) {
      tax_rate = 0.13; tax_type = "HST";
    } else if (input.includes("BC") || input.includes("VANCOUVER") || input.includes("RICHMOND") || input.includes("VICTORIA")) {
      tax_rate = 0.12; tax_type = "GST+PST";
    } else if (input.includes("QC") || input.includes("MONTREAL")) {
      tax_rate = 0.14975; tax_type = "GST+QST";
    } else if (input.includes("NS") || input.includes("NB") || input.includes("NL") || input.includes("PE")) {
      tax_rate = 0.15; tax_type = "HST";
    }

    const tax_amount = subtotal * tax_rate;
    const final_total = subtotal + tax_amount;

    return {
      base: basePrice,
      service: service_fee,
      distance: distance_fee,
      tax: tax_amount,
      taxType: tax_type,
      taxRate: (tax_rate * 100).toFixed(0),
      total: final_total,
    };
  };

  const handleSwap = () => {
    const temp = departureCity;
    setDepartureCity(arrivalCity);
    setArrivalCity(temp);
  };

  const executeFinalSearch = () => {
    setIsModalOpen(false);
    setHasSearched(true);
  };

  const handleConfirmBooking = () => {
    if (!selectedTrip) return;
    setConfirmedTrip(selectedTrip);
    setSelectedTrip(null);
    setBookingConfirmed(true);
    setShowDriverProfile(false);
  };

  const getCityCode = (city: string) => city ? city.slice(0, 3).toUpperCase() : '---';

  const getFeatureIcon = (feature: string) => {
    switch (feature) {
      case 'AC': return 'ac_unit';
      case 'Pet Friendly': return 'pets';
      case 'Wheelchair': return 'accessible';
      case 'Heated Seats': return 'airline_seat_recline_normal';
      default: return 'check_circle';
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFE] text-blue-950 font-sans selection:bg-blue-100 overflow-x-hidden">

      <style>{`
        ::-webkit-scrollbar { display: none; }
        * { -ms-overflow-style: none; scrollbar-width: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes carMove { 0% { left: 15%; } 100% { left: 68%; } }
        .car-animate { animation: carMove 4s ease-in-out infinite alternate; }
      `}</style>

      {/* STICKY LANDING HEADER */}
      <header className="fixed top-0 inset-x-0 h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 z-[100] px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="group flex items-center gap-3 pr-3 pl-3 bg-slate-100/50 border border-slate-200 rounded-full hover:bg-white transition-all active:scale-95">
            <div className="w-8 h-8 flex items-center justify-center bg-white rounded-full border border-slate-200 group-hover:bg-blue-600 transition-colors">
              <span className="material-symbols-outlined text-[18px] text-slate-600 group-hover:text-white">arrow_back_ios_new</span>
            </div>
          </button>
          <img src={londoLogo} alt="Londo" className="h-12 w-auto select-none" />
        </div>

        <div className="flex items-center gap-4 bg-slate-50 p-1.5 pr-5 rounded-2xl border border-slate-200/50">
          <img className="w-10 h-10 rounded-xl object-cover shadow-sm border border-white" src="https://i.pravatar.cc/150?u=alex" alt="User" />
          <div className="hidden sm:block leading-tight">
            <p className="text-[10px] font-black text-blue-600 uppercase text-left">Gold Member</p>
            <p className="text-sm font-bold text-slate-800">Alex Newman</p>
          </div>
        </div>
      </header>

      {/* MAIN SEARCH SECTION */}
      <main className="relative flex flex-col items-center justify-center min-h-[calc(100vh-80px)] pt-24 pb-32 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h1 className="text-4xl md:text-8xl font-black leading-tight tracking-tighter text-blue-900 uppercase">
            Travel <span className="text-blue-600 italic">Smarter.</span>
          </h1>
          <p className="mt-4 text-slate-300 font-black tracking-[0.1em] italic text-[15px] ">Travel safe anywhere with Londo</p>
        </div>

        <div className="relative w-full max-w-5xl mx-auto">
          <div className="bg-white border border-blue-50 rounded-3xl md:rounded-[3.5rem] shadow-[0_30px_70px_-20px_rgba(37,99,235,0.15)] p-2 md:p-3 flex flex-col md:flex-row items-center gap-2">
            <div className="relative flex flex-col md:flex-row items-center gap-2 w-full">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:block">
                <button type="button" onClick={handleSwap} className="group flex items-center justify-center w-12 h-12 bg-white border border-slate-200 rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all">
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-blue-600 group-hover:rotate-180 transition-transform duration-500">swap_horiz</span>
                </button>
              </div>
              <div className="flex-1 w-full bg-blue-50/30 rounded-2xl md:rounded-[2.8rem] py-4 md:py-6 px-6 md:px-10 flex items-center gap-4 md:gap-6 group transition-all focus-within:bg-white border border-transparent focus-within:border-blue-100">
                <div className="w-5 h-5 rounded-full border-[3px] border-blue-500 flex-shrink-0" />
                <div className="flex flex-col flex-1">
                  <span className="text-[9px] font-black text-blue-300 uppercase mb-1">From</span>
                  <input
                    value={departureCity}
                    placeholder="Departure City"
                    onChange={(e) => setDepartureCity(e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1))}
                    className="bg-transparent border-none focus:ring-0 font-black text-lg md:text-xl p-1 w-full text-blue-950 outline-none placeholder:text-slate-300"
                  />
                </div>
              </div>
              <div className="flex-1 w-full bg-blue-50/30 rounded-2xl md:rounded-[2.8rem] py-4 md:py-6 px-6 md:px-10 flex items-center gap-4 md:gap-6 group transition-all focus-within:bg-white border border-transparent focus-within:border-blue-100">
                <span className="material-symbols-outlined text-blue-600 text-2xl md:text-3xl flex-shrink-0">location_on</span>
                <div className="flex flex-col flex-1">
                  <span className="text-[9px] font-black text-blue-300 uppercase mb-1">To</span>
                  <input
                    value={arrivalCity}
                    placeholder="Destination City"
                    onChange={(e) => setArrivalCity(e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1))}
                    className="bg-transparent border-none focus:ring-0 font-black text-lg md:text-xl p-1 w-full text-blue-950 outline-none placeholder:text-slate-300"
                  />
                </div>
              </div>
            </div>
            <button onClick={() => setIsModalOpen(true)} className="w-full md:w-auto px-12 h-16 md:h-20 bg-blue-600 text-white rounded-2xl md:rounded-[2.5rem] font-black uppercase text-[11px] hover:bg-blue-700 transition-all active:scale-95">
              Search
            </button>
          </div>
        </div>
      </main>

      {/* TRIP PREFERENCE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-blue-950/40 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
          <div className="relative bg-white w-full max-w-xl rounded-[3rem] md:rounded-[4rem] shadow-2xl border border-blue-50 overflow-hidden animate-in zoom-in-95 duration-300 max-h-[92vh] overflow-y-auto no-scrollbar">
            <div className="p-8 md:p-12 space-y-8 text-left">
              <div className="flex justify-between items-center border-b border-blue-50 pb-6">
                <h2 className="text-2xl font-black text-slate-800 tracking-tighter uppercase">Trip Preference</h2>
                <button onClick={() => setIsModalOpen(false)} className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-slate-500 hover:bg-blue-100 transition-all">
                  <span className="material-symbols-outlined font-bold">close</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50/40 p-5 rounded-3xl border border-blue-50 flex flex-col gap-1 focus-within:bg-white focus-within:border-slate-400 transition-all">
                  <span className="text-[9px] font-black text-slate-400 uppercase">Travel Date</span>
                  <input type="date" value={travelDate} onChange={(e) => setTravelDate(e.target.value)} className="bg-transparent font-black text-slate-900 w-full outline-none text-lg" />
                </div>
                <div className="bg-blue-50/40 p-5 rounded-3xl border border-blue-50 flex flex-col gap-1 focus-within:bg-white focus-within:border-slate-400 transition-all">
                  <span className="text-[9px] font-black text-slate-400 uppercase">Travel Time</span>
                  <input type="time" value={travelTime} onChange={(e) => setTravelTime(e.target.value)} className="bg-transparent font-black text-slate-900 w-full outline-none text-lg" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-[2.5rem] border border-blue-100 shadow-sm flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-slate-600 text-xl">person</span>
                    <span className="text-[11px] font-black text-slate-900 uppercase">Passengers</span>
                  </div>
                  <div className="flex items-center justify-between bg-blue-50/50 p-1.5 rounded-2xl">
                    <button onClick={() => setPassengers(Math.max(1, passengers - 1))} className="w-10 h-10 rounded-xl bg-white text-slate-600 flex items-center justify-center shadow-sm hover:bg-blue-600 hover:text-white transition-all active:scale-90">
                      <span className="material-symbols-outlined font-black">remove</span>
                    </button>
                    <span className="font-black text-xl text-blue-900">{passengers}</span>
                    <button onClick={() => setPassengers(passengers + 1)} className="w-10 h-10 rounded-xl bg-white text-slate-600 flex items-center justify-center shadow-sm hover:bg-blue-600 hover:text-white transition-all active:scale-90">
                      <span className="material-symbols-outlined font-black">add</span>
                    </button>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-[2.5rem] border border-blue-100 shadow-sm flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-slate-600 text-xl">luggage</span>
                    <span className="text-[11px] font-black text-slate-900 uppercase">Luggage</span>
                  </div>
                  <div className="flex items-center justify-between bg-blue-50/50 p-1.5 rounded-2xl">
                    <button onClick={() => setBags(Math.max(0, bags - 1))} className="w-10 h-10 rounded-xl bg-white text-slate-600 flex items-center justify-center shadow-sm hover:bg-blue-600 hover:text-white transition-all active:scale-90">
                      <span className="material-symbols-outlined font-black">remove</span>
                    </button>
                    <span className="font-black text-xl text-blue-900">{bags}</span>
                    <button onClick={() => setBags(bags + 1)} className="w-10 h-10 rounded-xl bg-white text-slate-600 flex items-center justify-center shadow-sm hover:bg-blue-600 hover:text-white transition-all active:scale-90">
                      <span className="material-symbols-outlined font-black">add</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div onClick={() => setIsPetFriendly(!isPetFriendly)} className={`flex items-center justify-between p-6 rounded-[2.5rem] border transition-all cursor-pointer ${isPetFriendly ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-blue-100 text-blue-900'}`}>
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-2xl">pets</span>
                    <div className="flex flex-col">
                      <span className="font-black text-sm uppercase">Pet Friendly</span>
                      <span className={`text-[9px] font-black uppercase tracking-[0.05em] ${isPetFriendly ? 'text-blue-100' : 'text-slate-300'}`}>Travelling with animals</span>
                    </div>
                  </div>
                  <div className={`w-12 h-7 rounded-full p-1 flex items-center transition-all ${isPetFriendly ? 'bg-blue-500' : 'bg-blue-100'}`}>
                    <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-all ${isPetFriendly ? 'translate-x-5' : 'translate-x-0'}`} />
                  </div>
                </div>

                <div className="bg-blue-50/20 p-6 rounded-[2.5rem] border border-blue-100 focus-within:bg-white transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="material-symbols-outlined text-slate-600 text-xl">accessibility_new</span>
                    <span className="text-[10px] font-black text-blue-900 uppercase">Accessibility Notes</span>
                  </div>
                  <textarea
                    placeholder="E.g. Wheelchair access..."
                    value={accessibilityNote}
                    onChange={(e) => setAccessibilityNote(e.target.value)}
                    className="bg-transparent font-bold text-blue-950 w-full outline-none text-sm min-h-[100px] resize-none placeholder:text-blue-200"
                  />
                </div>
              </div>

              <button onClick={executeFinalSearch} className="w-full py-6 bg-blue-600 text-white rounded-[2rem] font-black uppercase text-xs shadow-2xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95">
                Search trips
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- PREMIUM FLIGHT STYLE RESULTS OVERLAY --- */}
      <div className={`fixed inset-0 z-[300] bg-[#F8FAFC] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${hasSearched ? 'translate-y-0' : 'translate-y-full'}`}>

        <header className="sticky top-0 w-full h-28 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 z-[310] px-8 md:px-16 flex items-center gap-10">
          <div className="flex-1 flex flex-col text-left">
            <div className="flex items-center gap-2 mb-1 flex justify-center">
              <span className="text-[10px] font-black text-slate-600 uppercase">{travelDate}</span>
              <span className="w-1 h-1 rounded-full bg-blue-200" />
              <span className="text-[10px] font-black text-slate-400 uppercase">{passengers} Passenger</span>
            </div>
            <div className="flex items-center justify-between w-full group">
              <div className="flex flex-col">
                <span className="text-[9px] font-black text-slate-900 uppercase tracking-tighter">Origin</span>
                <h2 className="text-3xl font-black uppercase text-blue-950 tracking-tighter leading-none">{departureCity || "---"}</h2>
              </div>
              <div className="flex-1 mx-8 flex items-center relative">
                <div className="w-full h-[2px] bg-slate-100 relative overflow-hidden">
                  <div className="absolute inset-0 bg-blue-500/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                </div>
                <span className="material-symbols-outlined text-blue-200 absolute left-1/2 -translate-x-1/2 bg-white px-4 text-2xl">east</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[9px] font-black text-slate-900 uppercase tracking-tighter">Destination</span>
                <h2 className="text-3xl font-black uppercase text-blue-950 tracking-tighter leading-none">{arrivalCity || "---"}</h2>
              </div>
            </div>
          </div>
          <button onClick={() => setHasSearched(false)} className="flex-shrink-0 w-14 h-14 rounded-full bg-slate-100/50 flex items-center justify-center text-slate-500 hover:bg-blue-950 hover:text-white transition-all duration-300">
            <span className="material-symbols-outlined font-bold text-2xl">close</span>
          </button>
        </header>

        <div className="h-[calc(100vh-112px)] overflow-y-auto no-scrollbar">
          <div className="max-w-4xl mx-auto p-6 space-y-8 pb-32 pt-10">
            {TRIPS_DATA.map((trip) => (
              <div key={trip.id} className="relative group bg-white rounded-[2.5rem] border border-slate-200/60 shadow-[0_4px_25px_-5px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500">
                <div className="px-10 py-4 bg-slate-50/80 border-b border-dashed border-slate-200 rounded-t-[2.5rem] flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="px-3 py-1 rounded bg-blue-950 text-[10px] font-mono font-bold text-white tracking-widest uppercase shadow-sm">{trip.flightNo}</div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{trip.vehicle}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{trip.type}</span>
                  </div>
                </div>

                <div className="relative flex flex-col md:flex-row items-stretch">
                  <div className="flex-[2.5] p-10 flex items-center justify-between gap-8">
                    <div className="space-y-1 text-left">
                      <p className="text-[10px] font-black text-blue-300 uppercase tracking-[0.2em]">Departure</p>
                      <p className="text-4xl font-black text-blue-950 tracking-tighter leading-none">{trip.departure.split(' ')[0]}</p>
                      <p className="text-sm font-bold text-slate-400 mb-3">{getCityCode(departureCity)}</p>
                      <div className="flex gap-2">
                        {trip.features.includes("AC") && (
                          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-blue-50 text-blue-500" title="Air Conditioning">
                            <span className="material-symbols-outlined text-[18px]">ac_unit</span>
                          </div>
                        )}
                        {trip.features.includes("Pet Friendly") && (
                          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-blue-50 text-blue-500" title="Pet Friendly">
                            <span className="material-symbols-outlined text-[18px]">pets</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex-1 px-4 flex flex-col items-center">
                      <div className="w-full flex justify-between text-[9px] font-mono font-bold text-slate-300 uppercase mb-4 tracking-widest">
                        <span>{departureCity ? departureCity.slice(0, 3) : '---'}</span>
                        <span className="text-blue-500">{trip.duration}</span>
                        <span>{arrivalCity ? arrivalCity.slice(0, 3) : '---'}</span>
                      </div>
                      <div className="relative w-full h-10 flex items-center">
                        <div className="absolute w-full h-[2px] bg-slate-100" />
                        <div className="absolute w-1/2 h-[2px] bg-gradient-to-r from-blue-100 to-blue-500" />
                        <div className="absolute left-0 w-3 h-3 rounded-full border-2 border-blue-500 bg-white" />
                        <div className="absolute right-0 w-3 h-3 rounded-full border-2 border-slate-200 bg-white" />
                        <div className="absolute left-1/2 -translate-x-1/2 bg-white px-3 py-1 border border-slate-100 rounded-full shadow-sm">
                          <span className="material-symbols-outlined text-blue-600 text-xl rotate-90">navigation</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1 text-right">
                      <p className="text-[10px] font-black text-blue-300 uppercase tracking-[0.2em]">Arrival</p>
                      <p className="text-4xl font-black text-blue-950 tracking-tighter leading-none">{trip.arrival.split(' ')[0]}</p>
                      <p className="text-sm font-bold text-slate-400">{getCityCode(arrivalCity)}</p>
                      <div className="mt-4 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-600">
                        <span className="material-symbols-outlined text-[14px] font-bold">chair</span>
                        <span className="text-[10px] font-black uppercase">{trip.seats} Left</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 bg-blue-50/30 p-10 flex flex-row md:flex-col items-center justify-between md:justify-center gap-6 border-t md:border-t-0 md:border-l border-slate-100">
                    <div className="text-left md:text-center">
                      <p className="text-[10px] font-black text-slate-400 uppercase">Estimated Fare</p>
                      <div className="flex items-start md:justify-center">
                        <span className="text-sm font-black text-blue-500 mt-1">$</span>
                        <span className="text-5xl font-black text-blue-950 tracking-tighter leading-none">{trip.price}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedTrip(trip)}
                      className="flex-1 md:w-full py-5 bg-blue-600 text-white rounded-[1.5rem] font-black text-[11px] uppercase transition-all active:scale-95 hover:bg-blue-700"
                    >
                      Select
                    </button>
                    <p className="text-[10px] font-black text-slate-400">Tax and Delivery fees are not included</p>
                  </div>
                </div>

                <div className="px-10 py-5 bg-white border-t border-slate-50 flex items-center justify-between rounded-b-[2.5rem]">
                  <div className="flex items-center gap-4">
                    <img src={`https://i.pravatar.cc/150?u=${trip.id}`} className="w-11 h-11 rounded-full border-2 border-white shadow-md" alt="driver" />
                    <div className="flex flex-col">
                      <span className="text-xs font-black text-blue-950 uppercase text-left">{trip.driver}</span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={`material-symbols-outlined text-[14px] ${i < Math.floor(trip.rating) ? 'text-yellow-400' : 'text-slate-200'}`} style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          ))}
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 tracking-tight">{trip.rating} · {trip.reviews} reviews</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100">
                      <span className="material-symbols-outlined text-sm text-blue-400">chair_alt</span>
                      <span className="text-[10px] font-black text-slate-500 uppercase">{trip.seats} Available Seats</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- TRIP REVIEW & PAYMENT POPUP --- */}
      {selectedTrip && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-blue-950/60 backdrop-blur-md" onClick={() => setSelectedTrip(null)} />
          <div className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl border border-blue-50 overflow-hidden animate-in zoom-in-95 duration-300 max-h-[92vh] overflow-y-auto no-scrollbar">

            <div className="p-10 space-y-8">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-black text-slate-800 tracking-tighter uppercase">Review & Pay</h2>
                <button onClick={() => setSelectedTrip(null)} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              {/* COST BREAKDOWN */}
              <div className="bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100 space-y-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-3">Trip Cost Breakdown</p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500">Base Trip Fare</span>
                    <span className="font-black text-slate-900">${calculateLondoFees(selectedTrip.price).base.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500">Londo Service Fee</span>
                    <span className="font-black text-slate-900">${calculateLondoFees(selectedTrip.price).service.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500">Distance Surcharge</span>
                    <span className="font-black text-slate-900">${calculateLondoFees(selectedTrip.price).distance.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500">
                      {calculateLondoFees(selectedTrip.price).taxType} ({calculateLondoFees(selectedTrip.price).taxRate}%)
                    </span>
                    <span className="font-black text-slate-900">${calculateLondoFees(selectedTrip.price).tax.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-4 border-t-2 border-blue-100">
                  <span className="text-sm font-black text-blue-950 uppercase">Total Amount</span>
                  <span className="text-3xl font-black text-blue-600 tracking-tighter">
                    ${calculateLondoFees(selectedTrip.price).total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* PAYMENT SELECTION */}
              <div className="space-y-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Choose Payment Method</p>

                {/* Apple Pay */}
                <div onClick={() => setPaymentMethod('apple')} className={`p-5 rounded-[2rem] border-2 cursor-pointer transition-all flex items-center justify-between ${paymentMethod === 'apple' ? 'border-blue-600 bg-blue-50/50' : 'border-slate-100 bg-white'}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center text-white">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.057 14.88c.03 2.474 2.16 3.295 2.19 3.307-.018.062-.343 1.173-1.127 2.316-.677.988-1.38 1.973-2.484 1.993-1.085.02-1.434-.64-2.675-.64-1.242 0-1.628.62-2.656.66-1.085.04-1.895-1.06-2.575-2.053-1.391-2.028-2.454-5.727-1.02-8.213.712-1.233 1.982-2.015 3.167-2.033 1.085-.02 2.11.728 2.775.728.664 0 1.91-.913 3.21-.78 1.11.045 2.115.548 2.766 1.32-.054.034-1.636.953-1.62 2.875-.017 1.488 1.21 2.44 1.23 2.463-.01.03-.21.73-.67 1.396-.388.57-.79 1.137-1.23 1.137zm-3.64-11.455c.594-.72 1-1.72.89-2.72-.86.035-1.9.575-2.516 1.294-.553.633-1.037 1.656-.908 2.63.96.074 1.933-.484 2.534-1.204z" />
                      </svg>
                    </div>
                    <span className="font-black text-sm tracking-tight">Apple Pay</span>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'apple' ? 'border-blue-600' : 'border-slate-200'}`}>
                    {paymentMethod === 'apple' && <div className="w-3 h-3 bg-blue-600 rounded-full" />}
                  </div>
                </div>

                {/* Saved Card */}
                <div onClick={() => setPaymentMethod('saved')} className={`p-5 rounded-[2rem] border-2 cursor-pointer transition-all flex items-center justify-between ${paymentMethod === 'saved' ? 'border-blue-600 bg-blue-50/50' : 'border-slate-100 bg-white'}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center text-white">
                      <span className="material-symbols-outlined">credit_card</span>
                    </div>
                    <div>
                      <span className="block font-black text-sm tracking-tight leading-none">Saved Visa</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">•••• 4242</span>
                    </div>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'saved' ? 'border-blue-600' : 'border-slate-200'}`}>
                    {paymentMethod === 'saved' && <div className="w-3 h-3 bg-blue-600 rounded-full" />}
                  </div>
                </div>

                {/* New Card */}
                <div className={`rounded-[2rem] border-2 transition-all ${paymentMethod === 'new' ? 'border-blue-600 bg-blue-50/50' : 'border-slate-100 bg-white'}`}>
                  <div onClick={() => setPaymentMethod('new')} className="p-5 flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-200 rounded-xl flex items-center justify-center text-slate-600">
                        <span className="material-symbols-outlined">add_card</span>
                      </div>
                      <span className="font-black text-sm tracking-tight leading-none">Use New Card</span>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'new' ? 'border-blue-600' : 'border-slate-200'}`}>
                      {paymentMethod === 'new' && <div className="w-3 h-3 bg-blue-600 rounded-full" />}
                    </div>
                  </div>
                  {paymentMethod === 'new' && (
                    <div className="px-5 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2">
                      <input className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-bold uppercase outline-none focus:border-blue-400" placeholder="Card Number" />
                      <div className="flex gap-3">
                        <input className="flex-1 bg-white border border-slate-200 rounded-xl p-4 text-sm font-bold uppercase outline-none focus:border-blue-400" placeholder="MM/YY" />
                        <input className="flex-1 bg-white border border-slate-200 rounded-xl p-4 text-sm font-bold uppercase outline-none focus:border-blue-400" placeholder="CVV" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Pay in Person */}
                <div onClick={() => setPaymentMethod('cash')} className={`p-5 rounded-[2rem] border-2 cursor-pointer transition-all flex items-center justify-between ${paymentMethod === 'cash' ? 'border-blue-600 bg-blue-50/50' : 'border-slate-100 bg-white'}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                      <span className="material-symbols-outlined">payments</span>
                    </div>
                    <span className="font-black text-sm tracking-tight">Pay in Person (Cash)</span>
                    <span className="text-left text-[9px] italic">Note: make sure you carry the exact change</span>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cash' ? 'border-blue-600' : 'border-slate-200'}`}>
                    {paymentMethod === 'cash' && <div className="w-3 h-3 bg-blue-600 rounded-full" />}
                  </div>
                </div>
              </div>

              {/* CONFIRM BUTTON */}
              <button
                onClick={handleConfirmBooking}
                className="w-full py-6 bg-blue-600 text-white rounded-[2rem] font-black uppercase text-sm shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                <span>Confirm & Book Trip</span>
                <span className="w-1 h-1 rounded-full bg-blue-400" />
                <span>${calculateLondoFees(selectedTrip.price).total.toFixed(2)}</span>
              </button>
            </div>
          </div>
        </div>
      )}

{bookingConfirmed && confirmedTrip && (
  <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 animate-in fade-in duration-500">
    {/* Clean Backdrop */}
    <div 
      className="absolute inset-0 bg-slate-200/60 backdrop-blur-xl" 
      onClick={() => setBookingConfirmed(false)}
    />

    {/* The Card */}
    <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-[0_32px_64px_-20px_rgba(15,23,42,0.15)] overflow-hidden animate-in zoom-in-95 duration-500 max-h-[90vh] flex flex-col border border-slate-200">
      
      <div className="p-8 space-y-6 overflow-y-auto no-scrollbar">
        
        {/* TOP NAVIGATION & STATUS */}
        <div className="flex justify-between items-center">
          {/* Your Custom Exit Button */}
          <button 
            onClick={() => navigate(-1)} 
            className="group flex items-center gap-3 pr-3 pl-1.5 py-1.5 bg-slate-100/50 border border-slate-200 rounded-full hover:bg-white hover:border-blue-900 transition-all active:scale-95"
          >
            <div className="w-8 h-8 flex items-center justify-center bg-white rounded-full border border-slate-200 group-hover:bg-blue-600 transition-colors">
              <span className="material-symbols-outlined text-[18px] text-slate-600 group-hover:text-white">arrow_back_ios_new</span>
            </div>
            <span className="text-xs font-bold text-slate-600 group-hover:text-blue-900">Home</span>
          </button>

          {/* Synchronized Status Indicator */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 border border-blue-100">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            <p className="text-[10px] font-bold text-green-500 uppercase tracking-wide">Confirmed</p>
          </div>
        </div>

        {/* HEADER TEXT */}
        <div className="text-left space-y-1">
          <h2 className="text-3xl font-bold text-slate-900 leading-tight">
            Your trip is ready
          </h2>
          <p className="text-slate-500 text-sm">Driver has been notified and is moving.</p>
        </div>

        {/* MAP VISUAL - Blue & Slate Only */}
        <div className="relative rounded-[2rem] overflow-hidden border border-slate-100 h-44 bg-slate-50">
          <div className="absolute inset-0 opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/graphy.png')]" />
          
          <svg className="absolute inset-0 w-full h-full p-8" viewBox="0 0 600 120">
            <path d="M 50 80 Q 300 80 550 40" stroke="#CBD5E1" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M 50 80 Q 300 80 550 40" stroke="#2563EB" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="1 12" />
            <circle cx="50" cy="80" r="6" fill="#2563EB" />
            <circle cx="550" cy="40" r="6" fill="#64748B" />
          </svg>

          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm border border-slate-100 text-left">
            <p className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1">Arrival</p>
            <p className="text-lg font-bold text-slate-900 leading-none">{confirmedTrip.duration}</p>
          </div>
        </div>

        {/* DRIVER CARD */}
        <div className="bg-slate-50/50 rounded-[2rem] border border-slate-100 p-5 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <img
              src={`https://i.pravatar.cc/150?u=${confirmedTrip.id}`}
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white shadow-sm"
              alt={confirmedTrip.driver}
            />
            <div className="flex-1 text-left">
              <p className="text-lg font-bold text-slate-900 leading-tight">{confirmedTrip.driver}</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center text-amber-500">
                  <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                  <span className="ml-1 text-xs font-bold text-slate-700">{confirmedTrip.rating}</span>
                </div>
                <span className="text-xs font-medium text-slate-400">• {confirmedTrip.reviews} reviews</span>
              </div>
            </div>
            <button className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-slate-600 flex items-center justify-center hover:text-blue-600 transition-colors shadow-sm">
              <span className="material-symbols-outlined text-[20px]">chat</span>
            </button>
          </div>

          {/* View Driver Button */}
          <button 
            onClick={() => {/* View driver logic */}}
            className="w-full py-3 bg-white border border-slate-200 rounded-xl text-slate-700 text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition-all"
          >
            <span className="material-symbols-outlined text-sm">person</span>
            View Driver Profile
          </button>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col gap-3">
          <button className="w-full py-4 bg-blue-600 rounded-[1.5rem] text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-700 transition-all active:scale-[0.98] shadow-lg shadow-blue-100">
            <span className="material-symbols-outlined text-sm">share</span>
            Share live status
          </button>
          
          <button 
            onClick={() => setShowCancelConfirm(true)}
            className="w-full py-4 bg-white border border-slate-200 rounded-[1.5rem] text-slate-500 font-bold text-sm hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">close</span>
            Cancel Trip
          </button>
        </div>

      </div>
    </div>
  </div>
)}

      {/* --- FOOTER NAVIGATION --- */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/80 backdrop-blur-md rounded-t-2xl shadow-[0px_-12px_32px_rgba(25,27,35,0.06)] border-t border-primary/10">
        <button onClick={() => navigate('/user/home')} className="flex flex-col items-center justify-center px-5 py-1 rounded-full bg-blue-500 text-white">
          <span className="material-symbols-outlined">home</span>
          <span className="text-xs font-bold tracking-wider">Home</span>
        </button>
        <button className="flex flex-col items-center justify-center px-5 py-1 rounded-full bg-transparent text-slate-400">
          <span className="material-symbols-outlined">local_shipping</span>
          <span className="text-xs font-bold tracking-wider">Deliveries</span>
        </button>
        <button className="flex flex-col items-center justify-center px-5 py-1 rounded-full bg-transparent text-slate-400">
          <span className="material-symbols-outlined">payments</span>
          <span className="text-xs font-bold tracking-wider">Wallet</span>
        </button>
        <button className="flex flex-col items-center justify-center px-5 py-1 rounded-full bg-transparent text-slate-400">
          <span className="material-symbols-outlined">person</span>
          <span className="text-xs font-bold tracking-wider">Profile</span>
        </button>
      </nav>
    </div>
  );
};

export default RideSharing;