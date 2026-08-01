import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import londoLogo from '../assets/logo.png';
import { Mail, Phone, Lock, Globe, ChevronDown } from 'lucide-react';

const UserLogin: React.FC = () => {
  const [method, setMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+1');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && password.length >= 6;
  // const isPhoneValid = phone.length === 10;
  // const isFormValid = method === 'email' ? isEmailValid : isPhoneValid;
  const isFormValid = true;

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    // if (!isFormValid) return;
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 400));
    setIsLoading(false);
    navigate('/driver/dashboard');
  };

  return (
    <div className="h-screen w-full bg-[#050505] text-white flex flex-col items-center justify-center p-6 font-sans overflow-hidden relative">
      
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/[0.03] blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/[0.02] blur-[120px]" />
      </div>

      <div className="w-full max-w-[440px] flex flex-col items-center z-10">
        
        <div className="flex flex-col items-center -mb-4 group">
          <div className="relative w-44 h-44 transition-all duration-1000 group-hover:scale-105">
            <div className="absolute inset-0 bg-white blur-[100px] opacity-[0.05]" />
            <img 
              src={londoLogo} 
              alt="Londo Logo" 
              className="w-full h-full object-contain relative z-10 brightness-110 drop-shadow-2xl"
            />
          </div>
        </div>

        <div className="w-full backdrop-blur-3xl bg-[#0F0F0F]/90 border border-white/10 rounded-[2.5rem] p-10 shadow-2xl relative">
          
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold tracking-tight">Log In</h2>
            <p className="text-sm text-slate-500 font-medium mt-1">Select your secure method</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
             <button 
              type="button"
              onClick={() => setMethod('email')}
              className={`flex items-center justify-center gap-2 py-3 rounded-2xl text-[11px] font-bold uppercase tracking-widest transition-all duration-300 border
                ${method === 'email' 
                  ? 'bg-blue-600 border-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.2)]' 
                  : 'bg-transparent border-white/10 text-slate-500 hover:border-white/20'
                }`}
             >
              <Mail size={14} /> Email
             </button>
             <button 
              type="button"
              onClick={() => setMethod('phone')}
              className={`flex items-center justify-center gap-2 py-3 rounded-2xl text-[11px] font-bold uppercase tracking-widest transition-all duration-300 border
                ${method === 'phone' 
                  ? 'bg-blue-600 border-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.2)]' 
                  : 'bg-transparent border-white/10 text-slate-500 hover:border-white/20'
                }`}
             >
              <Phone size={14} /> Phone
             </button>
          </div>

          <form onSubmit={handleContinue} className="space-y-4">
            {method === 'email' ? (
              <div className="space-y-3">
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-white transition-colors" size={18} />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium outline-none focus:border-white/30 transition-all placeholder:text-slate-700"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-white transition-colors" size={18} />
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium outline-none focus:border-white/30 transition-all placeholder:text-slate-700"
                    />
                  </div>
                  
                  {/* ✨ Pure Text Helper Links */}
                  <div className="flex justify-between items-center px-1">
                    <button 
                      type="button" 
                      onClick={() => navigate('/forgot-password')}
                      className="bg-transparent border-none p-0 text-[9px] font-bold uppercase tracking-widest text-slate-600 hover:text-white transition-colors outline-none"
                    >
                      Forgot Password?
                    </button>
                    <button 
                      type="button" 
                      onClick={() => navigate('/user/signup')}
                      className="bg-transparent border-none p-0 text-[9px] font-bold uppercase tracking-widest text-slate-600 hover:text-white transition-colors outline-none"
                    >
                      New User?
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex gap-2">
                <div className="relative bg-white/[0.03] border border-white/10 rounded-2xl p-4 flex items-center gap-2 hover:border-white/30 transition-all cursor-pointer">
                  <Globe size={16} className="text-slate-500" />
                  <span className="text-sm font-bold">{countryCode}</span>
                  <ChevronDown size={14} className="text-slate-600" />
                  <select 
                    value={countryCode} 
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full"
                  >
                    <option value="+1">US +1</option>
                    <option value="+44">UK +44</option>
                    <option value="+91">IN +91</option>
                  </select>
                </div>
                <div className="relative flex-1 group">
                  <input
                    type="tel"
                    placeholder="000 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 px-4 text-lg font-medium outline-none focus:border-white/30 transition-all placeholder:text-slate-800"
                    maxLength={10}
                  />
                </div>
              </div>
            )}

            <button
              disabled={!isFormValid || isLoading}
              className={`w-full py-5 rounded-2xl font-bold text-[11px] uppercase tracking-[0.3em] transition-all duration-500 mt-4
                ${isFormValid
                  ? isLoading
                    ? 'bg-white/10 text-slate-300 cursor-wait'
                    : 'bg-white text-black hover:bg-slate-100 active:scale-95 shadow-xl'
                  : 'bg-white/5 text-slate-700 cursor-not-allowed'
                }`}
            >
              {isLoading ? 'Entering demo...' : 'Continue'}
            </button>
          </form>

          <div className="relative py-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5" /></div>
            <div className="relative flex justify-center">
              <span className="bg-[#0F0F0F] px-4 text-[9px] font-bold text-slate-700 tracking-widest uppercase">Or connect with</span>
            </div>
          </div>

          <div className="space-y-3">
            <button className="w-full flex items-center justify-center py-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-all group">
              <svg className="w-4 h-4 mr-3" viewBox="0 0 24 24"><path fill="currentColor" d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/></svg>
              <span className="text-[10px] font-bold uppercase tracking-wider">Google</span>
            </button>
            <button className="w-full flex items-center justify-center py-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-all group">
              <svg className="w-4 h-4 mr-3" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.96.95-2.06 1.72-3.25 1.72-1.15 0-1.48-.68-2.78-.68-1.32 0-1.74.66-2.77.68-1.12.02-2.31-.83-3.3-2.22-2.02-2.84-2.32-7.24-.37-9.58 1.12-1.34 2.62-2.11 4-2.11 1.28 0 2.06.63 3.1.63 1.02 0 1.58-.63 3.08-.63 1.08 0 2.3.51 3.2 1.45-2.61 1.51-2.15 5.31.5 6.47-.64 1.63-1.55 3.16-2.21 4.07zM12.03 7.25c-.21-2.14 1.48-4.14 3.42-4.25.32 2.37-2.12 4.38-3.42 4.25z"/></svg>
              <span className="text-[10px] font-bold uppercase tracking-wider">Apple</span>
            </button>
          </div>
        </div>

        <p className="mt-8 text-[9px] font-bold text-slate-800 uppercase tracking-[0.5em]">
          Londo Identity Node-01
        </p>
      </div>
    </div>
  );
};

export default UserLogin;