import { Lightbulb, Zap, TrendingDown, ThermometerSnowflake, BatteryCharging } from 'lucide-react';
import { motion } from 'motion/react';

export default function SmartTips() {
  const tips = [
    {
      title: 'AC Inverter Technology',
      description: 'Switching your regular 1.5HP AC to a dual-inverter AC can save up to 40% in compressor power draw, directly saving you ₦15,000 monthly.',
      icon: ThermometerSnowflake,
      color: 'text-[#00f2ff]',
      bg: 'bg-[#00f2ff]/10'
    },
    {
      title: 'Generator Optimization',
      description: 'Never run your generator below 30% load. It causes wet stacking and wastes fuel. Group your heavy appliance usage to peak generator times.',
      icon: TrendingDown,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10'
    },
    {
      title: 'Phantom Load',
      description: 'Devices left plugged in on standby consume about 5-10% of your total energy. Unplug electronics TVs and decoders at night.',
      icon: Zap,
      color: 'text-[#00ff88]',
      bg: 'bg-[#00ff88]/10'
    },
    {
      title: 'Inverter Battery Health',
      description: 'Discharging your inverter tubular batteries below 50% often will halve their lifespan. Set an alarm or auto-cutoff at 50% state-of-charge.',
      icon: BatteryCharging,
      color: 'text-[#00f2ff]',
      bg: 'bg-[#00f2ff]/10'
    }
  ];

  return (
    <div className="space-y-6 md:space-y-8 pb-20 md:pb-0">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Smart Saving Insights</h1>
        <p className="text-sm text-gray-400">AI-driven recommendations to reduce your energy bill.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        {tips.map((tip, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-gradient-to-br from-[#1a1e26] to-[#0d1117] shadow-xl border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row gap-5 hover:bg-white/10 transition-colors"
          >
            <div className={`w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center ${tip.bg}`}>
              <tip.icon className={`w-6 h-6 ${tip.color}`} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">{tip.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{tip.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
