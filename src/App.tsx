import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

import { LoadingScreen } from './components/layout/LoadingScreen';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';

import { Hero } from './components/sections/Hero';
import { SignatureHospitality } from './components/sections/SignatureHospitality';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { Accommodations } from './components/sections/Accommodations';
import { AmenitiesGrid } from './components/sections/AmenitiesGrid';
import { DiningExperience } from './components/sections/DiningExperience';
import { BanquetEvents } from './components/sections/BanquetEvents';
import { GuestJourney } from './components/sections/GuestJourney';
import { DiscoverDewas } from './components/sections/DiscoverDewas';
import { MapSection } from './components/sections/MapSection';
import { Gallery } from './components/sections/Gallery';
import { Reviews } from './components/sections/Reviews';
import { FAQs } from './components/sections/FAQs';

import { BookingInquiryModal } from './components/ui/BookingInquiryModal';
import { HOTEL } from './constants/hotelData';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<'room' | 'event'>('room');
  const [inquirySelection, setInquirySelection] = useState('');

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  const triggerInquiry = (type: 'room' | 'event' = 'room', selection: string = '') => {
    setInquiryType(type);
    setInquirySelection(selection);
    setIsInquiryOpen(true);
  };

  const handleCall = () => {
    window.location.href = `tel:${HOTEL.phonePrimary.replace(/\s+/g, '')}`;
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="relative bg-[#121212]"
        >
          <Navigation />

          {/* Section Orchestration */}
          <div id="hero"><Hero onBookClick={() => triggerInquiry('room')} /></div>
          <div id="hotel"><SignatureHospitality onInquiryClick={() => triggerInquiry('room')} /></div>
          <WhyChooseUs />
          <div id="rooms"><Accommodations onInquiryClick={triggerInquiry} onCallClick={handleCall} /></div>
          <AmenitiesGrid />
          <DiningExperience onInquiryClick={() => triggerInquiry('room')} />
          <BanquetEvents onInquiryClick={triggerInquiry} />
          <GuestJourney />
          <DiscoverDewas />
          <MapSection />
          <Gallery />
          <Reviews />
          <FAQs />
          <Footer />
          
          {/* Mobile Sticky Booking Bar */}
          <div className="md:hidden fixed bottom-0 w-full z-40 bg-[#121212]/95 backdrop-blur-lg border-t border-[#C5A880]/20 px-4 py-3 flex items-center justify-between shadow-2xl pb-[calc(12px+var(--safe-bottom))]">
            <div className="flex flex-col">
               <span className="text-white text-sm font-serif">Reserve Stay</span>
               <span className="text-[#C5A880] text-[10px] uppercase tracking-widest">Best Rate Guarantee</span>
            </div>
            <div className="flex space-x-3">
               <a 
                 href={`https://wa.me/${HOTEL.whatsapp}`} 
                 target="_blank" 
                 rel="noreferrer"
                 className="w-10 h-10 rounded-full border border-[#C5A880]/50 flex items-center justify-center text-[#C5A880]"
               >
                 <MessageCircle size={16} />
               </a>
               <button 
                 onClick={() => triggerInquiry('room')}
                 className="bg-[#C5A880] text-[#121212] px-6 py-0 h-10 text-[10px] uppercase tracking-widest font-medium rounded-sm"
               >
                 Book Now
               </button>
            </div>
          </div>

          {/* Desktop Sticky Reservation Bar */}
          <div className="fixed bottom-0 w-full z-30 p-6 pointer-events-none hidden md:block">
            <div className="max-w-[1400px] mx-auto flex justify-end">
              <div className="pointer-events-auto bg-[#121212]/80 backdrop-blur-xl border border-white/10 p-2 flex items-center space-x-6 shadow-2xl rounded-sm">
                 <div className="px-6 py-2 border-r border-white/10">
                   <span className="block text-[9px] uppercase tracking-widest text-white/40 mb-1">Check In</span>
                   <span onClick={() => triggerInquiry('room')} className="text-sm text-white font-serif hover:text-[#C5A880] cursor-pointer transition-colors">Select Date</span>
                 </div>
                 <div className="px-6 py-2 border-r border-white/10">
                   <span className="block text-[9px] uppercase tracking-widest text-white/40 mb-1">Guests</span>
                   <span onClick={() => triggerInquiry('room')} className="text-sm text-white font-serif hover:text-[#C5A880] cursor-pointer transition-colors">2 Adults</span>
                 </div>
                 <button 
                   onClick={() => triggerInquiry('room')}
                   className="bg-[#C5A880] text-[#121212] px-8 py-4 text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-white transition-colors h-full"
                 >
                   Check Availability
                 </button>
              </div>
            </div>
          </div>

          {/* Floating WhatsApp for Desktop */}
          <a 
            href={`https://wa.me/${HOTEL.whatsapp}`}
            target="_blank" 
            rel="noreferrer"
            className="hidden md:flex fixed bottom-24 right-12 z-40 w-14 h-14 bg-[#121212] border border-[#C5A880] rounded-full items-center justify-center text-[#C5A880] hover:bg-[#C5A880] hover:text-[#121212] transition-all duration-300 shadow-2xl group"
          >
            <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
          </a>

          {/* Inquiry Overlay Drawer/Modal */}
          <AnimatePresence>
            {isInquiryOpen && (
              <BookingInquiryModal 
                isOpen={isInquiryOpen} 
                onClose={() => setIsInquiryOpen(false)} 
                initialType={inquiryType}
                roomName={inquirySelection}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}
