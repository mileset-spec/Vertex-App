import { useState } from 'react';
import { motion } from 'motion/react';
import { Settings as SettingsIcon, Save } from 'lucide-react';

export default function Settings() {
  const [provider, setProvider] = useState('EKEDC');
  const [band, setBand] = useState('Band A');

  const providers = [
    'IBEDC', 'EKEDC', 'IKEDC', 'AEDC', 'PHCN', 'ABAEDC', 
    'YEDC', 'JED Plc', 'EEDC', 'PHEDC', 'KEDCO', 'KAEDCO', 'BEDC'
  ];

  return (
    <div className="space-y-6 md:space-y-8 pb-20 md:pb-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-sm text-gray-400 mt-1">Configure your utility provider</p>
        </div>
      </div>

      <div className="max-w-2xl bg-gradient-to-br from-[#1a1e26] to-[#0d1117] shadow-xl border border-white/10 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
          <SettingsIcon className="w-5 h-5 text-[#00ff88]" />
          <h2 className="text-lg font-semibold text-white">Grid Provider Settings</h2>
        </div>

        <div className="space-y-5">
          <div>
            <label className="text-sm font-medium text-gray-400 mb-1.5 block">Electricity Provider (Disco)</label>
            <select 
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors"
            >
              {providers.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-400 mb-1.5 block">Tariff Band</label>
            <select 
              value={band}
              onChange={(e) => setBand(e.target.value)}
              className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#00ff88]/50 transition-colors"
            >
              <option value="Band A">Band A (20+ Hours) - ~₦225/kWh</option>
              <option value="Band B">Band B (16+ Hours) - ~₦100/kWh</option>
              <option value="Band C">Band C (12+ Hours) - ~₦90/kWh</option>
              <option value="Band D">Band D (8+ Hours) - ~₦75/kWh</option>
              <option value="Band E">Band E (4+ Hours) - ~₦65/kWh</option>
            </select>
          </div>

          <div className="pt-6">
            <button className="flex items-center justify-center gap-2 w-full bg-[#00ff88] hover:bg-[#00ff88] text-white py-3 rounded-xl font-medium transition-all">
              <Save className="w-5 h-5" />
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
