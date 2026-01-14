import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Users, Droplets, Activity, Save, Edit2 } from "lucide-react";

export default function Admin() {
  const [isEditing, setIsEditing] = useState(false);
  const [stats, setStats] = useState([
    { id: 1, label: "Total Nodes", value: "08", icon: <Activity size={20}/> },
    { id: 2, label: "Active Drones", value: "24", icon: <ShieldAlert size={20}/> },
    { id: 3, label: "Registered Donors", value: "1,240", icon: <Users size={20}/> },
    { id: 4, label: "Inventory Level", value: "88%", icon: <Droplets size={20}/> },
  ]);

  const handleUpdate = (id, newValue) => {
    setStats(stats.map(s => s.id === id ? { ...s, value: newValue } : s));
  };

  const saveChanges = () => {
    setIsEditing(false);
    // Here you would normally perform an API call to your backend
    alert("System Parameters Synchronized Successfully");
  };

  return (
    <div className="pt-40 px-10 min-h-screen bg-[#050505] text-white pb-20">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-7xl font-black uppercase tracking-tighter mb-4">
              Admin <span className="text-red-600">Command.</span>
            </h1>
            <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px]">
              System Oversight Level 4 Authorization
            </p>
          </div>
          
          <button 
            onClick={() => isEditing ? saveChanges() : setIsEditing(true)}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all ${
              isEditing ? "bg-green-600 text-white shadow-[0_0_30px_rgba(22,163,74,0.4)]" : "bg-white text-black"
            }`}
          >
            {isEditing ? <><Save size={16}/> Save Changes</> : <><Edit2 size={16}/> Edit Parameters</>}
          </button>
        </div>

        {/* Editable Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {stats.map((s) => (
            <div key={s.id} className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] transition-all hover:bg-white/[0.08]">
              <div className="text-red-600 mb-4">{s.icon}</div>
              <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2">{s.label}</p>
              
              {isEditing ? (
                <input 
                  type="text" 
                  value={s.value}
                  onChange={(e) => handleUpdate(s.id, e.target.value)}
                  className="w-full bg-white/10 border border-red-600/50 rounded-lg px-2 py-1 text-2xl font-bold outline-none text-white animate-pulse"
                />
              ) : (
                <p className="text-4xl font-bold">{s.value}</p>
              )}
            </div>
          ))}
        </div>

        {/* Management Table */}
        <div className="bg-white/[0.02] border border-white/10 rounded-[3rem] p-10">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold uppercase tracking-tight">Node Access Management</h3>
            <span className="bg-red-600/10 text-red-600 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
              Live Logs
            </span>
          </div>
          
          <div className="space-y-4">
            {["City General Hospital", "St. Jude Medical Center", "Metro Health Institute"].map((hospital, i) => (
              <div key={i} className="flex justify-between items-center py-6 border-b border-white/5 group">
                <div>
                  <span className="font-bold text-lg group-hover:text-red-500 transition-colors">{hospital}</span>
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">Status: Active</p>
                </div>
                <div className="flex gap-4">
                  <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition">Logs</button>
                  <button className="text-[10px] font-black uppercase tracking-widest text-red-500 hover:underline">Revoke Access</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}