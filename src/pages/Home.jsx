import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // This makes the buttons work

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center pt-20">
      <div className="max-w-7xl w-full px-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Side: Content */}
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-[120px] font-black leading-[0.8] tracking-tighter mb-8">
            SAY HELLO TO <br/> <span className="text-red-600">HEMOSYNC.</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-md mb-12">
            The world's most advanced autonomous blood supply chain. Real-time biological data visualization.
          </p>

          <div className="flex gap-6">
            <Link to="/join">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-red-600 px-10 py-5 rounded-full font-black uppercase text-sm tracking-widest shadow-[0_20px_40px_rgba(220,38,38,0.3)]"
              >
                Initialize System
              </motion.button>
            </Link>

            <Link to="/intelligence">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-white/20 px-10 py-5 rounded-full font-black uppercase text-sm tracking-widest backdrop-blur-md"
              >
                System Overview →
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Right Side: Visual Data (The cards from your screenshot) */}
        <div className="bg-white/[0.02] border border-white/10 p-12 rounded-[4rem] backdrop-blur-3xl">
           <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em] mb-8">Live Telemetry</p>
           <div className="space-y-8">
              <div>
                <div className="flex justify-between text-sm font-bold mb-2"><span>O- Negative</span><span>82%</span></div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden"><motion.div initial={{width: 0}} animate={{width: "82%"}} className="h-full bg-red-600"/></div>
              </div>
              <div>
                <div className="flex justify-between text-sm font-bold mb-2"><span>AB+ Positive</span><span>45%</span></div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden"><motion.div initial={{width: 0}} animate={{width: "45%"}} className="h-full bg-blue-600"/></div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
} // The "export default" is at the top, so this file is now complete.