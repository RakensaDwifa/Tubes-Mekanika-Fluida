// src/components/HydroVisualizer.jsx
import React from 'react';
import { Waves } from 'lucide-react';

export default function HydroVisualizer({ debit, head, dayaWatt }) {
  const isRunning = dayaWatt > 0 && debit > 0 && head > 0;
  const dayaKW = dayaWatt / 1000;
  const turbineDuration = isRunning ? Math.max(0.2, 4 - Math.log10(dayaKW + 1)) : 0; 
  const waterVelocity = Math.sqrt(2 * 9.81 * (parseFloat(head) || 0));
  const waterDuration = isRunning ? Math.max(0.3, 10 / (waterVelocity || 1)) : 0;

  return (
    <div className="bg-slate-50 p-6 rounded-2xl shadow-lg border border-slate-200 h-full min-h-[400px] flex flex-col">
      <h2 className="text-xl font-bold text-slate-800 mb-2 flex items-center gap-2">
        <Waves className="text-blue-500 w-6 h-6" />
        Visualisasi Sistem
      </h2>
      <p className="text-sm text-slate-500 mb-6">Mensimulasikan kecepatan air dan putaran turbin.</p>
      
      <div className="flex-1 flex items-center justify-center bg-white rounded-xl border border-slate-100 p-4 overflow-hidden relative">
        <style>
          {`
            @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            @keyframes flow { from { stroke-dashoffset: 40; } to { stroke-dashoffset: 0; } }
          `}
        </style>

        <svg viewBox="0 0 500 400" className="w-full h-full max-w-md drop-shadow-md">
          {/* Environment & Reservoir */}
          <rect x="0" y="250" width="500" height="150" fill="#f1f5f9" />
          <path d="M 0 50 L 150 50 L 150 150 L 0 150 Z" fill="#3b82f6" opacity="0.8" />
          <rect x="150" y="50" width="20" height="200" fill="#64748b" rx="4" />
          
          {/* Penstock Line */}
          <path d="M 170 130 L 350 330" stroke="#cbd5e1" strokeWidth="24" strokeLinecap="round" fill="none" />
          
          {/* Animated Water Flow */}
          <path 
            d="M 170 130 L 350 330" stroke="#60a5fa" strokeWidth="16" strokeLinecap="round" fill="none" strokeDasharray="20 20"
            style={{ animation: isRunning ? `flow ${waterDuration}s linear infinite` : 'none', opacity: isRunning ? 1 : 0.3 }}
          />

          {/* Turbine House & Water Out */}
          <rect x="330" y="310" width="100" height="80" fill="#334155" rx="8" />
          <path d="M 430 350 L 500 350 L 500 400 L 380 400 Z" fill="#3b82f6" opacity="0.6" />
          <path 
            d="M 430 370 L 500 370 M 400 385 L 500 385" stroke="#93c5fd" strokeWidth="4" strokeDasharray="10 10"
            style={{ animation: isRunning ? `flow ${waterDuration}s linear infinite` : 'none', opacity: isRunning ? 1 : 0 }}
          />

          {/* Rotating Turbine Wheel */}
          <g style={{ transformOrigin: '380px 350px', animation: isRunning ? `spin ${turbineDuration}s linear infinite` : 'none' }}>
            <circle cx="380" cy="350" r="35" fill="#1e293b" />
            <circle cx="380" cy="350" r="10" fill="#94a3b8" />
            <path d="M 380 315 L 380 340 M 380 385 L 380 360 M 345 350 L 370 350 M 415 350 L 390 350" stroke="#f8fafc" strokeWidth="6" strokeLinecap="round"/>
            <path d="M 355 325 L 372 342 M 405 375 L 388 358 M 355 375 L 372 358 M 405 325 L 388 342" stroke="#f8fafc" strokeWidth="6" strokeLinecap="round"/>
          </g>

          {/* Generator */}
          <rect x="360" y="270" width="40" height="40" fill="#eab308" rx="4" />
          <path d="M 380 310 L 380 350" stroke="#475569" strokeWidth="8" />
        </svg>
      </div>
    </div>
  );
}