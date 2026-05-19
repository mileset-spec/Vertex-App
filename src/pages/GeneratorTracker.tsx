import { useState } from 'react';
import { Fuel, Droplet, Clock, Calculator } from 'lucide-react';
import { motion } from 'motion/react';

export default function GeneratorTracker() {
  const [fuelPrice, setFuelPrice] = useState(1200);
  const [usageHours, setUsageHours] = useState(5);
  const [litersPerHour, setLitersPerHour] = useState(1.5); // estimated based on load
  
  const dailyFuelConfig = litersPerHour * usageHours;
  const dailyCost = dailyFuelConfig * fuelPrice;
  const monthlyCost = dailyCost * 30;

  return (
    <div className="space-y-6 md:space-y-8 pb-20 md:pb-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Generator Tracker</h1>
          <p className="text-sm text-gray-400 mt-1">Calculate and optimize fuel consumption</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] shadow-xl border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Configuration</h2>
            
            <div className="space-y-5 flex flex-col">
              <div>
                <label className="text-sm font-medium text-gray-400 mb-1.5 block">Gen Type / Output</label>
                <select className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors">
                  <option>3.5 kVA (Sumec Firman)</option>
                  <option>5.0 kVA Tiger</option>
                  <option>20-30 kVA Mikano</option>
                </select>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-400 mb-1.5 block">Avg. Liters / Hour</label>
                <input 
                  type="number"
                  value={litersPerHour}
                  onChange={(e) => setLitersPerHour(Number(e.target.value))}
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-400 mb-1.5 block">Fuel Price (₦/L)</label>
                <input 
                  type="number" 
                  value={fuelPrice}
                  onChange={(e) => setFuelPrice(Number(e.target.value))}
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-400 mb-1.5 block">Daily Usage (Hours)</label>
                <input 
                  type="range"
                  min="0"
                  max="24"
                  step="0.5"
                  value={usageHours}
                  onChange={(e) => setUsageHours(Number(e.target.value))}
                  className="w-full h-2 bg-[#2a3456] rounded-lg appearance-none cursor-pointer accent-[#00ff88]"
                />
                <div className="text-right text-[#00ff88] font-medium text-sm mt-2">{usageHours} hours</div>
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
              <div className="absolute -right-4 -top-4 w-20 h-20 bg-[#00ff88]/20 rounded-full blur-2xl" />
              <div className="flex items-center gap-3 mb-2">
                <Calculator className="w-5 h-5 text-[#00ff88]" />
                <span className="text-gray-400 font-medium">Daily Cost</span>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                ₦{dailyCost.toLocaleString()}
              </div>
              <div className="text-sm text-gray-500 mt-2">Based on {dailyFuelConfig.toFixed(1)}L total</div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] border border-white/10 rounded-2xl p-6 relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-20 h-20 bg-amber-500/20 rounded-full blur-2xl" />
              <div className="flex items-center gap-3 mb-2">
                <Fuel className="w-5 h-5 text-amber-400" />
                <span className="text-gray-400 font-medium">Monthly Est.</span>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                ₦{monthlyCost.toLocaleString()}
              </div>
              <div className="text-sm text-gray-500 mt-2">If used {usageHours}h every day</div>
            </motion.div>
          </div>

          <div className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] shadow-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Cost Efficiency Analysis</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-red-400/5 border border-red-500/10 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="bg-red-500/20 p-2 rounded-lg">
                    <Zap className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">Generator Power Rate</div>
                    <div className="text-gray-400 text-xs mt-1">Cost per kWh derived from fuel</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-red-400">₦285.50</div>
                  <div className="text-gray-500 text-xs">/ kWh</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#00ff88]/5 border border-[#00ff88]/10 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="bg-[#00ff88]/20 p-2 rounded-lg">
                    <Zap className="w-5 h-5 text-[#00ff88]" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">Grid Power Rate (Band A)</div>
                    <div className="text-gray-400 text-xs mt-1">National grid tariff</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-[#00ff88]">₦225.00</div>
                  <div className="text-gray-500 text-xs">/ kWh</div>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4 italic">
              * Using the grid is currently ~21% cheaper than running your generator under the current fuel price setup.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
