import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom"; // Added Link import
import { ShieldCheck } from "lucide-react";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    // Saves user to local storage so Login can read it
    localStorage.setItem("userCredentials", JSON.stringify(formData));
    alert("Profile Initialized successfully. Please login.");
    navigate("/"); // Redirects to the login page (root)
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 bg-[#050505] text-white px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl bg-white/[0.01] backdrop-blur-3xl border border-white/10 p-12 md:p-16 rounded-[4rem] grid grid-cols-1 md:grid-cols-2 gap-12"
      >
        {/* Left Side: Branding */}
        <div className="flex flex-col justify-center">
          <h2 className="text-6xl font-black tracking-tighter leading-[0.9] mb-6 uppercase">
            Create <br/> <span className="text-red-600">Profile.</span>
          </h2>
          <div className="flex items-center gap-3 text-xs font-black text-slate-500 tracking-widest uppercase">
            <ShieldCheck size={18} className="text-red-500"/> 
            HIPAA Compliant Node
          </div>
        </div>

        {/* Right Side: Form */}
        <div>
          <form onSubmit={handleRegister} className="space-y-4">
            <input 
              required
              type="text" 
              placeholder="Full Name" 
              className="w-full bg-white/5 border border-white/10 h-16 rounded-2xl px-6 outline-none focus:border-red-600 transition text-white" 
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <input 
              required
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-white/5 border border-white/10 h-16 rounded-2xl px-6 outline-none focus:border-red-600 transition text-white" 
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
            <input 
              required
              type="password" 
              placeholder="Password" 
              className="w-full bg-white/5 border border-white/10 h-16 rounded-2xl px-6 outline-none focus:border-red-600 transition text-white" 
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
            <button type="submit" className="w-full bg-red-600 h-16 rounded-2xl font-black uppercase tracking-widest text-xs text-white shadow-lg shadow-red-600/20 hover:bg-red-700 transition-all">
              Initialize Account
            </button>
          </form>

          {/* Join Link: This is the code you wanted to add */}
          <div className="mt-8 text-center">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">
              Already Registered? 
              <Link to="/" className="text-red-600 ml-2 font-black hover:underline underline-offset-4">
                Back to Login
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}