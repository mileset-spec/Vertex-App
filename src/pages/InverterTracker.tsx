import { useState } from 'react';
import { Battery, Activity, Zap, Timer } from 'lucide-react';
import { motion } from 'motion/react';

export default function InverterTracker() {
  const [capacityKVA, setCapacityKVA] = useState(3.5);
  const [batteryVoltage, setBatteryVoltage] = useState(24);
  const [batteryAH, setBatteryAH] = useState(220);
  const [loadWattage, setLoadWattage] = useState(800); 

  // Basic calculation:
  // Wh = Voltage * AH (total battery capacity)
  // Usable Wh = Wh * 0.5 (assuming 50% depth of discharge for health)
  // runtime = Usable Wh / Load
  const totalWh = batteryVoltage * batteryAH;
  const usableWh = totalWh * 0.5;
  const runtimeHours = loadWattage > 0 ? usableWh / loadWattage : 0;

  return (
    <div className="space-y-6 md:space-y-8 pb-20 md:pb-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Inverter Tracker</h1>
          <p className="text-sm text-gray-400 mt-1">Estimate backup duration & battery health</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] shadow-xl border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Setup Parameters</h2>
            
            <div className="space-y-5 flex flex-col">
              <div>
                <label className="text-sm font-medium text-gray-400 mb-1.5 block">Inverter Capacity (kVA)</label>
                <input 
                  type="number"
                  value={capacityKVA}
                  onChange={(e) => setCapacityKVA(Number(e.target.value))}
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00f2ff]/50 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-400 mb-1.5 block">Sys. Voltage</label>
                  <select 
                    value={batteryVoltage}
                    onChange={(e) => setBatteryVoltage(Number(e.target.value))}
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00f2ff]/50 transition-colors"
                  >
                    <option value={12}>12V</option>
                    <option value={24}>24V</option>
                    <option value={48}>48V</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-400 mb-1.5 block">Batt. AH</label>
                  <input 
                    type="number" 
                    value={batteryAH}
                    onChange={(e) => setBatteryAH(Number(e.target.value))}
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00f2ff]/50 transition-colors"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <label className="text-sm font-medium text-gray-400 mb-1.5 block">Current Load (Watts)</label>
                <input 
                  type="range"
                  min="50"
                  max={capacityKVA * 1000}
                  step="50"
                  value={loadWattage}
                  onChange={(e) => setLoadWattage(Number(e.target.value))}
                  className="w-full h-2 bg-[#2a3456] rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
                <div className="text-right text-[#00f2ff] font-medium text-sm mt-2">{loadWattage}W</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] border border-white/10 rounded-2xl p-6 relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-20 h-20 bg-[#00f2ff]/20 rounded-full blur-2xl" />
              <div className="flex items-center gap-3 mb-2">
                <Timer className="w-5 h-5 text-[#00f2ff]" />
                <span className="text-gray-400 font-medium">Est. Backup Time</span>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                {Math.floor(runtimeHours)}h {Math.round((runtimeHours % 1) * 60)}m
              </div>
              <div className="text-sm text-gray-500 mt-2">At 50% Depth of Discharge</div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] border border-white/10 rounded-2xl p-6 relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-20 h-20 bg-[#00f2ff]/20 rounded-full blur-2xl" />
              <div className="flex items-center gap-3 mb-2">
                <Activity className="w-5 h-5 text-[#00f2ff]" />
                <span className="text-gray-400 font-medium">Load Capacity</span>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                {Math.round((loadWattage / (capacityKVA * 1000)) * 100)}%
              </div>
              <div className="text-sm text-gray-500 mt-2">
                Warning threshold: 80%
              </div>
            </motion.div>
          </div>

          <div className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] shadow-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Discharge Curve Monitor</h3>
            <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden mt-8 mb-4 border border-white/10">
              <div className="h-full bg-gradient-to-r from-green-500 via-amber-500 to-red-500 w-full relative">
                <motion.div 
                  initial={{ left: '100%' }}
                  animate={{ left: `${Math.max(0, 100 - (loadWattage / (capacityKVA * 1000) * 100))}%` }}
                  className="absolute top-0 bottom-0 w-2 bg-white/40 backdrop-blur-sm border-x border-white/50 -translate-x-1"
                />
              </div>
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>0% Load</span>
              <span>100% Load</span>
            </div>
            
            <div className="mt-6 p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 flex gap-3 text-sm">
              <Zap className="w-5 h-5 text-orange-400 shrink-0" />
              <p className="text-gray-300">
                Depending heavily on appliances with motors (fridges, pumps) will cause surge wattage, reducing the calculated runtime slightly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
