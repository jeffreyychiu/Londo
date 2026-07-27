import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DriverDashboard: React.FC = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const navigate = useNavigate();
  const [zoomLevel, setZoomLevel] = useState(1);

  const deliveries = [
    { id: 1, type: 'delivery', orderId: 'D3920', from: 'Paddington', to: 'Soho', time: '2:15 PM', earnings: 18.4 },
    { id: 2, type: 'break', label: 'Break Duration', duration: '30 min rest', time: '12:30 PM' },
    { id: 3, type: 'delivery', orderId: 'D3918', from: "King's Cross", to: 'Westminster', time: '11:45 AM', earnings: 24.1 },
  ];

  const handleCashOut = () => alert('Cash out functionality coming soon!');

  // Zoom Logic
  const zoomIn = () => setZoomLevel(prev => Math.min(prev + 0.3, 2.5));
  const zoomOut = () => setZoomLevel(prev => Math.max(prev - 0.3, 1));
  const resetZoom = () => setZoomLevel(1);

  return (
    <div className="bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 min-h-screen pb-32">
      {/* Original Header Restored */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-slate-950/70 flex justify-between items-center px-6 py-4 shadow-md rounded-b-2xl">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary text-3xl cursor-pointer hover:scale-110 transition-transform">menu</span>
          <h1 className="text-2xl font-bold tracking-tight text-primary font-headline">Lando</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-full p-1 shadow-inner">
            <button
              onClick={() => setIsOnline(true)}
              className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all ${
                isOnline ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg' : 'text-slate-400'
              }`}
            >ONLINE</button>
            <button
              onClick={() => setIsOnline(false)}
              className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all ${
                !isOnline ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg' : 'text-slate-500'
              }`}
            >OFFLINE</button>
          </div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center overflow-hidden shadow-lg">
            <img
              alt="Driver profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRa5l9AgFs9N_xVs8In1fFRF1QyCQCfOTVwqr1w6Od-Kdd8jZwSCj19Pl7P9HdXuGLTNnBxi4oVbShMMd-T2bEOLW5_PI5E9GfljMwLCMMEP6XX12Tw1r1rdWfXz53SVx6VcturqEVr1VcDvUVCLCV_QWI2FUkBjNjJygt2jY2msQ236by8rZI1uNqwfyoZoI866pNF_akGsXWzG49KMGIinTt4gRJaq7rgHOF2pzZp0MBdCAy2SYGr2KLn2dqY5G5d6-o6RrvOWqD"
            />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pt-6 space-y-8">
        {/* Earnings Card */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 relative bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-8 rounded-3xl shadow-2xl overflow-hidden">
            <div className="relative z-10">
              <p className="uppercase font-semibold text-xs tracking-widest opacity-80 mb-1">Current Balance</p>
              <h2 className="text-5xl font-extrabold tracking-tight mb-6">$145.50</h2>
              <div className="flex items-center gap-8">
                <div className="flex flex-col">
                  <span className="uppercase font-semibold text-xs opacity-70 tracking-wider">Today's Deliveries</span>
                  <span className="text-2xl font-bold">12</span>
                </div>
                <div className="w-px h-8 bg-white/30"></div>
                <div className="flex flex-col">
                  <span className="uppercase font-semibold text-xs opacity-70 tracking-wider">Online Time</span>
                  <span className="text-2xl font-bold">6h 42m</span>
                </div>
              </div>
            </div>
            <div className="absolute right-6 bottom-6">
              <button onClick={handleCashOut} className="bg-white text-blue-600 px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform">
                Cash Out
              </button>
            </div>
          </div>

          <div className="md:col-span-4 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-100 text-blue-700 p-2 rounded-xl">
                  <span className="material-symbols-outlined">delivery_dining</span>
                </span>
                <span className="text-green-500 text-xs font-bold">+18% vs LW</span>
              </div>
              <p className="uppercase font-semibold text-xs opacity-70 tracking-widest mb-1">This Week</p>
              <h3 className="text-2xl font-bold mb-2">$892.20</h3>
              <div className="flex flex-col gap-2 text-sm opacity-80">
                <div className="flex justify-between"><span>On-Time Rate</span><span className="font-semibold text-green-500">94%</span></div>
                <div className="flex justify-between"><span>Customer Rating</span><span className="font-semibold">4.7 ⭐</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* Map & Recent Activity */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Realistic Heatmap Container */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold">Live Heatmap</h3>
            <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-lg bg-slate-200 dark:bg-slate-800">
              {/* Map Layer */}
              <img
                alt="Map background"
                className="w-full h-full object-cover grayscale opacity-40 transition-transform duration-500 ease-out"
                style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center' }}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfiqkfuTN9ux90K-G9XcMT6802QPpvoUlcOvh-VEhpfCwxhfGvCcUHlBQstjTKt9DxzMVMoAHw6iq0y_hiKOpBrCPAbBDfE1_yJXQV-RHlgG-Npqjme7YlvPE0QpL2CnBBpp9mKr56OuqtBQk8ttyGrU8LmAv8pqTI4lc1ptRnMAxnH95hiK8kKjrch-cmm3vEVPUVbSE1VR6LxDT1al_9pTaHuLtPthaRN2prRTHeozFn6LEOBwzoewOTD1VTADeO56lGyTDVhSRK"
              />
              
              {/* Floating Realistic Controls */}
              <div className="absolute right-4 top-4 flex flex-col gap-2">
                <button onClick={zoomIn} className="w-10 h-10 bg-white dark:bg-slate-700 rounded-full shadow-md flex items-center justify-center hover:bg-slate-50 transition-colors">
                  <span className="material-symbols-outlined text-blue-600">add</span>
                </button>
                <button onClick={zoomOut} className="w-10 h-10 bg-white dark:bg-slate-700 rounded-full shadow-md flex items-center justify-center hover:bg-slate-50 transition-colors">
                  <span className="material-symbols-outlined text-blue-600">remove</span>
                </button>
                <button onClick={resetZoom} className="w-10 h-10 bg-white dark:bg-slate-700 rounded-full shadow-md flex items-center justify-center hover:bg-slate-50 transition-colors">
                  <span className="material-symbols-outlined text-slate-400">my_location</span>
                </button>
              </div>

              {/* Demand Card Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-lg p-4 rounded-2xl flex items-center justify-between shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-white shadow-md">
                    <span className="material-symbols-outlined">bolt</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold">High Demand Zone</p>
                    <p className="text-xs opacity-70">1.5x Surge in Shoreditch</p>
                  </div>
                </div>
                <span className="material-symbols-outlined">chevron_right</span>
              </div>
            </div>
          </div>

          {/* Recent Deliveries */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold">Recent Deliveries</h3>
        <button className="text-blue-500 border border-blue-500 bg-transparent font-bold text-sm hover:bg-blue-500 hover:text-white transition-colors duration-200">
          View History
        </button>
            </div>
            <div className="space-y-3">
              {deliveries.map((item) => (
                <div key={item.id} className="bg-white dark:bg-slate-800 rounded-3xl p-5 flex items-center gap-4 shadow-md">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${item.type === 'delivery' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'}`}>
                    <span className="material-symbols-outlined">{item.type === 'delivery' ? 'local_shipping' : 'local_cafe'}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <p className="font-bold">{item.type === 'delivery' ? `Order #${item.orderId}` : item.label}</p>
                      <p className="text-xs opacity-70">{item.time}</p>
                    </div>
                    <p className="text-sm opacity-70">{item.type === 'delivery' ? `${item.from} → ${item.to}` : item.duration}</p>
                  </div>
                  <p className={`font-bold ${item.type === 'delivery' ? 'text-blue-600' : 'text-gray-400'}`}>
                    {item.earnings ? `$${item.earnings.toFixed(2)}` : '--'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Original Bottom Navigation Restored */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md rounded-t-2xl shadow-[0px_-12px_32px_rgba(25,27,35,0.06)] border-t border-primary/10 dark:border-slate-800">
        <button
          onClick={() => { navigate('/driver/dashboard'); setActiveTab('home'); }}
          className={`flex flex-col items-center justify-center px-5 py-1 rounded-full ${
            activeTab === 'home' ? 'bg-blue-500 text-white' : 'bg-transparent text-slate-400 dark:bg-slate-950'
          }`}
        >
          <span className="material-symbols-outlined">home</span>
          <span className="text-xs font-bold tracking-wider">Home</span>
        </button>

        <button
          onClick={() => { navigate('/driver/upcoming-deliveries'); setActiveTab('deliveries'); }}
          className={`flex flex-col items-center justify-center px-5 py-1 rounded-full ${
            activeTab === 'deliveries' ? 'bg-blue-500 text-white' : 'bg-transparent text-slate-400 dark:bg-slate-950'
          }`}
        >
          <span className="material-symbols-outlined">local_shipping</span>
          <span className="text-xs font-bold tracking-wider">Deliveries</span>
        </button>

        <button
          onClick={() => { navigate('/driver/wallet'); setActiveTab('wallet'); }}
          className={`flex flex-col items-center justify-center px-5 py-1 rounded-full ${
            activeTab === 'wallet' ? 'bg-blue-500 text-white' : 'bg-transparent text-slate-400 dark:bg-slate-950'
          }`}
        >
          <span className="material-symbols-outlined">payments</span>
          <span className="text-xs font-bold tracking-wider">Wallet</span>
        </button>

        <button
          onClick={() => { navigate('/driver/profile'); setActiveTab('profile'); }}
          className={`flex flex-col items-center justify-center px-5 py-1 rounded-full ${
            activeTab === 'profile' ? 'bg-blue-500 text-white' : 'bg-transparent text-slate-400 dark:bg-slate-950'
          }`}
        >
          <span className="material-symbols-outlined">person</span>
          <span className="text-xs font-bold tracking-wider">Profile</span>
        </button>
      </nav>
    </div>
  );
}

export default DriverDashboard;