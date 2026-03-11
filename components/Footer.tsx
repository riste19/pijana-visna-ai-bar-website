import React from 'react';
import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  // Replace this with your actual Google Maps link
  const mapLink = "https://www.google.com/maps/search/?api=1&query=Skopje+Center";

  return (
    <footer id="contact" className="bg-cherry-black border-t-2 border-cherry-bright text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
          
          {/* Brand */}
          <div className="text-center md:text-left reveal">
            <h3 className="font-sc text-3xl font-bold mb-6 tracking-widest text-cherry-bright">ПИЈАНА ВИШНА</h3>
            <p className="text-gray-400 text-sm mb-8 font-serif italic border-l-2 border-gold-500 pl-4">
              Најдобрата вишновка во градот,<br/>послужена со стил и традиција.
            </p>
            <div className="flex justify-center md:justify-start space-x-6">
              <a href="#" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
                <Facebook className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="text-center md:text-left space-y-6 reveal delay-100">
            <h4 className="text-gold-500 font-sc font-bold uppercase tracking-[0.2em] mb-4 text-sm">Контакт</h4>
            <div className="flex items-start justify-center md:justify-start gap-4 text-gray-300 group hover:text-white transition-colors">
              <MapPin className="h-5 w-5 text-cherry-bright mt-1" />
              <span className="font-sans text-sm tracking-wide">ул. Македонија бб,<br/>Скопје, Центар</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4 text-gray-300 group hover:text-white transition-colors">
              <Phone className="h-5 w-5 text-cherry-bright" />
              <span className="font-sans text-sm tracking-wide">+389 70 123 456</span>
            </div>
            <div className="flex items-start justify-center md:justify-start gap-4 text-gray-300">
              <Clock className="h-5 w-5 text-cherry-bright mt-1" />
              <div className="font-sans text-sm tracking-wide">
                <p>Пон - Чет: 16:00 - 00:00</p>
                <p>Пет - Саб: 16:00 - 01:00</p>
                <p>Недела: 16:00 - 00:00</p>
              </div>
            </div>
          </div>

          {/* Map (Clickable) */}
          <a 
            href={mapLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="h-48 border border-white/20 relative group cursor-pointer overflow-hidden block reveal delay-200"
          >
            <img 
               src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" 
               alt="Map"
               className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-500"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-transparent transition-colors">
               <span className="border border-white px-6 py-2 font-sc text-xs tracking-widest text-white uppercase backdrop-blur-sm group-hover:bg-cherry-bright group-hover:border-cherry-bright transition-colors">
                 Отвори Мапа
               </span>
            </div>
          </a>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-600 text-xs font-sc tracking-widest uppercase reveal delay-300">
          <p>&copy; {new Date().getFullYear()} Пијана Вишна. Сите права се задржани.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;