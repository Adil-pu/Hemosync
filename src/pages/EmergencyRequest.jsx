import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, MapPin, Wind } from "lucide-react";

export default function EmergencyRequest() {
  const [status, setStatus] = useState("idle");
  
  // Updated list with your specific Indian hospitals
  const hospitals = [
    "Medanta – The Medicity",
    "Apollo Hospitals",
    "Fortis Memorial (FMRI)",
    "Christian Medical College (CMC)",
    "Kokilaben Dhirubhai Ambani",
    "Max Super Speciality",
    "Aster Medcity"
  ];

  const bloodGroups = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];

  const handleDispatch = () => {
    setStatus("loading");
    setTimeout(() => setStatus("success"), 2500);
    setTimeout(() => setStatus("idle"), 6000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] pt-20 px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full bg-white/[0.02] border border-white/10 p-12 rounded-[4rem] relative overflow-hidden shadow-2xl backdrop-blur-3xl"
      >
        {/* SUCCESS OVERLAY */}
        <AnimatePresence>
          {status === "success" && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-red-600 flex flex-col items-center justify-center z-50 text-white text-center p-8"
            >
              <motion.div initial={{ y: 20 }} animate={{ y: 0 }}>
                <Wind size={80} className="mb-4 animate-bounce" />
              </motion.div>
              <h2 className="text-3xl font-black uppercase tracking-tighter">Drone Airborne</h2>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] mt-4 opacity-80">
                Uplink Established // Med-Evac Active
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <header className="text-center mb-10">
          <div className="inline-block bg-red-600/10 text-red-600 px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase mb-4 border border-red-600/20">
            Emergency Protocol 7a
          </div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter leading-none">
            Dispatch <br/> <span className="text-red-600">Request</span>
          </h2>
        </header>
        
        <div className="space-y-8">
          {/* Destination Node - Now with your specific hospitals */}
          <div className="relative">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 block flex items-center gap-2">
              <MapPin size={12} className="text-red-600" /> Destination Node
            </label>
            <select className="w-full bg-white/5 border border-white/10 h-18 rounded-2xl px-6 text-white outline-none focus:border-red-600 transition appearance-none cursor-pointer font-bold py-4">
              <option value="" disabled selected>Select Hospital Node</option>
              {hospitals.map(h => (
                <option key={h} value={h} className="bg-[#0c0c0c] text-white">
                  {h}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 block">Biological Type</label>
              <select className="w-full bg-white/5 border border-white/10 h-16 rounded-2xl px-6 text-red-500 font-black outline-none focus:border-red-600 appearance-none">
                {bloodGroups.map(bg => <option key={bg} value={bg} className="bg-[#0c0c0c] text-white">{bg}</option>)}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 block">Volume (Units)</label>
              <input 
                type="number" 
                placeholder="00" 
                className="w-full bg-white/5 border border-white/10 h-16 rounded-2xl px-6 text-white outline-none focus:border-red-600 font-bold" 
              />
            </div>
          </div>

          <button 
            disabled={status === "loading"}
            onClick={handleDispatch} 
            className="w-full bg-red-600 h-20 rounded-[2.5rem] font-black text-white uppercase tracking-[0.2em] text-xs shadow-[0_20px_50px_rgba(220,38,38,0.3)] hover:bg-red-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 mt-4"
          >
            {status === "loading" ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              "Initialize Drone Delivery"
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}