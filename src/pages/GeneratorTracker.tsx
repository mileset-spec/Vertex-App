import { useState, useEffect } from 'react';
import { Fuel, Droplet, Clock, Calculator, Zap, MapPin, Building, Power, Activity, Wifi, X, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Band = 'A' | 'B' | 'C' | 'D' | 'E';

const DISCOS = {
  Generic: { name: 'National Average', bands: { A: 206.80, B: 63.00, C: 50.00, D: 43.00, E: 33.00 } },
  IKEDC: { name: 'Ikeja Electric', bands: { A: 206.80, B: 63.00, C: 50.00, D: 43.00, E: 33.00 } },
  EKEDC: { name: 'Eko Electricity', bands: { A: 206.80, B: 67.25, C: 51.00, D: 44.00, E: 38.00 } },
  AEDC: { name: 'Abuja Electricity', bands: { A: 206.80, B: 63.24, C: 50.15, D: 43.10, E: 35.00 } },
  IBEDC: { name: 'Ibadan Electricity', bands: { A: 206.80, B: 65.00, C: 52.00, D: 44.00, E: 34.00 } },
  KEDCO: { name: 'Kano Electricity', bands: { A: 206.80, B: 64.00, C: 49.00, D: 42.00, E: 32.00 } },
};

const BAND_SCHEDULES: Record<Band, { hours: number, minHours: number }> = {
  A: { hours: 20, minHours: 20 },
  B: { hours: 15, minHours: 15 },
  C: { hours: 10, minHours: 10 },
  D: { hours: 6, minHours: 6 },
  E: { hours: 0, minHours: 0 }
};

const NIGERIA_FUEL_PRICES = {
  'Average (Default)': 1100,
  'Lagos': 1050,
  'Abuja': 1060,
  'Kano': 1200,
  'Rivers': 1050,
  'Enugu': 1150,
  'Kaduna': 1120,
};

export default function GeneratorTracker() {
  const [selectedLocation, setSelectedLocation] = useState<keyof typeof NIGERIA_FUEL_PRICES>('Average (Default)');
  const [fuelPrice, setFuelPrice] = useState(NIGERIA_FUEL_PRICES['Average (Default)']);
  const [selectedDisco, setSelectedDisco] = useState<keyof typeof DISCOS>('Generic');
  const [gridBand, setGridBand] = useState<Band>('A');
  const [genCapacityKw, setGenCapacityKw] = useState(3.5);
  const [litersPerHour, setLitersPerHour] = useState(1.5); // estimated based on load
  const [usageHours, setUsageHours] = useState(24 - BAND_SCHEDULES['A'].hours);
  const [showIntegrationModal, setShowIntegrationModal] = useState(false);
  const [integrationProvider, setIntegrationProvider] = useState('shelly');
  
  // Auto-update fuel price when location changes
  useEffect(() => {
    setFuelPrice(NIGERIA_FUEL_PRICES[selectedLocation]);
  }, [selectedLocation]);

  // Suggest usage hours based on expected grid outage when band changes
  useEffect(() => {
    const expectedOutage = Math.max(0, 24 - BAND_SCHEDULES[gridBand].hours);
    setUsageHours(expectedOutage);
  }, [gridBand]);

  const dailyFuelConfig = litersPerHour * usageHours;
  const dailyCost = dailyFuelConfig * fuelPrice;
  const monthlyCost = dailyCost * 30;

  const currentGridRate = DISCOS[selectedDisco].bands[gridBand] || 0;
  const generatorPowerRate = (litersPerHour * fuelPrice) / genCapacityKw;

  const savingsPercentage = currentGridRate < generatorPowerRate 
    ? ((generatorPowerRate - currentGridRate) / generatorPowerRate) * 100 
    : ((currentGridRate - generatorPowerRate) / currentGridRate) * 100;
  
  const isGridCheaper = currentGridRate < generatorPowerRate;

  return (
    <div className="space-y-6 md:space-y-8 pb-20 md:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Generator Tracker</h1>
          <p className="text-sm text-gray-400 mt-1">Nigerian context analytics & cost optimizer</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] shadow-xl border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Building className="w-5 h-5 text-[#00ff88]" />
              Setup & Grid Settings
            </h2>
            
            <div className="mb-6 p-4 rounded-xl bg-[#00ff88]/10 border border-[#00ff88]/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#00ff88]" />
                  <span className="text-sm font-semibold text-[#00ff88]">Smart Grid & Meter Sync</span>
                </div>
                <span className="text-[10px] uppercase tracking-wider bg-[#00ff88]/20 text-[#00ff88] px-2 py-0.5 rounded-full">Pro</span>
              </div>
              <p className="text-xs text-gray-400 mb-3 leading-relaxed">
                Connect your Prepaid Meter API (e.g. BuyPower) or Smart Energy Monitor (Tuya, Shelly EM) to track precise daily grid consumption & voltage.
              </p>
              <button 
                onClick={() => setShowIntegrationModal(true)}
                className="w-full bg-[#00ff88] hover:bg-[#00e67a] text-gray-900 text-xs font-semibold py-2 px-3 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Wifi className="w-3 h-3" />
                Configure Smart Meter
              </button>
            </div>
            
            <div className="space-y-5 flex flex-col">
              <div>
                <label className="text-sm font-medium text-gray-400 mb-1.5 block">Distribution Company (DisCo)</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors"
                  value={selectedDisco}
                  onChange={(e) => setSelectedDisco(e.target.value as keyof typeof DISCOS)}
                >
                  {Object.entries(DISCOS).map(([key, info]) => (
                    <option key={key} value={key}>{info.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-400 mb-1.5 flex justify-between">
                  <span>Grid Tariff Band</span>
                  <span className="text-[#00ff88] text-xs">Min {BAND_SCHEDULES[gridBand].hours}hrs supply</span>
                </label>
                <select 
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors"
                  value={gridBand}
                  onChange={(e) => setGridBand(e.target.value as Band)}
                >
                  <option value="A">Band A ({BAND_SCHEDULES['A'].hours}hrs+) - ₦{DISCOS[selectedDisco].bands['A'].toFixed(2)}/kWh</option>
                  <option value="B">Band B ({BAND_SCHEDULES['B'].hours}hrs+) - ₦{DISCOS[selectedDisco].bands['B'].toFixed(2)}/kWh</option>
                  <option value="C">Band C ({BAND_SCHEDULES['C'].hours}hrs+) - ₦{DISCOS[selectedDisco].bands['C'].toFixed(2)}/kWh</option>
                  <option value="D">Band D ({BAND_SCHEDULES['D'].hours}hrs+) - ₦{DISCOS[selectedDisco].bands['D'].toFixed(2)}/kWh</option>
                  <option value="E">Band E ({BAND_SCHEDULES['E'].hours}hrs+) - ₦{DISCOS[selectedDisco].bands['E'].toFixed(2)}/kWh</option>
                </select>
              </div>

              <div className="pt-4 border-t border-white/10">
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <Power className="w-4 h-4 text-amber-500" />
                  Generator Profile
                </h3>

                <label className="text-sm font-medium text-gray-400 mb-1.5 block">Location (Fuel Price)</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors mb-5"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value as keyof typeof NIGERIA_FUEL_PRICES)}
                >
                  {Object.entries(NIGERIA_FUEL_PRICES).map(([loc, price]) => (
                    <option key={loc} value={loc}>{loc} (~₦{price})</option>
                  ))}
                </select>

                <div className="flex items-center gap-4 mb-5">
                  <div className="flex-1">
                    <label className="text-sm font-medium text-gray-400 mb-1.5 block">Price (₦/L)</label>
                    <input 
                      type="number" 
                      value={fuelPrice}
                      onChange={(e) => setFuelPrice(Number(e.target.value))}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-sm font-medium text-gray-400 mb-1.5 block">Avg. Liters/Hr</label>
                    <input 
                      type="number"
                      value={litersPerHour}
                      onChange={(e) => setLitersPerHour(Number(e.target.value))}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors"
                      step="0.1"
                    />
                  </div>
                </div>

                <div className="mb-5">
                  <label className="text-sm font-medium text-gray-400 mb-1.5 block">Gen Capacity (Output)</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors"
                    value={genCapacityKw}
                    onChange={(e) => setGenCapacityKw(Number(e.target.value))}
                  >
                    <option value={3.5}>3.5 kVA (~2.8 kW Firman/Elepaq)</option>
                    <option value={5.0}>5.0 kVA (~4.0 kW Tiger/Lutian)</option>
                    <option value={10.0}>10.0 kVA (~8.0 kW Diesel)</option>
                    <option value={20.0}>20-30 kVA (Mikano/Denyo)</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-400 mb-1.5 flex justify-between">
                    <span>Daily Gen Usage</span>
                    <span className="text-[#00ff88]">{usageHours} hours</span>
                  </label>
                  <input 
                    type="range"
                    min="0"
                    max="24"
                    step="0.5"
                    value={usageHours}
                    onChange={(e) => setUsageHours(Number(e.target.value))}
                    className="w-full h-2 bg-[#2a3456] rounded-lg appearance-none cursor-pointer accent-[#00ff88]"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    * Suggested based on Band {gridBand} expected outage ({24 - BAND_SCHEDULES[gridBand].hours}hrs)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="xl:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] border border-white/10 rounded-2xl p-6 relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-32 h-32 bg-[#00ff88]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-[#00ff88]/20 p-2.5 rounded-xl">
                  <Calculator className="w-5 h-5 text-[#00ff88]" />
                </div>
                <span className="text-gray-300 font-medium">Daily Outage Cost</span>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                <span className="text-2xl text-gray-400 font-normal mr-1">₦</span>
                {dailyCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="flex items-center gap-2 mt-4 text-sm text-gray-500 bg-white/5 p-3 rounded-xl border border-white/5">
                <Fuel className="w-4 h-4" />
                Consumes {dailyFuelConfig.toFixed(1)}L per day
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] border border-white/10 rounded-2xl p-6 relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center gap-3 mb-4">
                 <div className="bg-amber-500/20 p-2.5 rounded-xl">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <span className="text-gray-300 font-medium">Monthly Estimate</span>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                <span className="text-2xl text-gray-400 font-normal mr-1">₦</span>
                {monthlyCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="flex items-center gap-2 mt-4 text-sm text-gray-500 bg-white/5 p-3 rounded-xl border border-white/5">
                <Clock className="w-4 h-4" />
                If outage is {usageHours}h every day
              </div>
            </motion.div>
          </div>

          <div className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] shadow-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Cost Efficiency Analysis</h3>
            <div className="space-y-4">
              <div className={`flex items-center justify-between p-5 ${!isGridCheaper ? 'bg-[#00ff88]/5 border-[#00ff88]/20' : 'bg-red-400/5 border-red-500/10'} border rounded-xl transition-colors`}>
                <div className="flex items-center gap-4">
                  <div className={`${!isGridCheaper ? 'bg-[#00ff88]/20' : 'bg-red-500/20'} p-3 rounded-xl`}>
                    <Zap className={`w-6 h-6 ${!isGridCheaper ? 'text-[#00ff88]' : 'text-red-400'}`} />
                  </div>
                  <div>
                    <div className="text-base font-semibold text-white">Generator Power Rate</div>
                    <div className="text-gray-400 text-sm mt-0.5">Implied cost per kWh derived from fuel</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold tracking-tight ${!isGridCheaper ? 'text-[#00ff88]' : 'text-red-400'}`}>
                    <span className="text-sm font-normal text-gray-500 mr-1">₦</span>
                    {generatorPowerRate.toFixed(2)}
                  </div>
                  <div className="text-gray-500 text-xs mt-1 uppercase tracking-wider font-medium">per kWh</div>
                </div>
              </div>

              <div className={`flex items-center justify-between p-5 ${isGridCheaper ? 'bg-[#00ff88]/5 border-[#00ff88]/20' : 'bg-red-400/5 border-red-500/10'} border rounded-xl transition-colors`}>
                <div className="flex items-center gap-4">
                  <div className={`${isGridCheaper ? 'bg-[#00ff88]/20' : 'bg-red-500/20'} p-3 rounded-xl`}>
                    <Zap className={`w-6 h-6 ${isGridCheaper ? 'text-[#00ff88]' : 'text-red-400'}`} />
                  </div>
                  <div>
                    <div className="text-base font-semibold text-white">National Grid (Band {gridBand})</div>
                    <div className="text-gray-400 text-sm mt-0.5">{DISCOS[selectedDisco].name} specific tariff</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold tracking-tight ${isGridCheaper ? 'text-[#00ff88]' : 'text-red-400'}`}>
                    <span className="text-sm font-normal text-gray-500 mr-1">₦</span>
                    {currentGridRate.toFixed(2)}
                  </div>
                  <div className="text-gray-500 text-xs mt-1 uppercase tracking-wider font-medium">per kWh</div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/10 bg-white/5 rounded-xl p-5">
              <p className="text-sm text-gray-300 leading-relaxed font-medium">
                {isGridCheaper 
                    ? `💡 Verdict: Using the grid (₦${currentGridRate.toFixed(2)}) is ~${savingsPercentage.toFixed(0)}% cheaper than running your generator (₦${generatorPowerRate.toFixed(2)}). Try to shift high-load appliances to run during your ${BAND_SCHEDULES[gridBand].hours}-hour grid schedule.`
                    : `💡 Verdict: Interestingly, running your generator is ~${savingsPercentage.toFixed(0)}% cheaper than using the grid on Band ${gridBand}. This is highly rare and implies you have an extremely efficient diesel system or mismatched parameter capacity.`
                  }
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
                  <Wifi className="w-5 h-5 text-[#00ff88]" />
                  Smart Meter Integration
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
                  <label className="text-sm font-medium text-gray-300 mb-2 block">Provider / Device Type</label>
                  <select 
                    value={integrationProvider}
                    onChange={(e) => setIntegrationProvider(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors"
                  >
                    <option value="shelly">Shelly 3EM / EM Cloud</option>
                    <option value="tuya">Tuya Smart Life (WiFi Energy Meter)</option>
                    <option value="sonoff">Sonoff POW Ring / eWeLink</option>
                    <option value="buypower">BuyPower NG API (Token Tracking)</option>
                    <option value="ikeja">Ikeja / Eko Electric Portal API</option>
                  </select>
                </div>

                <div className="space-y-4">
                  {integrationProvider === 'buypower' || integrationProvider === 'ikeja' ? (
                    <>
                      <div>
                        <label className="text-sm font-medium text-gray-400 mb-1 block">Account / Meter Number</label>
                        <input type="text" placeholder="e.g., 0101XXXXXXXX" className="w-full bg-black/20 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-400 mb-1 block">Portal Password / API Key</label>
                        <input type="password" placeholder="••••••••" className="w-full bg-black/20 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="text-sm font-medium text-gray-400 mb-1 block">Device ID / API Key</label>
                        <input type="password" placeholder="Enter Device ID or Key" className="w-full bg-black/20 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-400 mb-1 block">Secret (if applicable)</label>
                        <input type="password" placeholder="Enter Secret" className="w-full bg-black/20 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors" />
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-8 bg-[#00ff88]/10 border border-[#00ff88]/20 rounded-xl p-4 flex gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#00ff88] shrink-0" />
                  <p className="text-xs text-[#00ff88] leading-relaxed">
                    By connecting your smart meter or vendor API, Vortix can track your actual power consumption patterns, current voltage, and log exactly how many hours the national grid supplied power today.
                  </p>
                </div>

                <button className="w-full mt-6 bg-[#00ff88] hover:bg-[#00e67a] text-gray-900 font-semibold py-3.5 px-4 rounded-xl transition-colors">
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

