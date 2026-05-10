// src/components/ResultDisplay.jsx
import React from 'react';
import { Zap, Activity, Waves } from 'lucide-react';

export default function ResultDisplay({ dayaWatt, kategori }) {
  const dayaKW = (dayaWatt / 1000).toFixed(2);
  const formattedWatt = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(dayaWatt);

  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl shadow-lg text-white relative overflow-hidden">
      <Waves className="absolute -bottom-4 -right-4 w-32 h-32 text-blue-400 opacity-20" />
      
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10">
        <Zap className="text-yellow-300 w-6 h-6 fill-current" />
        Estimasi Output Daya
      </h2>

      <div className="space-y-4 relative z-10">
        <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
          <p className="text-blue-100 text-sm font-medium mb-1">Daya Listrik (Kilowatt)</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight">{dayaKW}</span>
            <span className="text-lg font-medium text-blue-200">kW</span>
          </div>
          <p className="text-sm text-blue-200 mt-1">≈ {formattedWatt} Watt</p>
        </div>

        <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20 flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm font-medium mb-1">Kategori Skala</p>
            <p className="text-lg font-bold">{kategori}</p>
          </div>
          <div className="bg-indigo-800/50 p-2 rounded-lg">
            <Activity className="w-6 h-6 text-blue-300" />
          </div>
        </div>
      </div>
    </div>
  );
}