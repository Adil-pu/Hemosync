import React from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";

export default function DonationCamps() {
  const camps = [
    { name: "Central Plaza Drive", date: "Jan 20", status: "Active" },
    { name: "Tech Park Node", date: "Jan 22", status: "Scheduled" }
  ];

  return (
    <div className="pt-32 px-10 min-h-screen bg-[#050505] text-white">
      <h1 className="text-5xl font-black uppercase tracking-tighter mb-8">Donation <span className="text-red-600">Camps</span></h1>
      <div className="space-y-4">
        {camps.map((c, i) => (
          <div key={i} className="flex justify-between items-center p-8 bg-white/5 rounded-[2rem] border border-white/10">
            <div>
              <h3 className="text-xl font-bold">{c.name}</h3>
              <p className="text-slate-500 text-xs font-bold uppercase mt-1 flex items-center gap-2"><Calendar size={12}/> {c.date}</p>
            </div>
            <span className="text-red-600 font-black uppercase text-[10px] tracking-widest">{c.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}