import React from 'react';

const Atmosphere: React.FC = () => {
  return (
    <section id="atmosphere" className="bg-cherry-900 py-24 border-t border-cherry-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story 1 */}
        <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
          <div className="w-full md:w-1/2 reveal">
             <div className="relative border-2 border-gold-500/30 p-2">
               <img 
                src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Cheery Interior" 
                className="w-full h-[500px] object-cover filter sepia-[0.2] contrast-125 grayscale-[0.2]"
               />
               <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-cherry-bright flex items-center justify-center font-sc text-white font-bold text-xl p-2 text-center shadow-lg">
                 EST.<br/>2024
               </div>
             </div>
          </div>
          <div className="w-full md:w-1/2 space-y-6 reveal delay-200">
            <h2 className="text-gold-500 font-sc tracking-[0.3em] text-sm uppercase mb-2">Атмосфера</h2>
            <h3 className="text-5xl md:text-6xl font-sc text-white leading-tight">
              ЦРВЕНО<br/>КАКО <span className="text-cherry-bright italic font-serif">ЉУБОВ</span>
            </h3>
            <div className="text-gray-300 font-serif text-lg leading-loose">
              <p className="mb-6">
                <span className="float-left text-6xl text-gold-500 font-sc mr-3 mt-[-10px] leading-none">В</span>
                о Пијана Вишна не постои време. Тука постои само моментот. Под светлината на нашиот уникатен лустер од стотици празни шишиња, се раѓаат нови пријателства и љубови.
              </p>
              <p>
                Немаме столици, бидејќи вишновката најдобро се пие на нога, во друштво, со гласна музика и многу смеа. Ова не е само бар, ова е театар на животот.
              </p>
            </div>
          </div>
        </div>

        {/* Story 2 (Reversed) */}
        <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
          <div className="w-full md:w-1/2 reveal">
             <div className="relative border-2 border-cherry-bright/30 p-2">
               <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Toast" 
                className="w-full h-[500px] object-cover filter contrast-125"
               />
             </div>
          </div>
          <div className="w-full md:w-1/2 space-y-6 md:text-right reveal delay-200">
            <h2 className="text-gold-500 font-sc tracking-[0.3em] text-sm uppercase mb-2">Традиција</h2>
            <h3 className="text-5xl md:text-6xl font-sc text-white leading-tight">
              РИТУАЛ НА<br/><span className="text-cherry-bright italic font-serif">УЖИВАЊЕ</span>
            </h3>
            <div className="text-gray-300 font-serif text-lg leading-loose">
              <p className="mb-6">
                Овде не се бројат чашите, туку насмевките. Од ароматично греано вино до нашата препознатлива вишновка, секој вкус е внимателно одбран за да ви го разубави денот.
              </p>
              <p>
                Нашата мисија е едноставна: добра музика, одлично друштво и пијалоци што се паметат. Една голтка по една.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Atmosphere;