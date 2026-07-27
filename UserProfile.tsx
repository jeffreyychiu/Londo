import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import londoLogo from '../assets/logo.png';

const UserProfile: React.FC = () => {
  const navigate = useNavigate()

  const btnOutline = "bg-blue-500 text-white px-6 py-4 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 shrink-0 font-black text-xs uppercase tracking-widest group"

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-blue-200/40 to-blue-300/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[5%] right-[-5%] w-[40%] h-[40%] rounded-full bg-gradient-to-tr from-sky-200/30 to-blue-200/30 blur-[100px]" />
      </div>

      <header className="fixed top-0 inset-x-0 h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 z-[100] px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="group flex items-center gap-3 pr-3 pl-3 bg-slate-100/50 border border-slate-200 rounded-full hover:bg-white hover:border-blue-900 transition-all active:scale-95">
            <div className="w-8 h-8 flex items-center justify-center bg-white rounded-full border border-slate-200 group-hover:bg-blue-600 transition-colors">
              <span className="material-symbols-outlined text-[18px] text-slate-600 group-hover:text-white">arrow_back_ios_new</span>
            </div>
          </button>
          <img src={londoLogo} alt="Londo" className="h-12 w-auto select-none" />
        </div>
        
        <div className="flex items-center gap-4 bg-slate-50 p-1.5 pr-5 rounded-2xl border border-slate-200/50">
          <img className="w-10 h-10 rounded-xl object-cover shadow-sm border border-white" src="https://i.pravatar.cc/150?u=alex" alt="User" />
          <div className="hidden sm:block leading-tight">
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Gold Member</p>
            <p className="text-sm font-bold text-slate-800">Alex Newman</p>
          </div>
        </div>
      </header>

      <main className="relative max-w-3xl mx-auto px-6 pt-24 pb-10">
        
        <div className="flex items-center gap-4 mb-8 px-2">
          <h3 className="text-xs font-black uppercase tracking-[0.1em] text-slate-400">Account Balance</h3>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
        </div>

        <div className="relative group mb-14">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-[3rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative overflow-hidden bg-[#0F172A] rounded-[2.8rem] w-full min-h-[260px] p-10 flex flex-col justify-between shadow-2xl">
            <div className="absolute top-0 right-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500 rounded-full blur-[100px] animate-pulse" />
            </div>
            
            <div className="relative z-10 flex justify-between items-start text-left">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                  <p className="text-[10px] uppercase font-black tracking-[0.25em] text-blue-400/80">Available Liquidity</p>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl md:text-6xl font-black tracking-tighter text-white">$1,128.40</span>
                </div>
              </div>
              <div className="px-4 py-2 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
                <span className="text-xs font-black italic tracking-tighter text-white opacity-80 uppercase">Londo Elite</span>
              </div>
            </div>

            <div className="relative z-10 flex justify-between items-end">
              <div className="text-left">
                <p className="text-sm font-mono tracking-[0.4em] text-slate-400 mb-2">•••• 4202</p>
                <div className="flex items-center gap-2">
                  <span className="w-8 h-5 bg-white/10 rounded-sm" />
                  <p className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-500">Gold Tier Access</p>
                </div>
              </div>
              <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:border-blue-400 hover:text-blue-400 transition-all active:scale-95">
                Add Funds
              </button>
            </div>
          </div>
        </div>

        {/* 🛰️ TRACKING CENTER */}
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-8 px-2">
            <h3 className="text-xs font-black uppercase tracking-[0.1em] text-slate-400">Live Activities</h3>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
          </div>

          <div className="grid gap-6">
            <div className="group relative overflow-hidden bg-white border border-slate-200 rounded-[2.8rem] shadow-sm hover:shadow-2xl transition-all duration-500">
              <div className="relative w-full h-44 bg-slate-100 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000" 
                  className="w-full h-full object-cover grayscale brightness-50 contrast-125 opacity-40 group-hover:scale-105 transition-transform duration-[10s]" 
                  alt="map" 
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                   <div className="relative w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-xl shadow-blue-500/50">
                      <div className="absolute -inset-4 bg-blue-500/20 rounded-full animate-ping" />
                   </div>
                </div>
              </div>

              <div className="relative p-8 -mt-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-start gap-5">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-slate-900 flex items-center justify-center overflow-hidden shrink-0 shadow-lg">
                        <img src="https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=200" className="w-full h-full object-cover opacity-80" alt="car" />
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-2 mb-1">
                          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[9px] font-black text-blue-600 uppercase">En Route</span>
                          <span className="text-[10px] font-bold text-slate-400">• 4 mins away</span>
                      </div>
                      <h4 className="text-xl font-black text-slate-900 tracking-tight">BMW 5 Series</h4>
                    </div>
                  </div>
                  <button className={btnOutline}>
                      <span className="text-xs font-black uppercase tracking-widest">Map View</span>
                      <span className="material-symbols-outlined text-[18px]">near_me</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-[2.5rem] p-6 flex items-center justify-between group hover:border-blue-400 transition-colors shadow-sm">
                <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:bg-blue-50 transition-all">
                        <span className="material-symbols-outlined text-slate-400 group-hover:text-blue-600 transition-colors">package_2</span>
                    </div>
                    <div className="text-left">
                        <h4 className="text-slate-900 font-black text-sm uppercase tracking-widest">Order #LX-882</h4>
                    </div>
                </div>
                <button className={btnOutline.replace('px-6 py-4', 'px-5 py-3 text-[10px]')}>
                    Details
                </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-8 pt-4 px-2">
          <h3 className="text-xs font-black uppercase tracking-[0.1em] text-slate-400">Account Summary</h3>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-14">
          {[
            { label: 'Total Trips', val: '24', icon: 'auto_awesome_motion' },
            { label: 'Avg Rating', val: '4.9', icon: 'star' },
            { label: 'Total Ride', val: '158', icon: 'local_taxi' }
          ].map((stat) => (
            <div key={stat.label} className="bg-white border border-slate-200 rounded-[2.2rem] p-6 shadow-sm group hover:border-blue-300 transition-all flex flex-col items-center justify-center text-center">
              <span className="material-symbols-outlined text-slate-300 group-hover:text-blue-600 transition-colors mb-2 text-[24px]">
                {stat.icon}
              </span>
              <p className="text-[9px] uppercase font-black tracking-widest text-slate-400 mb-1">{stat.label}</p>
              <p className="text-3xl font-black tracking-tighter text-slate-900">{stat.val}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 mb-8 px-2">
          <h3 className="text-xs font-black uppercase tracking-[0.1em] text-slate-400">Settings & Accessibility</h3>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
        </div>
        
        <div className="space-y-4 mb-10">
          {[
            { name: 'Ride Analytics', icon: 'analytics', desc: 'Efficiency & Spending' },
            { name: 'Payment Methods', icon: 'account_balance_wallet', desc: 'Manage cards & crypto' },
            { name: 'Security Protocol', icon: 'verified_user', desc: 'Identity & Encryption' },
            { name: 'Preferences', icon: 'settings_accessibility', desc: 'Vehicle & Accessibility' },
            { name: 'Support Hub', icon: 'help_center', desc: '24/7 Priority assistance' }
          ].map((item) => (
            <button
              key={item.name}
              className="w-full bg-white border-2 border-slate-100 p-5 rounded-[2rem] flex justify-between items-center group hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-blue-600 transition-colors">
                    {item.icon}
                  </span>
                </div>
                <div className="text-left">
                  <span className="block font-black text-slate-900 text-base">{item.name}</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{item.desc}</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300 text-[18px]">arrow_forward_ios</span>
            </button>
          ))}
        </div>

        <button
          onClick={() => navigate('/user/login')}
          className="w-full text-white font-black py-4 bg-blue-500 rounded-2xl text-[15px] uppercase tracking-[0.2em] shadow-lg shadow-blue-500/30 hover:bg-blue-600 transition-all active:scale-95"
        >
          Log out 
        </button>
      </main>
    </div>
  )
}

export default UserProfile