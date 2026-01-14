import React from "react";
import { motion } from "framer-motion";
import { Award, Calendar, Droplets } from "lucide-react";

export default function DonorDashboard() {
  return (
    <div className="pt-40 px-10 min-h-screen bg-[#050505] text-white">
      <h1 className="text-6xl font-black uppercase tracking-tighter mb-12">Donor <span className="text-red-600">Portal.</span></h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-10 bg-white/5 border border-white/10 rounded-[3rem] text-center">
          <Award className="mx-auto text-red-600 mb-4" size={40} />
          <p className="text-slate-500 font-black uppercase text-[10px] tracking-widest mb-2">Donor Rank</p>
          <p className="text-3xl font-bold italic">Elite Guardian</p>
        </div>
        <div className="p-10 bg-white/5 border border-white/10 rounded-[3rem] text-center col-span-2">
          <p className="text-slate-500 font-black uppercase text-[10px] tracking-widest mb-4">Next Eligibility</p>
          <p className="text-5xl font-black text-green-500">AVAILABLE NOW</p>
        </div>
      </div>
    </div>
  );
}