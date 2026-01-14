import React from "react";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Activity } from "lucide-react";

export default function Analytics() {
  return (
    <div className="pt-32 px-10 min-h-screen bg-[#050505] text-white">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-5xl font-black uppercase tracking-tighter mb-8">System <span className="text-red-600">Analytics</span></h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[ {l: "Supply Level", v: "88%"}, {l: "Daily Requests", v: "142"}, {l: "Drone Uptime", v: "99.9%"} ].map((s, i) => (
            <div key={i} className="bg-white/5 p-8 rounded-[2rem] border border-white/10">
              <p className="text-slate-500 font-black text-[10px] uppercase tracking-widest mb-2">{s.l}</p>
              <p className="text-4xl font-bold">{s.v}</p>
            </div>
          ))}
        </div>
        <div className="p-20 border-2 border-dashed border-white/10 rounded-[3rem] text-center">
          <Activity className="mx-auto text-red-600 mb-4" size={48} />
          <p className="text-slate-500 font-bold uppercase tracking-widest">Real-time Data Stream Active</p>
        </div>
      </motion.div>
    </div>
  );
}