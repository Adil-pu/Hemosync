import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, User, Lock } from "lucide-react";
import { motion } from "framer-motion";

export default function Login({ setAuth, setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginRole, setLoginRole] = useState("user"); // State for toggle
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (loginRole === "admin") {
      // Admin Logic: Validate specific email
      if (email === "admin@hemosync.io") {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userRole", "admin");
        setAuth(true);
        setRole("admin");
        navigate("/admin");
      } else {
        alert("Access Denied: Invalid Admin Credentials");
      }
    } else {
      // Standard User Logic
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userRole", "user");
      setAuth(true);
      setRole("user");
      navigate("/home");
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white/[0.02] border border-white/10 p-10 rounded-[3.5rem] backdrop-blur-xl"
      >
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black uppercase tracking-tighter text-white italic">Access Node</h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-2">Identify System Role</p>
        </div>

        {/* ROLE TOGGLE */}
        <div className="flex bg-white/5 p-1 rounded-2xl mb-8 border border-white/5">
          <button 
            onClick={() => setLoginRole("user")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${loginRole === "user" ? "bg-white text-black" : "text-slate-400"}`}
          >
            <User size={14} /> User
          </button>
          <button 
            onClick={() => setLoginRole("admin")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${loginRole === "admin" ? "bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.3)]" : "text-slate-400"}`}
          >
            <Shield size={14} /> Admin
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <input 
              required
              type="email" 
              placeholder="System ID / Email"
              className="w-full bg-white/5 border border-white/10 h-16 rounded-2xl px-6 text-white outline-none focus:border-red-600 transition"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="relative">
            <input 
              required
              type="password" 
              placeholder="Access Key"
              className="w-full bg-white/5 border border-white/10 h-16 rounded-2xl px-6 text-white outline-none focus:border-red-600 transition"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="w-full bg-red-600 h-18 rounded-[2rem] font-black text-white uppercase tracking-[0.2em] text-xs hover:bg-red-700 transition-all mt-6 shadow-2xl">
            Authorize {loginRole} access
          </button>
        </form>
      </motion.div>
    </div>
  );
}