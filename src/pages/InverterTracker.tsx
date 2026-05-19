import { useState } from 'react';
import { Battery, Activity, Zap, Timer, X, Wifi, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function InverterTracker() {
  const [capacityKVA, setCapacityKVA] = useState(3.5);
  const [batteryVoltage, setBatteryVoltage] = useState(24);
  const [batteryAH, setBatteryAH] = useState(220);
  const [loadWattage, setLoadWattage] = useState(800); 
  const [showIntegrationModal, setShowIntegrationModal] = useState(false);
  const [integrationProvider, setIntegrationProvider] = useState('solarman');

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
            
            <div className="mb-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-400" />
                  <span className="text-sm font-semibold text-blue-100">Smart Inverter Sync</span>
                </div>
                <span className="text-[10px] uppercase tracking-wider bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full">Pro Feature</span>
              </div>
              <p className="text-xs text-gray-400 mb-3 leading-relaxed">
                Connect your cloud-enabled inverter (Victron, Solarman, Growatt, etc.) or Home Assistant to pull real-time telemetry, battery health, and live loads directly into the tracker.
              </p>
              <button 
                onClick={() => setShowIntegrationModal(true)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Zap className="w-3 h-3" />
                Configure IoT Connection
              </button>
            </div>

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

      {/* Integration Modal */}
      <AnimatePresence>
        {showIntegrationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowIntegrationModal(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#1a1e26] border border-white/10 rounded-2xl w-full max-w-lg relative z-10 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Wifi className="w-5 h-5 text-blue-400" />
                  Hardware Integration
                </h3>
                <button 
                  onClick={() => setShowIntegrationModal(false)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-300 mb-2 block">Select Cloud Provider / Platform</label>
                  <select 
                    value={integrationProvider}
                    onChange={(e) => setIntegrationProvider(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors"
                  >
                    <option value="solarman">Solarman Smart API (Deye, Solis, etc.)</option>
                    <option value="victron">Victron VRM Portal</option>
                    <option value="growatt">Growatt ShinePhone API</option>
                    <option value="homeassistant">Home Assistant (Local REST API)</option>
                    <option value="mqtt">Generic MQTT Broker (Local/Remote)</option>
                  </select>
                </div>

                <div className="space-y-4">
                  {integrationProvider === 'homeassistant' || integrationProvider === 'mqtt' ? (
                    <>
                      <div>
                        <label className="text-sm font-medium text-gray-400 mb-1 block">Local IP / URL</label>
                        <input type="text" placeholder="e.g., http://192.168.1.100:8123" className="w-full bg-black/20 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-400 mb-1 block">Long-Lived Access Token</label>
                        <input type="password" placeholder="ey..." className="w-full bg-black/20 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="text-sm font-medium text-gray-400 mb-1 block">App / API Key</label>
                        <input type="password" placeholder="Enter API Key from vendor portal" className="w-full bg-black/20 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-400 mb-1 block">App Secret (if applicable)</label>
                        <input type="password" placeholder="Enter Secret" className="w-full bg-black/20 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors" />
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-8 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex gap-3">
                  <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" />
                  <p className="text-xs text-blue-200 leading-relaxed">
                    Connecting your physical hardware requires valid API credentials from your manufacturer's cloud portal or your local smart hub. Data is fetched securely and processed locally to update the tracker parameters automatically.
                  </p>
                </div>

                <button className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3.5 px-4 rounded-xl transition-colors">
                  Test Connection & Sync
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
