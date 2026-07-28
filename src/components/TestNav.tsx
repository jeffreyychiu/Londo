import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from './common';

const TestNav: React.FC = () => {
  const portals = [
    {
      title: "User Portal",
      desc: "Book rides and deliveries",
      icon: "👤",
      path: "/user/login",
      theme: "hover:shadow-blue-200/50 hover:border-blue-300",
      accent: "bg-blue-50 text-blue-600",
      email: "user@example.com"
    },
    {
      title: "Driver Portal",
      desc: "Accept rides and earn money",
      icon: "🚗",
      path: "/driver/login",
      theme: "hover:shadow-emerald-200/50 hover:border-emerald-300",
      accent: "bg-emerald-50 text-emerald-600",
      email: "driver@example.com"
    },
    {
      title: "Admin Portal",
      desc: "Manage users and drivers",
      icon: "⚙️",
      path: "/admin/login",
      theme: "hover:shadow-purple-200/50 hover:border-purple-300",
      accent: "bg-purple-50 text-purple-600",
      email: "admin@example.com"
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 relative overflow-hidden font-sans">
      {/* Aurora Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] -z-10 opacity-40">
        <div className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-blue-200 rounded-full blur-[120px] mix-blend-multiply" />
        <div className="absolute top-[5%] right-[10%] w-[400px] h-[400px] bg-purple-100 rounded-full blur-[100px] mix-blend-multiply" />
        <div className="absolute top-[20%] left-[30%] w-[600px] h-[300px] bg-pink-100 rounded-full blur-[120px] mix-blend-multiply" />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-24 relative">
        {/* Navigation / Logo Area */}
        <nav className="flex justify-center mb-16">
          <div className="px-4 py-2 rounded-2xl bg-white/50 backdrop-blur-md border border-slate-200/60 shadow-sm flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-sm font-bold tracking-tight text-slate-800">LONDO MOBILITY</span>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="text-center mb-24">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 mb-6 italic">
            Move <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Fast.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
            The intelligent interface for urban logistics and transportation.
          </p>
        </header>

        {/* Portal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {portals.map((portal) => (
            <Link key={portal.path} to={portal.path} className="group">
              <Card className={`relative h-full border-slate-200/80 bg-white/70 backdrop-blur-md transition-all duration-500 p-8 rounded-[2rem] hover:-translate-y-3 shadow-xl shadow-slate-200/20 ${portal.theme}`}>
                <div className="flex flex-col h-full">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-inner flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform duration-500 border border-slate-100">
                    {portal.icon}
                  </div>
                  
                  <h2 className="text-2xl font-bold tracking-tight mb-2">{portal.title}</h2>
                  <p className="text-slate-500 text-sm mb-10 leading-relaxed">{portal.desc}</p>
                  
                  <div className={`mt-auto rounded-2xl p-4 transition-colors duration-500 ${portal.accent}`}>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">Access Node</p>
                    <code className="text-xs font-mono font-semibold">{portal.email}</code>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Dynamic Feature Section */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-100 to-purple-100 rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative bg-white/80 backdrop-blur-sm border border-slate-200 p-12 rounded-[2.5rem]">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {[
                { label: "Uptime", val: "99.9%" },
                { label: "Latency", val: "<40ms" },
                { label: "Coverage", val: "Global" },
                { label: "Security", val: "L3 Enc." }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</div>
                  <div className="text-3xl font-black text-slate-800 tracking-tighter">{stat.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestNav;