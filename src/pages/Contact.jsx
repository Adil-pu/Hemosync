import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Shield, Zap, MapPin, Search, Globe } from "lucide-react";

export default function Contact() {
  const hospitalNodes = [
    { name: "Medanta – The Medicity", location: "Gurugram, NCR", phone: "+91 124 4141 414", mail: "info@medanta.org", type: "Tier 1 Node" },
    { name: "Apollo Hospitals", location: "Chennai, Greams Rd", phone: "+91 44 2829 0203", mail: "emergency@apollohospitals.com", type: "Tier 1 Node" },
    { name: "Fortis Memorial (FMRI)", location: "Gurugram", phone: "+91 124 4921 021", mail: "contact@fortishealthcare.com", type: "Tier 1 Node" },
    { name: "CMC Vellore", location: "Vellore, Tamil Nadu", phone: "+91 416 2281 000", mail: "pro@cmcvellore.ac.in", type: "Research Hub" },
    { name: "Kokilaben Dhirubhai Ambani", location: "Mumbai", phone: "+91 22 3099 9999", mail: "enquiry@kokilabenhospitals.com", type: "Tier 1 Node" },
    { name: "Max Super Speciality", location: "Saket, New Delhi", phone: "+91 11 2651 5050", mail: "info@maxhealthcare.com", type: "Tier 1 Node" },
    { name: "Aster Medcity", location: "Kochi, Kerala", phone: "+91 484 6699 999", mail: "info@astermedcity.com", type: "Tier 2 Node" }
  ];

  return (
    <div className="pt-40 px-10 min-h-screen bg-[#050505] text-white pb-20">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-16"
        >
          <h1 className="text-7xl font-black uppercase tracking-tighter leading-none mb-4">
            Network <span className="text-red-600">Directory.</span>
          </h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px]">National Strategic Medical Nodes // India</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Hospital List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
              <Shield size={14} className="text-red-600" /> Authorized Network Partners
            </h2>
            
            {hospitalNodes.map((hospital, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-[2rem] bg-white/[0.02] border border-white/10 hover:border-red-600/30 hover:bg-white/[0.04] transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-red-600 font-black text-[8px] uppercase tracking-widest">{hospital.type}</span>
                    <span className="text-slate-600 text-[8px] font-black uppercase">|</span>
                    <span className="text-slate-500 font-black text-[8px] uppercase tracking-widest">{hospital.location}</span>
                  </div>
                  <h3 className="text-xl font-bold group-hover:text-red-500 transition-colors">{hospital.name}</h3>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <a href={`tel:${hospital.phone}`} className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl hover:bg-white/10 transition">
                    <Phone size={14} className="text-red-600" />
                    <span className="text-[10px] font-bold">Call</span>
                  </a>
                  <a href={`mailto:${hospital.mail}`} className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl hover:bg-white/10 transition">
                    <Mail size={14} className="text-red-600" />
                    <span className="text-[10px] font-bold">Email</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <div className="p-8 rounded-[3rem] bg-red-600 text-white relative overflow-hidden group shadow-[0_20px_50px_rgba(220,38,38,0.2)]">
              <Zap className="absolute -right-4 -bottom-4 w-32 h-32 opacity-20" />
              <h3 className="text-xl font-black uppercase tracking-tighter mb-2">Emergency Hub</h3>
              <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest mb-6 text-balance">Direct uplink to all Tier 1 Trauma Centers across India.</p>
              <button className="w-full bg-white text-black h-12 rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-[1.02] transition-transform">
                Global SOS
              </button>
            </div>

            <div className="p-8 rounded-[3rem] bg-white/5 border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                 <Globe size={20} className="text-red-600" />
                 <h3 className="text-lg font-bold">Regional HQ</h3>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed mb-4 font-medium">
                DLF Cyber City, Tower B,<br />
                Sector 24, Gurugram,<br />
                Haryana 122002, India
              </p>
              <div className="h-px w-full bg-white/10 mb-4" />
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 italic">24/7 Network Integrity Guaranteed</p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}