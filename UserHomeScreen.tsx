import React from 'react'
import { useNavigate } from 'react-router-dom'
import londoLogo from '../assets/logo.png';


const UserHomeScreen: React.FC = () => {
  const navigate = useNavigate()

  const recentRides = [
    {
      id: 1,
      destination: "Kitsilano Beach",
      date: "Yesterday, 4:20 PM",
      price: "$24.50",
      vehicle: "BMW 5 Series",
      status: "Completed",
      img: "https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=300"
    },
    {
      id: 2,
      destination: "Vancouver Intl Airport",
      date: "2 days ago, 10:15 AM",
      price: "$45.00",
      vehicle: "Tesla Model X",
      status: "Completed",
      img: "https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?q=80&w=300"
    },
    {
      id: 3,
      destination: "Gastown District",
      date: "Oct 22, 11:30 PM",
      price: "$18.20",
      vehicle: "Standard Sedan",
      status: "Completed",
      img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=300"
    },
    {
      id: 4,
      destination: "UBC Campus",
      date: "Oct 20, 8:45 AM",
      price: "$32.10",
      vehicle: "Premium SUV",
      status: "Completed",
      img: "https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?q=80&w=300"
    }
  ];

  return (
    <div className="bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 min-h-screen pb-32">
      
      {/* Indigo and Blue Flowing Animation (Pure Blue Shades) */}
      <style>{`
        @keyframes slowFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .indigo-blue-gradient {
          background: linear-gradient(120deg, #4f46e5, #3b82f6, #6366f1, #2563eb, #4f46e5);
          background-size: 200% 200%;
          animation: slowFlow 20s ease-in-out infinite;
        }
      `}</style>

      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-slate-950/70 flex justify-between items-center px-6 py-4 shadow-md rounded-b-2xl">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary text-3xl cursor-pointer hover:scale-110 transition-transform">
            menu
          </span>
            <img src={londoLogo} alt="Londo" className="h-12 w-auto select-none" />
          
        </div>

       <div className="flex items-center gap-4 bg-slate-50 p-1.5 pr-5 rounded-2xl border border-slate-200/50">
          <img className="w-10 h-10 rounded-xl object-cover shadow-sm border border-white" src="https://i.pravatar.cc/150?u=alex" alt="User" />
          <div className="hidden sm:block leading-tight">
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest text-left">Gold Member</p>
            <p className="text-sm font-bold text-slate-800">Alex Newman</p>
          </div> </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pt-8 space-y-10">

        <section>
          <h2 className="text-6xl text-primary mb-1 font-extrabold">
            Where to, <br />
            <span className="text-primary  text-blue-500">Explorer?</span>
          </h2>
          <p className="text-slate-600 text-lg">
            Choose your service and get moving instantly.
          </p>

          <div className="mt-6 flex items-center bg-slate-100 dark:bg-slate-800 rounded-full px-6 py-4 shadow-inner focus-within:ring-2 focus-within:ring-blue-500/20 transition">
            <span className="material-symbols-outlined text-blue-500 mr-3">search</span>
            <input
              className="bg-transparent border-none focus:ring-0 w-full text-slate-900 dark:text-white placeholder:text-slate-400"
              placeholder="Enter destination..."
              type="text"
            />
          </div>

          <div className="mt-5 flex gap-3 overflow-x-auto pb-1">
            <button className="min-w-[120px] px-4 py-2 rounded-full bg-white dark:bg-slate-800 shadow text-sm">
              🏠 Home
            </button>

            <button className="min-w-[120px] px-4 py-2 rounded-full bg-white dark:bg-slate-800 shadow text-sm">
              💼 Work
            </button>

            <button className="min-w-[150px] px-4 py-2 rounded-full bg-blue-500 text-white shadow text-sm">
              ➕ Set Location
            </button>
          </div>
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-slate-500 mb-3">
            Choose a vehicle
          </h3>

          <div className="flex gap-6 overflow-x-auto pb-3">

            <div className="min-w-[220px] shrink-0 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm hover:shadow-xl transition">
              <div className="flex items-center justify-center h-40">
                <div>
                  <div className="text-3xl">🚗</div>
                  <p className="text-xl font-bold mt-3">Standard</p>
                  <p className="text-sm text-slate-500 mt-1">Everyday rides</p>
                </div>
              </div>
            </div>

            <div className="min-w-[220px] shrink-0 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm hover:shadow-xl transition">
              <div className="flex items-center justify-center h-40">
                <div>
                  <div className="text-3xl">🚙</div>
                  <p className="text-xl font-bold mt-3">SUV</p>
                  <p className="text-sm text-slate-500 mt-1">More space</p>
                </div>
              </div>
            </div>

            <div className="min-w-[220px] shrink-0 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm hover:shadow-xl transition">
              <div className="flex items-center justify-center h-40">
                <div>
                  <div className="text-3xl">⚡</div>
                  <p className="text-xl font-bold mt-3">Premium</p>
                  <p className="text-sm text-slate-500 mt-1">Luxury rides</p>
                </div>
              </div>
            </div>

        <div className="min-w-[220px] shrink-0 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm hover:shadow-xl transition">
              <div className="flex items-center justify-center h-40">
                <div>
                  <div className="text-3xl">🚚</div>
                  <p className="text-xl font-bold mt-3">Trucks</p>
                  <p className="text-sm text-slate-500 mt-1">Small - Large Trucks</p>
                </div>
              </div>
            </div>

          </div>
        </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <button
            onClick={() => navigate('/user/new-feature')}
            className="relative overflow-hidden group indigo-blue-gradient text-white rounded-3xl p-8 text-left transition-all duration-300 hover:shadow-xl active:scale-[0.98] md:col-span-2"
          >
            {/* "New" Badge in Top Right */}
            <div className="absolute top-6 right-6">
              <span className="bg-white/20 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full animate-pulse">
                New
              </span>
            </div>

            <div className="flex justify-between items-start">
              <div className="max-w-[70%]">
                <span className="text-xs font-bold tracking-widest text-blue-100 uppercase">
                  Personal Help
                </span>
                <h3 className="text-3xl font-bold mt-2">Londo Assist</h3>
                <p className="text-blue-100 mt-2">
                  Your personal runner for groceries, pharmacy pickups, and essential errands.
                </p>
              </div>
              <div className="bg-white/10 p-5 rounded-2xl group-hover:scale-110 transition border border-white/10">
                <span className="material-symbols-outlined text-white text-5xl">
                  shopping_basket
                </span>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate('/user/ride-booking')}
            className="relative overflow-hidden group bg-white dark:bg-slate-800 rounded-3xl p-8 text-left transition-all duration-300 hover:shadow-xl active:scale-[0.98]"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold tracking-widest text-blue-500 uppercase">
                  Instant Booking
                </span>
                <h3 className="text-3xl font-bold mt-2">Book a Ride</h3>
                <p className="text-slate-600 mt-2">
                  Book a private ride anywhere in seconds.
                </p>
              </div>
              <div className="bg-blue-100 p-4 rounded-2xl group-hover:scale-110 transition">
                <span className="material-symbols-outlined text-blue-600 text-4xl">
                  local_taxi
                </span>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate('/user/mobility')}
            className="relative overflow-hidden group bg-white dark:bg-slate-800 rounded-3xl p-8 text-left transition-all duration-300 hover:shadow-xl active:scale-[0.98]"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold tracking-widest text-green-500 uppercase">
                  Reliable Accessibility
                </span>
                <h3 className="text-3xl font-bold mt-2">Mobility Ride</h3>
                <p className="text-slate-600 mt-2">
                  Wheelchair-accessible transportation 
                </p>
              </div>
              <div className="bg-green-100 p-4 rounded-2xl group-hover:scale-110 transition">
                <span className="material-symbols-outlined text-green-600 text-4xl">
                  accessible
                </span>
              </div>
            </div>
          </button>

          {/* RIDESHARE CARD - Updated to Cyan */}
          <button
            onClick={() => navigate('/user/ride-sharing')}
            className="relative overflow-hidden group bg-white dark:bg-slate-800 rounded-3xl p-8 text-left transition-all duration-300 hover:shadow-xl active:scale-[0.98]"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold tracking-widest text-cyan-500 uppercase">
                  Save More
                </span>
                <h3 className="text-3xl font-bold mt-2">Rideshare</h3>
                <p className="text-slate-600 mt-2">
                  Share rides and reduce your costs.
                </p>
              </div>
              <div className="bg-cyan-100 p-4 rounded-2xl group-hover:scale-110 transition">
                <span className="material-symbols-outlined text-cyan-600 text-4xl">
                  groups
                </span>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate('/user/delivery')}
            className="relative overflow-hidden group bg-white dark:bg-slate-800 rounded-3xl p-8 text-left transition-all duration-300 hover:shadow-xl active:scale-[0.98]"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold tracking-widest text-orange-500 uppercase">
                  Fast & Secure
                </span>
                <h3 className="text-3xl font-bold mt-2">Delivery</h3>
                <p className="text-slate-600 mt-2">
                  Send and receive packages quickly.
                </p>
              </div>
              <div className="bg-orange-100 p-4 rounded-2xl group-hover:scale-110 transition">
                <span className="material-symbols-outlined text-orange-600 text-4xl">
                  package_2
                </span>
              </div>
            </div>
          </button>

        </section>

       <section className="pb-10">
  <div className="flex items-center justify-between mb-6 px-2">
    <h3 className="text-sm font-black uppercase tracking-[0.15em] text-slate-400">Recent Activity</h3>
    <button className="text-xs bg-transparent border-none font-black text-slate-400 hover:underline cursor-pointer">View All History</button>
  </div>

  <div className="space-y-4">
    {recentRides.map((ride) => (
      <div key={ride.id} className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-200/60 dark:border-slate-700/50 p-5 flex items-center gap-4 group hover:border-blue-400 transition-all shadow-sm">
        
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-slate-100 dark:bg-slate-900 overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700">
          <img 
            src={ride.img} 
            className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" 
            alt={ride.destination}
            onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=300" }} 
          />
        </div>

        <div className="flex-1 flex justify-between items-center min-w-0">
          
          <div className="flex flex-col text-left min-w-0">
            <span className="w-fit px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 text-[9px] font-black text-green-500 uppercase tracking-tighter mb-1">
              {ride.status}
            </span>
            <h4 className="text-sm sm:text-md font-black text-slate-900 dark:text-white truncate pr-2">
              {ride.destination}
            </h4>
            <p className="text-[10px] font-bold text-slate-500 truncate">
              {ride.vehicle} • <span className="text-red-600">{ride.price}</span>
            </p>
          </div>

          <div className="flex items-center gap-3 sm:gap-6 shrink-0">
            <div className="text-right">
              <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 whitespace-pre-wrap leading-tight">
                {ride.date.replace(", ", "\n")}
              </p>
            </div>
            
            <button className="px-4 sm:px-6 py-2 sm:py-2.5 bg-transparent border-2 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all active:scale-95">
              Rebook
            </button>
          </div>

        </div>
      </div>
    ))}
  </div>
</section>

      </main>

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
    </div>
  )
}

export default UserHomeScreen