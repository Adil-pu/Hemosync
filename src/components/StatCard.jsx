import { motion } from "framer-motion";

export default function StatCard({ label, value, icon: Icon, trend }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="glass glow-card p-6 rounded-[2.5rem] relative overflow-hidden group"
    >
      {/* Background Glow */}
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-600/10 blur-3xl group-hover:bg-red-600/20 transition-all" />
      
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-red-600/20 rounded-2xl text-red-500">
          <Icon size={24} />
        </div>
        <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">{label}</span>
      </div>
      
      <div className="flex items-end justify-between">
        <h2 className="text-4xl font-black tracking-tight">{value}</h2>
        <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-lg">
          {trend}
        </span>
      </div>
    </motion.div>
  );
}