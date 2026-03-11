import React from 'react';
import { MenuItem } from '../types';

const barSnacks: MenuItem[] = [
  {
    id: '1',
    name: 'Мезе "Боем"',
    description: 'Богата даска со пршута, кулен, сирење и маслинки. Совршена комбинација со црвено вино.',
    price: '450 МКД',
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
    category: 'snack'
  },
  {
    id: '2',
    name: 'Крцкави Брускети',
    description: 'Топол багет со домати, свеж босилек, лук и маслиново масло. Одат одлично со пиво.',
    price: '220 МКД',
    image: 'https://images.unsplash.com/photo-1572695157363-bc31c5d4ef15?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
    category: 'snack'
  },
  {
    id: '4',
    name: 'Солени Бадеми',
    description: 'Печени бадеми со морска сол, класичен барски додаток за секој пијалок.',
    price: '120 МКД',
    image: 'https://images.unsplash.com/photo-1506169829241-11d2e2474f8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
    category: 'snack'
  }
];

const MenuSection: React.FC = () => {
  return (
    <section id="menu" className="bg-cherry-black relative overflow-hidden">
      {/* Decorative vertical line */}
      <div className="absolute top-0 bottom-0 left-8 md:left-12 w-px bg-gold-500/20 hidden lg:block"></div>
      <div className="absolute top-0 bottom-0 right-8 md:right-12 w-px bg-gold-500/20 hidden lg:block"></div>

      {/* HERO PRODUCT SECTION - CHANGED TO MULLED WINE */}
      <div className="relative py-24 md:py-32 bg-cherry-900 border-b border-cherry-800">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="w-full md:w-1/2 flex justify-center reveal">
                <div className="relative group">
                   <div className="absolute -inset-4 bg-red-600/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                   <img 
                    src="https://images.unsplash.com/photo-1517950920409-f349372a95ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" 
                    alt="Mulled Wine" 
                    className="relative w-64 md:w-80 h-auto drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-500 rounded-lg"
                   />
                </div>
              </div>
              <div className="w-full md:w-1/2 text-center md:text-left reveal delay-200">
                <div className="inline-block border border-gold-500 px-4 py-1 text-gold-500 font-sc text-xs tracking-[0.3em] uppercase mb-6">
                  Зимска Магија
                </div>
                <h2 className="text-5xl md:text-7xl font-sc font-bold text-white mb-6 leading-none">
                  ГРЕАНО
                  <span className="block text-cherry-bright text-3xl md:text-5xl mt-2 italic font-serif font-normal">Вино & Вкусови</span>
                </h2>
                <p className="text-gray-300 font-serif text-lg leading-relaxed mb-8 border-l-4 border-cherry-bright pl-6">
                  Стоплете ја душата со нашето специјално греано вино. Традиционален рецепт збогатен со цимет, каранфилче и свежо овошје. 
                  Изберете го вашиот омилен вкус и уживајте во аромата.
                </p>

                {/* Flavor Options */}
                <div className="mb-8 flex flex-wrap justify-center md:justify-start gap-2">
                    {['Класик', 'Малина', 'Вишна', 'Портокал & Цимет'].map(flavor => (
                        <span key={flavor} className="px-3 py-1 bg-cherry-800/50 border border-cherry-bright/30 rounded-full text-xs text-gray-200 uppercase tracking-wider">
                            {flavor}
                        </span>
                    ))}
                </div>

                <div className="grid grid-cols-2 gap-6 mb-8 max-w-sm mx-auto md:mx-0">
                  <div className="border border-white/10 p-4 text-center bg-cherry-black/30">
                     <span className="block text-2xl font-sc text-white">Чаша</span>
                     <span className="text-gold-500 text-sm">140 ден.</span>
                  </div>
                  <div className="border border-white/10 p-4 text-center bg-cherry-black/30">
                     <span className="block text-2xl font-sc text-white">Бокал (1L)</span>
                     <span className="text-gold-500 text-sm">600 ден.</span>
                  </div>
                </div>
                
                <h3 className="font-sc text-xl text-white mb-4">Препорака:</h3>
                <p className="text-gray-400 text-sm italic">
                    Најдобро оди во комбинација со нашата даска "Боем".
                </p>
              </div>
            </div>
         </div>
      </div>

      {/* SNACKS SECTION */}
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-gold-500 font-sc text-2xl tracking-[0.3em] uppercase mb-4">За мезе</h2>
          <div className="w-px h-16 bg-gold-500 mx-auto mb-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-cherry-800">
          {barSnacks.map((item, index) => (
            <div key={item.id} className={`group relative bg-cherry-black aspect-[3/4] overflow-hidden border-b md:border-b-0 border-cherry-800 ${index !== barSnacks.length -1 ? 'md:border-r' : ''} reveal delay-${(index + 1) * 100}`}>
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
              />
              <div className="absolute inset-0 p-8 flex flex-col justify-end items-center text-center bg-gradient-to-t from-cherry-black via-transparent to-transparent">
                <h4 className="text-2xl font-sc text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {item.name}
                </h4>
                <div className="w-12 h-0.5 bg-cherry-bright mb-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100"></div>
                <p className="text-gray-300 font-serif text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  {item.description}
                </p>
                <span className="mt-4 text-gold-500 font-sc text-lg border-t border-white/20 pt-2 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;