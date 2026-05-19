import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Zap, Settings, Battery, Lightbulb, LogOut, Cpu } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Appliances', path: '/appliances', icon: Cpu },
    { name: 'Generator', path: '/generator', icon: Zap },
    { name: 'Inverter', path: '/inverter', icon: Battery },
    { name: 'Tips', path: '/tips', icon: Lightbulb },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="flex h-[100dvh] bg-[#0a0c10] text-white overflow-hidden font-sans flex-col p-4 md:p-8">
      {/* Background glow effects */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#00f2ff]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#00ff88]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="flex justify-between items-center mb-6 relative z-10 w-full max-w-6xl mx-auto md:px-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[#00f2ff]">
            VORTIX <span className="text-[#00ff88]">ENERGY</span>
          </h1>
          <p className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest hidden sm:block">Smart Electricity & Generator Cost Tracker</p>
        </div>
        <div className="flex gap-4 items-center">
          <button onClick={handleLogout} className="text-gray-500 hover:text-red-400 transition-colors p-2" title="Logout">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-0 relative z-10 w-full max-w-6xl mx-auto md:px-4">
        <div className="flex-1 overflow-y-auto pb-24 md:pb-24 hide-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="min-h-full h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Floating Pill Nav */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-2xl z-50">
          <nav className="flex justify-between items-center px-4 md:px-8 py-3.5 bg-[#1a1e26]/90 backdrop-blur-xl rounded-full border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 transition-colors ${
                    isActive 
                      ? 'text-[#00f2ff]' 
                      : 'text-gray-500 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="relative">
                      <item.icon className={`w-5 h-5 block md:hidden ${isActive ? 'drop-shadow-[0_0_8px_rgba(0,242,255,0.8)]' : ''}`} />
                    </div>
                    {isActive ? (
                      <>
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00f2ff] shadow-[0_0_8px_#00f2ff] hidden md:block"></div>
                        <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest hidden md:inline-block drop-shadow-[0_0_8px_rgba(0,242,255,0.5)]">{item.name}</span>
                      </>
                    ) : (
                      <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest hidden md:inline-block">{item.name}</span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      </main>
    </div>
  );
}
