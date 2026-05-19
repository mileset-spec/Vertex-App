import fs from 'fs';
import path from 'path';

const REPLACEMENTS = [
  { from: /bg-\[\#060814\]/g, to: 'bg-[#0a0c10]' },
  { from: /bg-\[\#0a0d20\]/g, to: 'bg-[#0a0c10]' },
  { from: /bg-\[\#0c1024\]\/80 backdrop-blur-xl/g, to: 'bg-gradient-to-br from-[#1a1e26] to-[#0d1117] shadow-xl' }, 
  { from: /bg-\[\#0c1024\]\/60 backdrop-blur-3xl/g, to: 'bg-gradient-to-br from-[#1a1e26] to-[#0d1117] shadow-2xl' }, 
  { from: /bg-gradient-to-br from-\[\#0c1024\] to-\[\#151a30\]/g, to: 'bg-gradient-to-br from-[#1a1e26] to-[#0d1117]' },
  { from: /bg-\[\#0c1024\]\/90/g, to: 'bg-[#00f2ff]/5' },
  { from: /bg-\[\#0c1024\]/g, to: 'bg-[#1a1e26]' },
  { from: /border-\[\#1e2540\]/g, to: 'border-white/10' },
  { from: /border-\[\#2a3456\]/g, to: 'border-white/10' },
  { from: /border-\[\#2a3456\]\/50/g, to: 'border-white/10' },
  { from: /bg-\[\#151a30\]/g, to: 'bg-white/5' },
  { from: /bg-\[\#111732\]/g, to: 'bg-white/10' },
  { from: /emerald-400/g, to: '[#00ff88]' },
  { from: /emerald-500/g, to: '[#00ff88]' },
  { from: /emerald-300/g, to: '[#00ff88]' },
  { from: /emerald-600/g, to: '[#00ff88]' },
  { from: /emerald-700/g, to: '[#00ff88]' },
  { from: /text-blue-400/g, to: 'text-[#00f2ff]' },
  { from: /text-blue-300/g, to: 'text-[#00f2ff]' },
  { from: /bg-blue-400/g, to: 'bg-[#00f2ff]' },
  { from: /bg-blue-500/g, to: 'bg-[#00f2ff]' },
  { from: /border-blue-500/g, to: 'border-[#00f2ff]' },
  { from: /fill-blue-500/g, to: 'fill-[#00f2ff]' },
  { from: /text-purple-400/g, to: 'text-[#00f2ff]' },
  { from: /bg-purple-500/g, to: 'bg-[#00f2ff]' },
  { from: /#10b981/g, to: '#00ff88' },
  { from: /text-slate-200/g, to: 'text-white' },
  { from: /text-slate-300/g, to: 'text-gray-300' },
  { from: /text-slate-400/g, to: 'text-gray-400' },
  { from: /text-slate-500/g, to: 'text-gray-500' },
];

function walk(dir) {
  for (const file of fs.readdirSync(dir)) {
    const full = path.join(dir, file);
    if (fs.statSync(full).isDirectory()) walk(full);
    else if (full.endsWith('.tsx')) {
      let content = fs.readFileSync(full, 'utf8');
      for (const r of REPLACEMENTS) content = content.replace(r.from, r.to);
      fs.writeFileSync(full, content);
    }
  }
}
walk('./src');
