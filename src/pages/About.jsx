import React from "react";

export default function About() {
  return (
    <div className="pt-32 px-10 min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center text-center">
      <h1 className="text-7xl font-black uppercase tracking-tighter mb-6">About <span className="text-red-600">HemoSync.</span></h1>
      <p className="max-w-2xl text-slate-400 text-lg font-medium leading-relaxed">
        We are building the world's first autonomous biological supply chain. By merging drone logistics with real-time hospital intelligence, we ensure that no life is lost due to blood shortages.
      </p>
      <div className="mt-12 p-8 border border-white/10 rounded-3xl bg-white/5">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 mb-2">Technical Support</p>
        <p className="text-xl font-bold">ops@hemosync.io</p>
      </div>
    </div>
  );
}