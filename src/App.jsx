// src/App.jsx
import React, { useState } from 'react';
import { Droplets } from 'lucide-react';
import { useHydropower } from './hooks/useHydropower';
import CalculatorForm from './components/CalculatorForm';
import ResultDisplay from './components/ResultDisplay';
import HydroVisualizer from './components/HydroVisualizer';

export default function App() {
  const [debit, setDebit] = useState(0.5); 
  const [head, setHead] = useState(20); 
  const [efisiensi, setEfisiensi] = useState(80); 

  const { dayaWatt, kategori } = useHydropower(debit, head, efisiensi);

  return (
    <div className="min-h-screen bg-slate-100 font-sans p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header UI */}
        <header className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 flex items-center gap-3">
              <Droplets className="text-blue-600 w-8 h-8" />
              HydroPower Estimator
            </h1>
            <p className="text-slate-500 mt-1 font-medium">Kalkulator Estimasi Daya Turbin Air Real-time</p>
          </div>
        </header>

        {/* Layout Utama (Grid System) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-5 space-y-6">
            <CalculatorForm 
              debit={debit} setDebit={setDebit}
              head={head} setHead={setHead}
              efisiensi={efisiensi} setEfisiensi={setEfisiensi}
            />
            <ResultDisplay dayaWatt={dayaWatt} kategori={kategori} />
          </div>

          <div className="lg:col-span-7">
            <HydroVisualizer debit={debit} head={head} dayaWatt={dayaWatt} />
          </div>
          
        </div>

      </div>
      <div className="text-center text-sm text-slate-500 mt-8 pb-4">
          <p>Rumus: P = ρ × g × Q × H × η | ρ (Massa jenis air) = 1000 kg/m³ | g (Gravitasi) = 9.81 m/s²</p>
        </div>
    </div>
    
  );
}