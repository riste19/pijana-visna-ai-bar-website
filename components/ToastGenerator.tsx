import React, { useState } from 'react';
import { Sparkles, Wine } from 'lucide-react';
import { generateToast } from '../services/geminiService';

const ToastGenerator: React.FC = () => {
  const [toast, setToast] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [mood, setMood] = useState<string>('Весело');

  const handleGenerate = async () => {
    setLoading(true);
    setToast('');
    const result = await generateToast(mood);
    setToast(result);
    setLoading(false);
  };

  const moods = ['Весело', 'Романтично', 'За Пријателство', 'Носталгично', 'За Викенд'];

  return (
    <section id="toast" className="py-24 relative overflow-hidden bg-cherry-black border-t border-cherry-800">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center reveal">
        <div className="inline-flex items-center justify-center p-3 border-2 border-gold-500 rounded-full mb-8">
            <Sparkles className="h-6 w-6 text-gold-500" />
        </div>
        
        <h2 className="text-4xl md:text-6xl font-sc font-bold text-white mb-6">ПИЈАНА МИСЛА</h2>
        <p className="text-lg text-gray-400 mb-12 font-serif italic max-w-lg mx-auto">
          "Зборовите течат лесно како вишновка."
        </p>

        <div className="bg-cherry-900/50 backdrop-blur-md p-1 border border-gold-500/30">
          <div className="border border-white/5 p-8 md:p-12">
            <div className="flex flex-wrap justify-center gap-4 mb-10">
                {moods.map((m) => (
                <button
                    key={m}
                    onClick={() => setMood(m)}
                    className={`px-6 py-2 font-sc text-sm tracking-widest uppercase transition-all duration-300 border ${
                    mood === m 
                        ? 'bg-cherry-bright border-cherry-bright text-white shadow-[0_0_15px_rgba(214,0,28,0.4)]' 
                        : 'bg-transparent border-gray-600 text-gray-400 hover:border-white hover:text-white'
                    }`}
                >
                    {m}
                </button>
                ))}
            </div>

            <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full md:w-auto px-10 py-4 bg-gold-600 hover:bg-gold-500 text-cherry-black font-sc font-bold uppercase tracking-[0.2em] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 mx-auto"
            >
                {loading ? (
                <>
                    <div className="w-5 h-5 border-2 border-cherry-black border-t-transparent rounded-full animate-spin"></div>
                    Се мисли...
                </>
                ) : (
                <>
                    <Wine className="h-5 w-5" />
                    Смисли
                </>
                )}
            </button>

            {toast && (
                <div className="mt-12 relative animate-fade-in-up">
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-4xl text-gold-500 font-serif">"</div>
                    <p className="font-serif text-2xl md:text-3xl italic text-white leading-relaxed px-4 md:px-12 py-4 border-t border-b border-white/10">
                        {toast}
                    </p>
                    <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 text-4xl text-gold-500 font-serif">"</div>
                </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToastGenerator;