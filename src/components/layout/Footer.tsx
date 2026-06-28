import { Phone, Mail } from 'lucide-react';
import { Instagram, Facebook } from '../ui/BrandIcons';
import { HOTEL } from '../../constants/hotelData';

export const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-24 md:pt-32 pb-24 md:pb-12 px-6 md:px-16 border-t border-white/5">
       <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 mb-20 md:mb-32">
          
          <div className="md:col-span-5">
            <h3 className="font-serif text-xl md:text-2xl text-[#C5A880] mb-6 md:mb-8 tracking-widest">HOTEL LAGAN PALACE</h3>
            <p className="text-white/50 font-light text-sm max-w-sm leading-relaxed mb-8">
              {HOTEL.address}
            </p>
            <div className="space-y-4 text-sm font-light text-white/80">
              <a href={`tel:${HOTEL.phonePrimary.replace(/\s+/g, '')}`} className="flex items-center hover:text-[#C5A880] transition-colors">
                <Phone size={16} className="mr-4 text-[#C5A880]" /> {HOTEL.phonePrimary}
              </a>
              <a href={`tel:${HOTEL.phoneSecondary.replace(/\s+/g, '')}`} className="flex items-center hover:text-[#C5A880] transition-colors">
                <Phone size={16} className="mr-4 text-[#C5A880]" /> {HOTEL.phoneSecondary}
              </a>
              <a href="mailto:reservations@laganpalace.com" className="flex items-center hover:text-[#C5A880] transition-colors">
                <Mail size={16} className="mr-4 text-[#C5A880]" /> reservations@laganpalace.com
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-6">Services</h4>
            <ul className="space-y-4 text-sm font-light text-white/70">
              {['AC Accommodations', 'Family Stays', 'Restaurant Dining', 'Marriage Functions', 'Event Bookings'].map(link => (
                <li key={link}><a href="#" className="hover:text-[#C5A880] transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-6">Reservations & Events</h4>
            <p className="text-sm font-light text-white/50 mb-6">Get in touch with us for booking accommodations, banquets, marriages, and birthdays.</p>
            <div className="flex border-b border-white/20 pb-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-transparent w-full text-sm outline-none placeholder:text-white/30 text-white font-light"
              />
              <button className="text-[10px] tracking-widest uppercase text-[#C5A880] hover:text-white transition-colors">Submit</button>
            </div>
            <div className="flex space-x-6 mt-10 text-white/40">
               <a href="#" className="hover:text-[#C5A880] transition-colors"><Instagram size={20} strokeWidth={1.5} /></a>
               <a href="#" className="hover:text-[#C5A880] transition-colors"><Facebook size={20} strokeWidth={1.5} /></a>
            </div>
          </div>

       </div>

       {/* Massive Typography Footer */}
       <div className="overflow-hidden border-t border-white/10 pt-8 md:pt-12 flex flex-col md:flex-row justify-between items-center text-white/30 text-[9px] md:text-[10px] uppercase tracking-widest gap-6 text-center md:text-left pb-[env(safe-area-inset-bottom)]">
         <p>&copy; {new Date().getFullYear()} Hotel Lagan Palace.</p>
         <h1 className="font-serif text-[20vw] md:text-[15vw] leading-none text-white/5 pointer-events-none select-none tracking-tighter mt-4 md:mt-0">LAGAN</h1>
         <p>Comfort & Hospitality</p>
       </div>
    </footer>
  );
};
