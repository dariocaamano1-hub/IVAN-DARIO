
import React, { useState } from 'react';

const MusicBar: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(85);

  return (
    <div className="fixed bottom-16 md:bottom-0 left-0 md:left-24 lg:left-72 right-0 glass-effect p-3 md:p-5 z-40 border-t border-yellow-press/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        {/* Track Info */}
        <div className="flex items-center gap-4 min-w-0 flex-1">
          <div className="relative group">
            <div className="absolute -inset-1 bg-yellow-press/20 rounded-xl blur-md group-hover:bg-yellow-press/40 transition-all"></div>
            <img 
              src="https://picsum.photos/seed/press-music/150/150" 
              alt="MegaPress On Air" 
              className="relative w-12 h-12 md:w-16 md:h-16 rounded-xl object-cover border-2 border-yellow-press/50"
            />
            {isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-xl">
                <div className="flex gap-1">
                  <span className="w-1 h-3 bg-yellow-press animate-bounce"></span>
                  <span className="w-1 h-3 bg-yellow-press animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1 h-3 bg-yellow-press animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
          </div>
          <div className="min-w-0">
            <div className="text-white text-sm md:text-lg font-black truncate font-brand tracking-tighter">FREESTYLE RADAR</div>
            <div className="text-yellow-press text-[10px] md:text-xs font-bold truncate tracking-widest uppercase">Especial Liga Bellator</div>
          </div>
          <div className="hidden lg:block ml-4 animate-pulse">
            <span className="bg-yellow-press text-black text-[10px] font-black px-2 py-1 rounded-md uppercase">ON AIR</span>
          </div>
        </div>

        {/* Player controls for desktop */}
        <div className="flex flex-col items-center gap-3 flex-1 max-w-lg hidden md:flex">
          <div className="flex items-center gap-8 text-white">
            <button className="text-zinc-500 hover:text-yellow-press transition-colors"><i className="fas fa-random"></i></button>
            <button className="text-zinc-300 hover:text-yellow-press transition-colors text-xl"><i className="fas fa-backward-step"></i></button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-12 h-12 bg-yellow-press text-black rounded-2xl flex items-center justify-center hover:scale-110 transition-all shadow-[0_0_20px_rgba(250,204,21,0.4)]"
            >
              <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'} text-xl ml-0.5`}></i>
            </button>
            <button className="text-zinc-300 hover:text-yellow-press transition-colors text-xl"><i className="fas fa-forward-step"></i></button>
            <button className="text-zinc-500 hover:text-yellow-press transition-colors"><i className="fas fa-repeat"></i></button>
          </div>
          <div className="w-full flex items-center gap-3 text-[10px] font-black text-zinc-500 font-brand">
            <span>1:45</span>
            <div className="flex-grow h-1.5 bg-zinc-800 rounded-full overflow-hidden relative">
               <div className="absolute inset-0 bg-zinc-700/50"></div>
               <div className="relative w-1/3 h-full bg-yellow-press shadow-[0_0_10px_rgba(250,204,21,0.5)]"></div>
            </div>
            <span>3:12</span>
          </div>
        </div>

        {/* Volume & Utility */}
        <div className="flex items-center gap-6 justify-end flex-1">
          <div className="hidden lg:flex items-center gap-3 w-40">
            <i className="fas fa-volume-high text-zinc-400"></i>
            <input 
              type="range" 
              min="0" max="100" 
              value={volume} 
              onChange={(e) => setVolume(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-full accent-yellow-press cursor-pointer"
            />
          </div>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="md:hidden w-12 h-12 bg-yellow-press text-black rounded-2xl flex items-center justify-center"
          >
            <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'} text-lg`}></i>
          </button>
          <button className="text-zinc-400 hover:text-yellow-press text-xl"><i className="fas fa-list-check"></i></button>
        </div>
      </div>
    </div>
  );
};

export default MusicBar;
