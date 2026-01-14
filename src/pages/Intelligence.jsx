import React from "react";
import { motion } from "framer-motion";

export default function Intelligence() {
  // Synchronized list of premier Indian hospital nodes
  const hospitals = [
    { name: "Medanta – The Medicity", status: "Optimal", load: "24%", zone: "Gurugram / NCR" },
    { name: "Apollo Hospitals", status: "Critical", load: "98%", zone: "Chennai Sector" },
    { name: "Fortis Memorial (FMRI)", status: "Stable", load: "56%", zone: "Gurugram Sector" },
    { name: "CMC Vellore", status: "Warning", load: "88%", zone: "South Sector" },
    { name: "Kokilaben Dhirubhai Ambani", status: "Optimal", load: "12%", zone: "Mumbai Sector" },
    { name: "Max Super Speciality", status: "Warning", load: "74%", zone: "Delhi / Saket" },
    { name: "Aster Medcity", status: "Stable", load: "42%", zone: "Kochi Sector" }
  ];

  return (
    <div className="pt-40 px-10 bg-[#050505] min-h-screen text-white pb-20">
      <motion.div 
        initial={{ opacity: 0, x: -20 }} 
        animate={{ opacity: 1, x: 0 }}
        className="mb-12"
      >
        <h1 className="text-7xl font-black uppercase tracking-tighter leading-none">
          Network <span className="text-red-600">Intel</span>
        </h1>
        <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px] mt-4">
          Real-time Bio-Data Synchronization Active // India Region
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {hospitals.map((h, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-10 rounded-[3rem] bg-white/[0.02] border border-white/10 flex justify-between items-center group hover:border-red-600/40 hover:bg-white/[0.04] transition-all cursor-crosshair"
          >
            <div>
              <h3 className="text-3xl font-bold group-hover:text-red-500 transition-colors tracking-tight">
                {h.name}
              </h3>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mt-2">
                {h.zone}
              </p>
            </div>
            <div className="text-right">
              <p className={`font-black uppercase text-[10px] tracking-widest mb-1 ${
                h.status === 'Critical' ? 'text-red-600 animate-pulse' : 
                h.status === 'Warning' ? 'text-amber-500' : 
                h.status === 'Stable' ? 'text-blue-500' : 'text-slate-500'
              }`}>
                {h.status}
              </p>
              <p className="text-5xl font-light tracking-tighter">{h.load}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}