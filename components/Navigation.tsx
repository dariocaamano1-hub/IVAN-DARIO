
import React from 'react';

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: 'live', icon: 'fa-video', label: 'Mi Transmisión' },
    { id: 'mundo', icon: 'fa-globe-americas', label: 'EL MUNDO HOY' },
    { id: 'top10', icon: 'fa-ranking-star', label: 'EL TOP TEN 10' },
    { id: 'bellator', icon: 'fa-bolt', label: 'LIGA BELLATOR' },
    { id: 'deportes', icon: 'fa-trophy', label: 'DEPORTES' },
    { id: 'gallery', icon: 'fa-camera-retro', label: 'LUGARES' },
    { id: 'contact', icon: 'fa-user-plus', label: 'PARTICIPA' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:relative md:w-24 lg:w-72 bg-black border-t md:border-t-0 md:border-r border-yellow-press/20 flex md:flex-col items-center py-2 md:py-8 z-50">
      <div className="hidden lg:flex flex-col items-center gap-2 px-6 mb-12 w-full">
        <div className="w-16 h-16 bg-yellow-press rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(250,204,21,0.3)]">
          <i className="fas fa-microchip text-black text-3xl"></i>
        </div>
        <div className="text-center mt-2">
          <span className="font-brand text-xs font-bold tracking-tighter text-yellow-press block">MAQUINA</span>
          <span className="font-brand text-lg font-black tracking-tighter text-white block -mt-1">MEGAPRESS</span>
          <span className="font-brand text-xs font-bold tracking-widest text-yellow-press block">MD</span>
        </div>
      </div>
      
      <ul className="flex md:flex-col justify-around w-full px-3 md:gap-3">
        {navItems.map((item) => (
          <li key={item.id} className="w-full">
            <button
              onClick={() => setActiveSection(item.id)}
              className={`flex flex-col md:flex-row items-center gap-4 w-full px-4 py-4 rounded-2xl transition-all ${
                activeSection === item.id 
                ? 'bg-yellow-press text-black font-bold shadow-[0_0_15px_rgba(250,204,21,0.4)] scale-105' 
                : 'text-zinc-500 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <i className={`fas ${item.icon} text-xl`}></i>
              <span className="text-[9px] md:text-sm font-bold md:block tracking-tight">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
