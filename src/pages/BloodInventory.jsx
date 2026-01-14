import React from "react";
import { motion } from "framer-motion";
import { Droplet } from "lucide-react";

export default function BloodInventory() {
  // Full blood group dataset
  const inventory = [
    { type: "O-", name: "O- Negative", units: 12, status: "Critical Reserve" },
    { type: "O+", name: "O+ Positive", units: 145, name_short: "O+", status: "Stable" },
    { type: "A-", name: "A- Negative", units: 28, status: "Warning" },
    { type: "A+", name: "A+ Positive", units: 48, status: "Critical Reserve" },
    { type: "B-", name: "B- Negative", units: 15, status: "Critical Reserve" },
    { type: "B+", name: "B+ Positive", units: 92, status: "Stable" },
    { type: "AB-", name: "AB- Negative", units: 8, status: "Critical Reserve" },
    { type: "AB+", name: "AB+ Positive", units: 64, status: "Stable" },
  ];

  return (
    <div className="pt-40 px-10 min-h-screen bg-[#050505] text-white pb-20">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-16"
      >
        <h1 className="text-7xl font-black uppercase tracking-tighter leading-none mb-4">
          Global <span className="text-red-600">Inventory.</span>
        </h1>
        <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px]">
          Real-time Biological Asset Tracking Active
        </p>
      </motion.div>

      {/* Responsive Grid for all 8 Groups */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {inventory.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-8 rounded-[3rem] bg-white/[0.02] border border-white/10 hover:border-red-600/30 hover:bg-white/[0.04] transition-all group"
          >
            <div className="flex justify-between items-start mb-8">
              <div className="w-12 h-12 bg-red-600/10 rounded-2xl flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                <Droplet size={24} fill="currentColor" />
              </div>
              <div className="text-right">
                <p className="text-[9px] font-black uppercase tracking-widest text-slate-500 mb-1">Status</p>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${
                  item.status === 'Critical Reserve' ? 'text-red-600 animate-pulse' : 
                  item.status === 'Warning' ? 'text-amber-500' : 'text-green-500'
                }`}>
                  {item.status}
                </p>
              </div>
            </div>

            <h3 className="text-4xl font-black mb-2 group-hover:text-red-600 transition-colors">
              {item.name}
            </h3>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-light tracking-tighter">{item.units}</span>
              <span className="text-slate-500 font-black text-xs uppercase tracking-widest">Units</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}