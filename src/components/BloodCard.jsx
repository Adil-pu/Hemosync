import { motion } from "framer-motion";
import { Droplet, MapPin, Phone } from "lucide-react";

export default function BloodCard({ group, donor, location, phone, urgent }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`relative bg-white p-6 rounded-[2rem] shadow-sm border ${urgent ? 'border-red-500 bg-red-50/30' : 'border-slate-100'}`}
    >
      {urgent && (
        <span className="absolute -top-3 right-6 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full animate-pulse">
          URGENT
        </span>
      )}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white font-black text-xl">
          {group}
        </div>
        <div>
          <h4 className="font-extrabold text-slate-800">{donor}</h4>
          <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
            <MapPin size={12} /> {location}
          </p>
        </div>
      </div>
      <a 
        href={`tel:${phone}`}
        className="w-full mt-2 flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-600 transition-colors"
      >
        <Phone size={14} /> Contact Donor
      </a>
    </motion.div>
  );
}