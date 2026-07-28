import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../common';
import londoLogo from '../assets/logo.png';

type PackageType = 'standard' | 'perishable';

const DeliveryRequest: React.FC = () => {
  const navigate = useNavigate();

  // --- STATE ---
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [packageType, setPackageType] = useState<PackageType>('standard');
  const [weight, setWeight] = useState<number>(0);
  const [instructions, setInstructions] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [isExpress, setIsExpress] = useState(false);

  // Sender State
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
    const [senderNote, setSenderNote] = useState('');


  // Recipient State
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [recipientAddress, setRecipientAddress] = useState('');

  // Modal & Confirmation State
  const [showModal, setShowModal] = useState(false);
  const [confirmAccuracy, setConfirmAccuracy] = useState(false);
  const [confirmMedia, setConfirmMedia] = useState(false);
  const [confirmTerms, setConfirmTerms] = useState(false);

  // --- LOGIC ---
  const estimatedFare = useMemo(() => {
    const baseRate = 5;
    const perKg = 2.5;
    const expressSurcharge = isExpress ? 15 : 0;
    const multiplier = packageType === 'perishable' ? 1.5 : 1;
    return parseFloat(((baseRate + weight * perKg + expressSurcharge) * multiplier).toFixed(2));
  }, [weight, packageType, isExpress]);

  const handleSwitch = () => {
    const temp = pickupLocation;
    setPickupLocation(dropoffLocation);
    setDropoffLocation(temp);
  };

  const handleOpenModal = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleFinalSubmit = () => {
    if (confirmAccuracy && confirmMedia && confirmTerms) {
      navigate('/user/home');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100 relative overflow-hidden">
      
      {showModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
    <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-xl" onClick={() => setShowModal(false)} />
    
    <div className="relative bg-white w-full max-w-xl rounded-[3.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden animate-in fade-in zoom-in duration-500 max-h-[90vh] flex flex-col border border-white">
      
      <div className="p-10 overflow-hidden">
        <div className="flex justify-between items-end mb-3">
          <div className="text-left">
            <h3 className="text-3xl font-black tracking-tighter text-slate-900 leading-none">Review Request</h3>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Total Fees</p>
            <p className="text-2xl font-black text-blue-600">${estimatedFare}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">

          <div className="col-span-2 group bg-slate-50/50 hover:bg-slate-50 transition-colors p-6 rounded-[2.5rem] border border-slate-100 text-left">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-600">From</p>
                <p className="font-bold text-slate-800 leading-tight">{senderName || '—'}</p>
                <p className="text-[11px] text-slate-400 font-medium">{senderPhone}</p>
              </div>
              <div className="space-y-1 border-l border-slate-200 pl-8">
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-orange-600">To</p>
                <p className="font-bold text-slate-800 leading-tight">{recipientName || '—'}</p>
                <p className="text-[11px] text-slate-400 font-medium">{recipientPhone}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50/50 p-6 rounded-[2.5rem] border border-slate-100 text-left">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-600 mb-3">Shipment</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <span className="material-symbols-outlined text-sm opacity-40">calendar_today</span>
                {deliveryDate || 'ASAP'}
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <span className="material-symbols-outlined text-sm opacity-40">weight</span>
                {weight}kg • {packageType}
              </div>
            </div>
          </div>

          {/* Special Instructions Mini-Card */}
          <div className="bg-slate-50/50 p-6 rounded-[2.5rem] border border-slate-100 text-left">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">Delivery Note</p>
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium line-clamp-2">
              {instructions || 'No special handling noted.'}
            </p>
          </div>
        </div>

       <div className="mb-2 group relative overflow-hidden rounded-[2.5rem] border border-slate-200/50 bg-white p-8">
  <div className="absolute -left-4 -top-4 h-24 w-24 bg-blue-50/50 blur-3xl" />
  <div className="absolute -right-4 -bottom-4 h-24 w-24 bg-orange-50/50 blur-3xl" />

  <div className="relative z-10 flex items-center justify-between gap-6">
    
    <div className="flex-1 space-y-1.5">
      <div className="flex items-center gap-2">
        <div className="h-1.5 w-1.5 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.4)]" />
        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Origin</span>
      </div>
      <p className="pl-3.5 text-sm font-black tracking-tight text-slate-900 truncate">
        {pickupLocation || 'Select Pickup'}
      </p>
    </div>

    <div className="relative flex flex-col items-center px-4">
      {/* Dynamic Progress Line */}
      <div className="relative h-[2px] w-24 overflow-hidden rounded-full bg-slate-100">
        <div className="absolute inset-y-0 left-0 w-full animate-route-flow bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-60" />
      </div>
      
      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
        <div className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-100 bg-white shadow-sm group-hover:scale-110 transition-transform duration-500">
          <span className="material-symbols-outlined text-[14px] text-slate-400 group-hover:text-blue-600 transition-colors">
            move_up
          </span>
        </div>
      </div>
    </div>

    <div className="flex-1 space-y-1.5 text-right">
      <div className="flex items-center justify-end gap-2">
        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Destination</span>
        <div className="h-1.5 w-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.4)]" />
      </div>
      <p className="pr-3.5 text-sm font-black tracking-tight text-slate-900 truncate">
        {dropoffLocation || 'Select Dropoff'}
      </p>
    </div>
  </div>
</div>

        <div className="space-y-3 mb-8">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input type="checkbox" className="h-5 w-5 flex-shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-all" 
              checked={confirmAccuracy} onChange={(e) => setConfirmAccuracy(e.target.checked)} />
            <span className="text-sm text-left font-medium text-slate-600 group-hover:text-slate-900">
              I hereby confirm that the package information is accurate. 
            </span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer group">
            <input type="checkbox" className="h-5 w-5 flex-shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-all" 
              checked={confirmMedia} onChange={(e) => setConfirmMedia(e.target.checked)} />
            <span className="text-sm text-left font-medium text-slate-600 group-hover:text-slate-900">
              I confirm that all uploaded media truthfully represents the package’s current condition.
            </span>
          </label>
          
          <label className="flex items-center gap-3 cursor-pointer group">
            <input type="checkbox" className="h-5 w-5 flex-shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-all"
              checked={confirmTerms} onChange={(e) => setConfirmTerms(e.target.checked)} />
            <span className="text-sm text-left font-medium text-slate-600 group-hover:text-slate-900">
              I acknowledge and accept all applicable terms and conditions.
            </span>
          </label>
        </div>

        <div className="flex gap-5 mb-4">
          <button onClick={() => setShowModal(false)} className="flex-1 flex items-center justify-center px-8 py-4 rounded-2xl font-bold text-black bg-transparent border border-slate-200 hover:bg-slate-50 transition-all gap-2">
            <span className="material-symbols-outlined text-[20px]">edit</span>
            Edit
          </button>
          <button 
            disabled={!confirmAccuracy || !confirmMedia || !confirmTerms}
            onClick={handleFinalSubmit}
            className="flex-[1.5] flex items-center justify-center px-8 py-4 rounded-2xl font-black bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-30 disabled:cursor-not-allowed shadow-xl shadow-blue-500/20 transition-all gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">check_circle</span> 
            Continue 
          </button>
        </div>
      </div>
    </div>
  </div>
)}

      <header className="fixed top-0 inset-x-0 h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 z-[100] px-8 flex items-center justify-between">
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
        
        <div className="flex items-center gap-4 bg-slate-50 p-1.5 pr-5 rounded-2xl border border-slate-200/50">
          <img className="w-10 h-10 rounded-xl object-cover shadow-sm border border-white" src="https://i.pravatar.cc/150?u=alex" alt="User" />
          <div className="hidden sm:block leading-tight">
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest text-left">Gold Member</p>
            <p className="text-sm font-bold text-slate-800">Alex Newman</p>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
        <div className="mb-12 text-center sm:text-left">
          <h2 className="text-5xl font-black tracking-tight text-slate-900 mb-3">Delivery Request</h2>
          <p className="text-slate-500 text-lg font-medium text-left">Safe, transparent, and ultra-fast logistics.</p>
        </div>
        

        <form onSubmit={handleOpenModal} className="space-y-8">
          
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <button type="button" onClick={handleSwitch} className="group flex items-center justify-center w-12 h-12 bg-white border border-slate-200 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300">
                <span className="material-symbols-outlined text-slate-400 group-hover:text-blue-600 group-hover:rotate-180 transition-transform duration-500">swap_horiz</span>
              </button>
            </div>
            <div className="bg-white p-7 rounded-[2.5rem] border border-slate-200/60 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-blue-600">
                <span className="material-symbols-outlined text-[22px]">location_on</span>
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">Pickup Point</h3>
              </div>
              <input value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)} placeholder="Where should we pick up?" className="w-full bg-slate-50 rounded-2xl px-5 py-4 border-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium" />
            </div>
            <div className="bg-white p-7 rounded-[2.5rem] border border-slate-200/60 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-orange-600">
                <span className="material-symbols-outlined text-[22px]">near_me</span>
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">Dropoff Point</h3>
              </div>
              <input value={dropoffLocation} onChange={(e) => setDropoffLocation(e.target.value)} placeholder="Where is it going?" className="w-full bg-slate-50 rounded-2xl px-5 py-4 border-none focus:ring-2 focus:ring-orange-500/20 transition-all font-medium" />
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
               <span className="material-symbols-outlined text-indigo-600">calendar_clock</span>
               <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">Delivery Schedule</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-2 text-left block">Pickup Date & Time</label>
                <div className="flex items-center gap-3 bg-blue-50/50 border border-blue-100 p-4 rounded-2xl">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                  </span>
                  <p className="text-sm font-bold text-blue-700">Based on Driver Availability</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-2 text-left block">Delivery Date*</label>
                <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} className="w-full bg-slate-50 rounded-2xl px-5 py-4 border-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-bold text-slate-700" />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-2 text-left block">Express Delivery?</label>
                <div onClick={() => setIsExpress(!isExpress)} className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${isExpress ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 bg-slate-50'}`}>
                  <span className={`text-sm font-black uppercase ${isExpress ? 'text-indigo-700' : 'text-slate-400'}`}>{isExpress ? 'Yes, Fast' : 'No, Standard'}</span>
                  <div className={`w-10 h-6 rounded-full relative transition-colors ${isExpress ? 'bg-indigo-600' : 'bg-slate-300'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isExpress ? 'left-5' : 'left-1'}`} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm text-left">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-blue-600 text-white text-[10px] font-black">1</span>
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">Sender Details</h3>
              </div>
              <div className="space-y-4">
                <input value={senderName} onChange={(e) => setSenderName(e.target.value)} placeholder="Full Name*" className="w-full bg-slate-50 rounded-2xl px-5 py-4 border-none focus:ring-2 focus:ring-blue-500/10 transition-all" />
                <div className="grid grid-cols-2 gap-3">
                  <input value={senderPhone} onChange={(e) => setSenderPhone(e.target.value)} placeholder="Phone*" className="w-full bg-slate-50 rounded-2xl px-5 py-4 border-none focus:ring-2 focus:ring-blue-500/10 transition-all" />
                  <input value={senderEmail} onChange={(e) => setSenderEmail(e.target.value)} placeholder="Email" className="w-full bg-slate-50 rounded-2xl px-5 py-4 border-none focus:ring-2 focus:ring-blue-500/10 transition-all" />
                </div>
                <input value={senderNote} onChange={(e) => setSenderNote(e.target.value)} placeholder="Special message (Optional)" className="w-full bg-slate-50 rounded-2xl px-5 py-4 border-none focus:ring-2 focus:ring-blue-500/10 transition-all" />

              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm text-left">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-orange-500 text-white text-[10px] font-black">2</span>
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">Recipient Details</h3>
              </div>
              <div className="space-y-4">
                <input value={recipientName} onChange={(e) => setRecipientName(e.target.value)} placeholder="Full Name*" className="w-full bg-slate-50 rounded-2xl px-5 py-4 border-none focus:ring-2 focus:ring-orange-500/10 transition-all" />
                <input value={recipientPhone} onChange={(e) => setRecipientPhone(e.target.value)} placeholder="Phone Number*" className="w-full bg-slate-50 rounded-2xl px-5 py-4 border-none focus:ring-2 focus:ring-orange-500/10 transition-all" />
                <input value={recipientAddress} onChange={(e) => setRecipientAddress(e.target.value)} placeholder="Verify Delivery Address*" className="w-full bg-slate-50 rounded-2xl px-5 py-4 border-none focus:ring-2 focus:ring-orange-500/10 transition-all" />
              </div>
            </div>
          </div>

          {/* PACKAGE SPECS */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm space-y-6">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 text-left">Package Properties</h3>
            <div className="grid grid-cols-2 gap-4">
              <button type="button" onClick={() => setPackageType('standard')} className={`p-5 rounded-2xl border-2 transition-all flex items-center justify-center gap-3 ${packageType === 'standard' ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold' : 'border-transparent bg-slate-50 text-slate-400'}`}>
                <span className="material-symbols-outlined">package_2</span> Standard
              </button>
              <button type="button" onClick={() => setPackageType('perishable')} className={`p-5 rounded-2xl border-2 transition-all flex items-center justify-center gap-3 ${packageType === 'perishable' ? 'border-orange-600 bg-orange-50 text-orange-700 font-bold' : 'border-transparent bg-slate-50 text-slate-400'}`}>
                <span className="material-symbols-outlined">restaurant</span> Perishable
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <input type="number" value={weight || ''} onChange={(e) => setWeight(parseFloat(e.target.value) || 0)} placeholder="Package Weight" className="w-full bg-slate-50 p-5 rounded-2xl border-none focus:ring-2 focus:ring-blue-500/10 text-xl font-bold pr-12" />
                <span className="absolute right-5 top-1/2 -translate-y-1/2 font-black text-slate-300">KG</span>
              </div>
              <label className="flex items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-4 hover:bg-slate-50 cursor-pointer group transition-all">
                <span className="material-symbols-outlined text-slate-300 group-hover:text-blue-500 mr-2 transition-colors">add_a_photo</span>
                <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter group-hover:text-slate-600">Upload Media</span>
                <input type="file" className="hidden" />
              </label>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm text-left">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Instructions</h3>
            <textarea value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Dropoff codes, specific locations, or special handling notes..." className="w-full bg-slate-50 p-6 rounded-2xl border-none focus:ring-2 focus:ring-blue-500/10 min-h-[120px] resize-none font-medium" />
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
               <span className="material-symbols-outlined text-blue-600">security_update_good</span>
               <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">Guidelines & Safety</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 text-left">
              {[
                { icon: 'inventory_2', title: 'Secure Packaging', desc: 'Items must be properly sealed and cushioned to prevent damage.' },
                { icon: 'cancel', title: 'Prohibited Items', desc: 'No hazardous materials, illegal substances, or flammable items allowed.' },
                { icon: 'id_card', title: 'ID Verification', desc: 'Recipients may be asked to show valid ID for high-value deliveries.' },
                { icon: 'done_all', title: 'Final Check', desc: 'Double check both addresses. Re-routing will incur extra charges.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors duration-300">
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-[13px] font-black uppercase tracking-wider text-slate-800 mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden bg-slate-900/5 p-1 rounded-[2.8rem] shadow-2xl shadow-blue-500/20">
            <div className="relative flex flex-col sm:flex-row justify-between items-center bg-gradient-to-br from-blue-500 to-indigo-600 p-8 rounded-[2.6rem] gap-6 overflow-hidden">
              <div className="absolute -left-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-[50px] pointer-events-none" />
              <div className="z-10 text-center sm:text-left">
                <p className="text-[11px] font-black text-blue-100 uppercase tracking-[0.3em] mb-1 opacity-90">Estimated Fare</p>
                <div className="flex items-baseline gap-1 text-white">
                  <span className="text-xl font-bold opacity-60">$</span>
                  <span className="text-5xl font-black tracking-tighter">{estimatedFare.toFixed(2)}</span>
                </div>
              </div>
              <Button type="submit" className="group z-10 w-full  sm:w-auto bg-transparent hover:bg-transparent hover:border-transparent border px-12 py-5 rounded-[1.8rem] font-black text-xl text-white hover:scale-[1.06] active:scale-95 transition-all duration-300 ease-out flex items-center justify-center gap-3">
                Confirm Request
                <span className="material-symbols-outlined font-bold group-hover:translate-x-1 transition-transform duration-300">arrow_forward</span>
              </Button>
            </div>
          </div>
        </form>
        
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

export default DeliveryRequest;