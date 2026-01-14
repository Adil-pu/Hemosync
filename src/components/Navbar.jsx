import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { LogOut, Activity } from "lucide-react";

export default function Navbar({ isAuth, setIsAuth }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    // Clear session and lock the app
    localStorage.removeItem("isLoggedIn");
    setIsAuth(false);
    navigate("/");
  };

  // Helper to highlight active page
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 px-6 md:px-10 py-8 flex justify-center">
      <div className="max-w-7xl w-full bg-black/40 backdrop-blur-2xl border border-white/10 rounded-full px-8 py-4 flex items-center justify-between shadow-2xl">
        
        {/* LOGO */}
        <Link to={isAuth ? "/home" : "/"} className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.5)] group-hover:scale-110 transition-transform">
            <Activity size={20} className="text-white" />
          </div>
          <span className="text-white font-black tracking-tighter text-xl uppercase italic">
            HemoSync
          </span>
        </Link>

        {/* MIDDLE NAVIGATION (Only visible if logged in) */}
        {isAuth && (
          <div className="hidden md:flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
            <Link 
              to="/inventory" 
              className={`${isActive('/inventory') ? 'text-white' : 'hover:text-white'} transition-colors`}
            >
              Inventory
            </Link>
            <Link 
              to="/intelligence" 
              className={`${isActive('/intelligence') ? 'text-white' : 'hover:text-white'} transition-colors`}
            >
              Intelligence
            </Link>
            <Link 
              to="/emergency" 
              className={`${isActive('/emergency') ? 'text-red-500' : 'hover:text-red-500'} transition-colors underline-offset-8`}
            >
              Emergency
            </Link>
            <Link 
              to="/contact" 
              className={`${isActive('/contact') ? 'text-white' : 'hover:text-white'} transition-colors`}
            >
              Contact
            </Link>
          </div>
        )}

        {/* RIGHT SIDE ACTIONS */}
        <div className="flex gap-6 items-center">
          {!isAuth ? (
            <>
              <Link 
                to="/" 
                className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition"
              >
                Login
              </Link>
              <Link 
                to="/join" 
                className="bg-white text-black px-8 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300"
              >
                Join
              </Link>
            </>
          ) : (
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 border border-white/10 text-white px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:border-red-600 transition-all duration-300 group"
            >
              <LogOut size={14} className="group-hover:-translate-x-1 transition-transform" />
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}