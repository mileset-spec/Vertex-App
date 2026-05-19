import { useState, useEffect } from 'react';
import { auth, db } from '../lib/firebase';
import { collection, query, getDocs } from 'firebase/firestore';
import { Zap, Battery, Fuel, ArrowUpRight, Lightbulb } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';

const mockChartData = [
  { day: 'Mon', kwh: 12 },
  { day: 'Tue', kwh: 19 },
  { day: 'Wed', kwh: 15 },
  { day: 'Thu', kwh: 22 },
  { day: 'Fri', kwh: 28 },
  { day: 'Sat', kwh: 35 },
  { day: 'Sun', kwh: 24 },
];

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser;

  useEffect(() => {
    // We would fetch real summary data here
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  return (
    <div className="space-y-6 md:space-y-8 pb-20 md:pb-0">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            Hello, {user?.displayName?.split(' ')[0] || 'User'}
          </h1>
          <p className="text-sm text-gray-400 mt-1">Here's your energy overview today.</p>
        </div>
      </div>

      {/* Projection Top Card */}
      <div className="relative p-8 rounded-3xl bg-gradient-to-br from-[#1a1e26] to-[#0d1117] border border-white/10 shadow-2xl overflow-hidden mb-6">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#00f2ff]/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#00ff88]/10 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between md:items-end gap-6">
          <div>
            <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-[#00f2ff] uppercase tracking-widest border border-[#00f2ff]/30">Monthly Projection</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-4 tracking-tighter italic flex items-baseline">₦ 84,200.<span className="text-2xl md:text-3xl opacity-50">00</span></h2>
            <p className="text-gray-400 mt-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00ff88]"></span> 
              12% lower than last month
            </p>
          </div>
          <div className="flex gap-2">
            <div className="w-8 md:w-10 h-16 md:h-24 bg-white/5 rounded-full flex flex-col justify-end p-1">
              <div className="w-full h-[40%] bg-[#00f2ff] rounded-full"></div>
            </div>
            <div className="w-8 md:w-10 h-16 md:h-24 bg-white/5 rounded-full flex flex-col justify-end p-1">
              <div className="w-full h-[65%] bg-[#00f2ff] rounded-full"></div>
            </div>
            <div className="w-8 md:w-10 h-16 md:h-24 bg-white/5 rounded-full flex flex-col justify-end p-1">
              <div className="w-full h-[85%] bg-[#00ff88] rounded-full shadow-[0_0_15px_#00ff8888]"></div>
            </div>
            <div className="w-8 md:w-10 h-16 md:h-24 bg-white/5 rounded-full flex flex-col justify-end p-1">
              <div className="w-full h-[55%] bg-[#00f2ff] rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="p-6 rounded-3xl bg-white/5 border border-white/5 flex flex-col justify-between hover:bg-white/10 transition-colors">
          <div className="w-12 h-12 bg-[#00f2ff]/10 rounded-xl flex items-center justify-center border border-[#00f2ff]/20 mb-4">
            <Zap className="w-6 h-6 text-[#00f2ff]" />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Main Grid</p>
            <p className="text-2xl md:text-3xl tracking-tighter italic font-bold">14.2 <span className="text-lg opacity-70">kWh</span></p>
            <p className="text-[10px] text-[#00f2ff] tracking-widest uppercase mt-2">Steady • 235V</p>
          </div>
        </div>
        
        <div className="p-6 rounded-3xl bg-white/5 border border-white/5 flex flex-col justify-between relative overflow-hidden hover:bg-white/10 transition-colors">
          <div className="absolute top-0 right-0 p-4">
            <div className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded uppercase tracking-widest font-bold animate-pulse">Running</div>
          </div>
          <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center border border-amber-500/20 mb-4">
             <Fuel className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Gen Fuel</p>
            <p className="text-2xl md:text-3xl tracking-tighter italic font-bold">4.5 <span className="text-lg opacity-70">L/hr</span></p>
            <p className="text-[10px] text-amber-400 tracking-widest uppercase mt-2">₦ 6,800 Spent Today</p>
          </div>
        </div>
        
        <div className="p-6 rounded-3xl bg-white/5 border border-white/5 flex flex-col justify-between hover:bg-white/10 transition-colors">
          <div className="w-12 h-12 bg-[#00ff88]/10 rounded-xl flex items-center justify-center border border-[#00ff88]/20 mb-4">
             <Battery className="w-6 h-6 text-[#00ff88]" />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Inverter</p>
            <p className="text-2xl md:text-3xl tracking-tighter italic font-bold">82% <span className="text-lg opacity-70">Charge</span></p>
            <p className="text-[10px] text-[#00ff88] tracking-widest uppercase mt-2 italic">~6h 45m remaining</p>
          </div>
        </div>
      </div>

      {/* Charts & Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-[#1a1e26] to-[#0d1117] shadow-xl border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Power Consumption (kWh)</h2>
            <select className="bg-white/5 border border-white/10 text-sm text-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#00ff88]/50">
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorKwh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00ff88" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00ff88" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e2540" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0c1024', borderColor: '#1e2540', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#00ff88' }}
                />
                <Area type="monotone" dataKey="kwh" stroke="#00ff88" strokeWidth={3} fillOpacity={1} fill="url(#colorKwh)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Insights */}
        <div className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] shadow-xl border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Smart Insights</h2>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#00f2ff]/10 border border-[#00f2ff]/20">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-[#00f2ff] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-[#00f2ff]">Peak Hour Usage</h4>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    You consume 40% of grid power between 6 PM and 10 PM. Consider shifting heavy laundry.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <div className="flex items-start gap-3">
                <Fuel className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-amber-300">Generator Optimization</h4>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    Running your gen at 80% capacity is most fuel-efficient. Try turning off the 2nd AC.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
