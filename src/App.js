import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// COMPONENTS
import Navbar from "./components/Navbar";

// PAGES
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BloodInventory from "./pages/BloodInventory";
import Intelligence from "./pages/Intelligence";
import EmergencyRequest from "./pages/EmergencyRequest";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin"; // The new admin page

export default function App() {
  // Authentication state
  const [isAuth, setIsAuth] = useState(false);
  // Role state: defaults to 'user' or whatever is saved in the browser
  const [role, setRole] = useState(localStorage.getItem("userRole") || "user");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if a session exists when the browser refreshes
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    const savedRole = localStorage.getItem("userRole");
    
    if (loggedIn) {
      setIsAuth(true);
      setRole(savedRole || "user");
    }
    setLoading(false);
  }, []);

  if (loading) return <div className="bg-[#050505] min-h-screen" />;

  return (
    <BrowserRouter>
      <div className="bg-[#050505] min-h-screen text-white">
        {/* Pass isAuth and role to Navbar to change what the user sees */}
        <Navbar isAuth={isAuth} setIsAuth={setIsAuth} role={role} />
        
        <Routes>
          {/* LOGIN & REGISTER */}
          <Route 
            path="/" 
            element={!isAuth ? <Login setAuth={setIsAuth} setRole={setRole} /> : <Navigate to={role === "admin" ? "/admin" : "/home"} />} 
          />
          <Route path="/join" element={<Register />} />

          {/* PROTECTED USER ROUTES */}
          <Route path="/home" element={isAuth ? <Home /> : <Navigate to="/" />} />
          <Route path="/inventory" element={isAuth ? <BloodInventory /> : <Navigate to="/" />} />
          <Route path="/intelligence" element={isAuth ? <Intelligence /> : <Navigate to="/" />} />
          <Route path="/emergency" element={isAuth ? <EmergencyRequest /> : <Navigate to="/" />} />
          <Route path="/contact" element={isAuth ? <Contact /> : <Navigate to="/" />} />

          {/* PROTECTED ADMIN ROUTE */}
          <Route 
            path="/admin" 
            element={(isAuth && role === "admin") ? <Admin /> : <Navigate to="/home" />} 
          />

          {/* CATCH-ALL */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}