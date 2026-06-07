// src/components/CalculatorForm.jsx
import React from 'react';
import { Droplets, Settings, Activity, Info, ArrowRight } from 'lucide-react';

export default function CalculatorForm({ debit, setDebit, head, setHead, efisiensi, setEfisiensi }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Settings className="text-blue-500 w-6 h-6" />
        Parameter Input
      </h2>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-1 flex justify-between">
            <span>Debit Air (Q)</span>
            <span className="text-slate-400 font-normal">m³/detik</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Droplets className="h-5 w-5 text-blue-400" />
            </div>
            <input
              type="number" min="0" step="0.1"
              value={debit} onChange={(e) => setDebit(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-1 flex justify-between">
            <span>Net Head (H)</span>
            <span className="text-slate-400 font-normal">meter</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <ArrowRight className="h-5 w-5 text-emerald-500 transform rotate-90" />
            </div>
            <input
              type="number" min="0" step="1"
              value={head} onChange={(e) => setHead(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-1 flex justify-between">
            <span>Efisiensi Sistem (η)</span>
            <span className="text-slate-400 font-normal">%</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Activity className="h-5 w-5 text-amber-500" />
            </div>
            <input
              type="number" min="0" max="100" step="1"
              value={efisiensi} onChange={(e) => setEfisiensi(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
            />
          </div>
          <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
            <Info className="w-3 h-3" /> Biasanya berkisar antara 60% - 90%
          </p>
          
        </div>
      </div>
      
    </div>
            
  );
}
