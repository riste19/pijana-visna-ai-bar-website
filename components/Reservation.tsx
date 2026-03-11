import React, { useState } from 'react';
import { Calendar, Users, Clock, User, CheckCircle } from 'lucide-react';
import { confirmReservation } from '../services/geminiService';

const Reservation: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2'
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [confirmationMsg, setConfirmationMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate network delay
    setTimeout(async () => {
        // Here we act as the "Backend" saving the data
        const response = await confirmReservation(formData.name, formData.guests, formData.date);
        setConfirmationMsg(response);
        setStatus('success');
        
        // Save to local storage to simulate database
        const existing = JSON.parse(localStorage.getItem('reservations') || '[]');
        localStorage.setItem('reservations', JSON.stringify([...existing, formData]));
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="reservations" className="py-24 bg-cherry-black relative border-t border-cherry-800">
       <div className="absolute top-0 right-0 p-32 bg-cherry-bright/10 blur-[100px] rounded-full pointer-events-none"></div>
       
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            {/* Left Content */}
            <div className="w-full lg:w-1/2 space-y-8 reveal">
               <h2 className="text-gold-500 font-sc tracking-[0.3em] uppercase text-sm">Обезбедете си место</h2>
               <h3 className="text-5xl font-sc text-white leading-tight">
                 РЕЗЕРВИРАЈ <br/> <span className="text-cherry-bright italic font-serif">МАСА</span>
               </h3>
               <p className="text-gray-400 font-serif text-lg leading-relaxed border-l-2 border-cherry-bright pl-6">
                 Викендите се зафатени, а вишновката се пие ладна. Резервирајте на време за да не останете пред врата. Нашите маси немаат столици, но имаат душа.
               </p>
               <div className="grid grid-cols-2 gap-4 pt-4">
                 <div className="bg-cherry-900/30 p-4 border border-white/10">
                    <span className="block text-gold-500 font-sc text-xs uppercase mb-1">Понеделник - Четврток</span>
                    <span className="text-white font-sans">16:00 - 00:00</span>
                 </div>
                 <div className="bg-cherry-900/30 p-4 border border-white/10">
                    <span className="block text-gold-500 font-sc text-xs uppercase mb-1">Петок - Сабота</span>
                    <span className="text-white font-sans">16:00 - 01:00</span>
                 </div>
               </div>
            </div>

            {/* Form Section */}
            <div className="w-full lg:w-1/2 reveal delay-200">
               <div className="bg-cherry-900/20 backdrop-blur-md border border-gold-500/30 p-8 md:p-10 relative">
                  {/* Decorative corners */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold-500"></div>
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gold-500"></div>
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gold-500"></div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold-500"></div>

                  {status === 'success' ? (
                      <div className="text-center py-12 animate-fade-in-up">
                          <CheckCircle className="h-16 w-16 text-gold-500 mx-auto mb-6" />
                          <h4 className="text-2xl font-sc text-white mb-4">Резервирано!</h4>
                          <p className="text-gray-300 font-serif italic mb-8">
                             "{confirmationMsg}"
                          </p>
                          <button 
                            onClick={() => {
                                setStatus('idle');
                                setFormData({...formData, name: '', phone: ''});
                            }}
                            className="text-cherry-bright underline hover:text-white transition-colors"
                          >
                            Резервирај повторно
                          </button>
                      </div>
                  ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                           <label className="text-xs uppercase tracking-widest text-gold-500 font-sc block">Име и Презиме</label>
                           <div className="relative">
                              <User className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
                              <input 
                                type="text" 
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-cherry-black/50 border border-gray-700 text-white pl-10 pr-4 py-3 focus:outline-none focus:border-cherry-bright transition-colors"
                                placeholder="Вашето име..."
                              />
                           </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-gold-500 font-sc block">Датум</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
                                    <input 
                                        type="date" 
                                        name="date"
                                        required
                                        value={formData.date}
                                        onChange={handleChange}
                                        className="w-full bg-cherry-black/50 border border-gray-700 text-white pl-10 pr-4 py-3 focus:outline-none focus:border-cherry-bright transition-colors text-sm"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-gold-500 font-sc block">Време</label>
                                <div className="relative">
                                    <Clock className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
                                    <input 
                                        type="time" 
                                        name="time"
                                        required
                                        value={formData.time}
                                        onChange={handleChange}
                                        className="w-full bg-cherry-black/50 border border-gray-700 text-white pl-10 pr-4 py-3 focus:outline-none focus:border-cherry-bright transition-colors text-sm"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                           <label className="text-xs uppercase tracking-widest text-gold-500 font-sc block">Број на гости</label>
                           <div className="relative">
                              <Users className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
                              <select 
                                name="guests"
                                value={formData.guests}
                                onChange={handleChange}
                                className="w-full bg-cherry-black/50 border border-gray-700 text-white pl-10 pr-4 py-3 focus:outline-none focus:border-cherry-bright transition-colors appearance-none"
                              >
                                {[2, 3, 4, 5, 6, 7, 8, '8+'].map(num => (
                                    <option key={num} value={num} className="bg-cherry-black text-white">{num} Лица</option>
                                ))}
                              </select>
                           </div>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="w-full bg-cherry-bright hover:bg-red-700 text-white font-sc font-bold uppercase tracking-[0.2em] py-4 transition-all duration-300 shadow-[0_0_20px_rgba(214,0,28,0.2)] hover:shadow-[0_0_30px_rgba(214,0,28,0.4)] disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                        >
                            {status === 'loading' ? 'Се обработува...' : 'Потврди Резервација'}
                        </button>
                      </form>
                  )}
               </div>
            </div>
         </div>
       </div>
    </section>
  );
};

export default Reservation;