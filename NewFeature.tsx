import React, { useState, ChangeEvent } from "react";
import { useNavigate } from "react-router-dom"; // Added for navigation
import {
  ShoppingCart,
  Pill,
  Package,
  PlusCircle,
  Camera,
  ChevronLeft,
  CheckCircle,
  MapPin,
  Calendar,
  ChevronRight,
  Info,
  X // Added X icon for cancel
} from "lucide-react";

interface AssistFormData {
  service_type: "grocery" | "pharmacy" | "errand" | "custom" | "";
  shopping_list: string;
  preferred_store: string;
  budget_limit: number;
  pickup_address: string;
  delivery_address: string;
  date_time: string;
  notes: string;
  substitutions_allowed: boolean;
}

const NewFeature: React.FC = () => {
  const navigate = useNavigate(); // Hook to go back to home screen
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<AssistFormData>({
    service_type: "",
    shopping_list: "",
    preferred_store: "",
    budget_limit: 50,
    pickup_address: "",
    delivery_address: "",
    date_time: "",
    notes: "",
    substitutions_allowed: false
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : type === "number" ? Number(value) : value
    }));
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 5));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const services = [
    { id: "grocery", title: "Grocery Shopping", desc: "Fresh produce & essentials", icon: <ShoppingCart size={22} />, accent: "blue" },
    { id: "pharmacy", title: "Pharmacy Pickup", desc: "Prescriptions & health", icon: <Pill size={22} />, accent: "teal" },
    { id: "errand", title: "Store Errands", desc: "Retail & item pickups", icon: <Package size={22} />, accent: "indigo" },
    { id: "custom", title: "Custom Request", desc: "Anything else you need", icon: <PlusCircle size={22} />, accent: "slate" }
  ] as const;

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-4 py-12 font-sans antialiased text-slate-900">
      <div className="max-w-2xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-10">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-4 border border-blue-100">
            New Feature
          </span>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2">Londo Assist</h1>
          <p className="text-slate-500 font-medium">(Some kind of messaging or something-- this is textplaceholder).</p>
        </div>

        {/* PROGRESS BAR */}
        <div className="flex items-center justify-between mb-12 px-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <React.Fragment key={i}>
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-500 font-bold text-xs
                ${step >= i ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-slate-200 text-slate-400"}`}>
                {step > i ? <CheckCircle size={14} /> : i}
              </div>
              {i < 5 && <div className={`flex-1 h-[2px] mx-2 rounded-full ${step > i ? "bg-blue-600" : "bg-slate-200"}`} />}
            </React.Fragment>
          ))}
        </div>

        {/* MAIN CARD */}
        <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-100 overflow-hidden">
          <div className="p-8 md:p-12">

            {/* STEP 1: SERVICE SELECTION */}
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-black mb-6">What can we help with?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => { setFormData((p) => ({ ...p, service_type: s.id })); nextStep(); }}
                      className={`group flex flex-col p-6 rounded-[2rem] border-2 transition-all text-left
                        ${formData.service_type === s.id ? "border-blue-600 bg-blue-50/30" : "border-slate-50 bg-slate-50/50 hover:border-slate-200 hover:bg-white hover:shadow-lg"}`}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110
                        ${formData.service_type === s.id ? "bg-blue-600 text-white" : "bg-white text-slate-600 shadow-sm"}`}>
                        {s.icon}
                      </div>
                      <p className="font-black text-slate-900 leading-tight mb-1">{s.title}</p>
                      <p className="text-xs text-slate-500 font-medium">{s.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: TASK DETAILS */}
            {step === 2 && (
              <div className="animate-in slide-in-from-right-8 duration-300">
                <h2 className="text-2xl font-black mb-6">Task Details</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-2">Shopping List / Item Description</label>
                    <textarea
                      name="shopping_list"
                      autoFocus
                      value={formData.shopping_list}
                      onChange={handleInputChange}
                      placeholder="e.g. 2L Milk, 12pk Eggs, Advil 200mg..."
                      className="w-full p-5 rounded-3xl bg-slate-50 border-none focus:ring-2 ring-blue-500/20 h-32 outline-none transition-all placeholder:text-slate-300 font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-2">Budget Limit ($)</label>
                      <input
                        name="budget_limit"
                        type="number"
                        value={formData.budget_limit}
                        onChange={handleInputChange}
                        className="w-full p-5 rounded-2xl bg-slate-50 border-none outline-none font-bold text-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-2">Store Preference</label>
                      <input
                        name="preferred_store"
                        value={formData.preferred_store}
                        onChange={handleInputChange}
                        placeholder="Optional"
                        className="w-full p-5 rounded-2xl bg-slate-50 border-none outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: LOGISTICS */}
            {step === 3 && (
              <div className="animate-in slide-in-from-right-8 duration-300">
                <h2 className="text-2xl font-black mb-6">Where & When</h2>
                <div className="space-y-4">
                  <div className="relative group">
                    <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={20} />
                    <input
                      name="pickup_address"
                      value={formData.pickup_address}
                      onChange={handleInputChange}
                      placeholder="Pickup from (Store Address)"
                      className="w-full p-5 pl-14 rounded-2xl bg-slate-50 border-none outline-none"
                    />
                  </div>
                  <div className="relative group">
                    <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={20} />
                    <input
                      name="delivery_address"
                      value={formData.delivery_address}
                      onChange={handleInputChange}
                      placeholder="Deliver to (Home/Office Address)"
                      className="w-full p-5 pl-14 rounded-2xl bg-slate-50 border-none outline-none font-bold"
                    />
                  </div>
                  <div className="relative group">
                    <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={20} />
                    <input
                      type="datetime-local"
                      name="date_time"
                      value={formData.date_time}
                      onChange={handleInputChange}
                      className="w-full p-5 pl-14 rounded-2xl bg-slate-50 border-none outline-none text-slate-600 font-medium"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: PREFERENCES */}
            {step === 4 && (
              <div className="animate-in slide-in-from-right-8 duration-300">
                <h2 className="text-2xl font-black mb-6">Preferences</h2>
                <div className="bg-blue-50/50 border border-blue-100 p-6 rounded-[2rem] flex items-center justify-between mb-8 transition-all hover:bg-blue-50">
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                      <PlusCircle size={22} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-left">Allow Substitutions</p>
                      <p className="text-xs text-slate-500 text-left">Pick best available if item is out of stock</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="substitutions_allowed"
                      checked={formData.substitutions_allowed}
                      onChange={handleInputChange}
                      className="w-7 h-7 rounded-lg border-none text-blue-600 focus:ring-transparent bg-white shadow-sm cursor-pointer"
                    />
                  </div>
                </div>
                <div className="p-8 border-2 border-dashed border-slate-100 rounded-[2rem] flex flex-col items-center text-slate-400 hover:border-slate-200 transition-colors cursor-pointer">
                  <Camera size={32} className="mb-2 opacity-20" />
                  <p className="text-sm font-medium">Add photo references (Optional)</p>
                  <p className="text-[10px] uppercase tracking-widest mt-1 opacity-60">Max 3 images</p>
                </div>
              </div>
            )}

            {/* STEP 5: REVIEW */}
            {step === 5 && (
              <div className="animate-in zoom-in-95 duration-500">
                <h2 className="text-2xl font-black mb-6 text-center">Ready to go?</h2>
                <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 space-y-4 shadow-2xl">
                  <div className="flex justify-between items-center pb-4 border-b border-white/10">
                    <span className="text-slate-400 text-xs font-black uppercase tracking-widest">Service</span>
                    <span className="capitalize font-bold">{formData.service_type} Assist</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-slate-400 text-xs font-black uppercase tracking-widest">Items</span>
                    <p className="text-sm font-medium leading-relaxed">{formData.shopping_list || "No items listed"}</p>
                  </div>
                  <div className="pt-4 flex justify-between items-end">
                    <div>
                      <span className="text-slate-400 text-xs font-black uppercase tracking-widest block mb-1">Estimated Fee</span>
                      <p className="text-3xl font-black">$8.00<span className="text-sm text-slate-500 font-bold ml-1">CAD</span></p>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 text-xs font-black uppercase tracking-widest block mb-1">Item Budget</span>
                      <p className="text-xl font-bold">${formData.budget_limit}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                  <Info size={18} className="text-slate-400 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-slate-500 font-medium italic">Fees do not include the cost of items. You will be charged for the items once the receipt is uploaded by your driver.</p>
                </div>
              </div>
            )}

            {/* NAVIGATION BUTTONS SECTION */}
            <div className="mt-10 flex flex-col gap-4">
              
              {/* PRIMARY ACTION BUTTON (Continue / Confirm) */}
              {step < 5 ? (
                <button
                  onClick={nextStep}
                  disabled={step === 1 && !formData.service_type}
                  className={`w-full h-16 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-200
                    ${step === 1 && !formData.service_type ? "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none" : "bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]"}`}
                >
                  Continue
                  <ChevronRight size={18} />
                </button>
              ) : (
                <button
                  onClick={() => alert("Success!")}
                  className="w-full h-16 rounded-2xl bg-teal-500 text-white font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all hover:bg-teal-600 shadow-xl shadow-teal-200 active:scale-[0.98]"
                >
                  Confirm & Request
                  <CheckCircle size={20} />
                </button>
              )}

              {/* SECONDARY OUTLINED BUTTON (Cancel or Go Back) */}
              {step === 1 ? (
                // Cancel Button for the first step
                <button
                  onClick={() => navigate("/user/home")}
                  className="w-full h-14 rounded-2xl border-2 border-red-50 bg-white text-red-500 font-black text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-red-50 hover:border-red-100 transition-all active:scale-[0.98]"
                >
                  <X size={16} />
                  Cancel Request
                </button>
              ) : (
                // Go Back Button for steps 2-5
                <button
                  onClick={prevStep}
                  className="w-full h-14 rounded-2xl border-2 border-slate-200 bg-white text-slate-500 font-black text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-[0.98]"
                >
                  <ChevronLeft size={16} />
                  Go Back
                </button>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default NewFeature;