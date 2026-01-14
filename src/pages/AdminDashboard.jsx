import React from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Users, Settings } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="pt-32 px-10 min-h-screen bg-[#050505] text-white">
      <h1 className="text-5xl font-black uppercase tracking-tighter mb-8">Admin <span className="text-red-600">Terminal</span></h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10">
          <Users className="mb-4 text-red-600" />
          <h3 className="text-2xl font-bold mb-4">User Management</h3>
          <button className="bg-white text-black px-6 py-2 rounded-xl font-bold text-xs uppercase">Review Access</button>
        </div>
        <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10">
          <Settings className="mb-4 text-red-600" />
          <h3 className="text-2xl font-bold mb-4">System Protocols</h3>
          <button className="bg-white text-black px-6 py-2 rounded-xl font-bold text-xs uppercase">Edit Config</button>
        </div>
      </div>
    </div>
  );
}