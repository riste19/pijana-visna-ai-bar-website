import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-cherry-black">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80" 
          alt="Dark Bar Interior" 
          className="w-full h-full object-cover opacity-40 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cherry-black via-cherry-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto border-y-2 border-cherry-bright/30 py-12 bg-cherry-black/40 backdrop-blur-sm reveal active">
        <h2 className="text-gold-500 text-sm md:text-base font-sc font-bold tracking-[0.4em] uppercase mb-6 delay-100 reveal active">
          Најдобриот ликер од Лвов, сега во Скопје
        </h2>
        
        <div className="mb-8">
          <h1 className="font-sc text-6xl md:text-9xl text-white mb-2 drop-shadow-2xl tracking-tighter reveal active delay-200">
            ПИЈАНА
          </h1>
          <h1 className="font-sc text-6xl md:text-9xl text-cherry-bright mb-6 drop-shadow-[0_0_15px_rgba(214,0,28,0.5)] tracking-tighter italic reveal active delay-300">
            ВИШНА
          </h1>
        </div>

        <p className="text-lg md:text-xl text-gray-300 font-serif italic mb-12 max-w-2xl mx-auto border-b border-gold-500/30 pb-8 reveal active delay-400">
          "Тој што не ризикува, не пие вишновка."
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center reveal active delay-500">
          <a 
            href="#menu" 
            className="w-48 py-4 bg-cherry-bright hover:bg-red-700 text-white font-sc font-bold text-sm tracking-[0.2em] transition-all duration-300 uppercase shadow-[0_0_20px_rgba(214,0,28,0.3)] hover:shadow-[0_0_30px_rgba(214,0,28,0.5)] border border-cherry-bright"
          >
            Вкуси ја
          </a>
          <a 
            href="#contact" 
            className="w-48 py-4 bg-transparent hover:bg-white text-white hover:text-cherry-black font-sc font-bold text-sm tracking-[0.2em] transition-all duration-300 uppercase border border-white"
          >
            Најди нè
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-6 w-6 text-gold-500" />
      </div>
    </div>
  );
};

export default Hero;