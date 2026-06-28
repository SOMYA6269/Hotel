import { MapPin, Train, Plane, Navigation, Compass } from 'lucide-react';
import { HOTEL, ATTRACTIONS_DATA } from '../../constants/hotelData';
import { RevealText } from '../ui/RevealText';

export const MapSection = () => {
  return (
    <section className="py-24 md:py-36 bg-[#121212] text-white border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5">
            <RevealText>
              <p className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-4">Location & Access</p>
            </RevealText>
            <RevealText delay={0.1}>
              <h2 className="font-serif text-3xl md:text-5xl leading-tight mb-8">Arriving at <br />Lagan Palace</h2>
            </RevealText>
            
            <p className="text-white/60 font-light text-sm md:text-base mb-10 leading-relaxed">
              Situated on Main Railway Station Road in Dewas, we offer unparalleled proximity to arrival gateways, transit links, and holy pilgrimage destinations.
            </p>

            <div className="space-y-6">
              {ATTRACTIONS_DATA.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4 border-b border-white/5 pb-4">
                  <div className="text-[#C5A880] mt-1">
                    {item.name.toLowerCase().includes('station') ? (
                      <Train size={18} />
                    ) : item.name.toLowerCase().includes('airport') ? (
                      <Plane size={18} />
                    ) : item.name.toLowerCase().includes('temple') ? (
                      <Compass size={18} />
                    ) : (
                      <MapPin size={18} />
                    )}
                  </div>
                  <div>
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-serif text-sm md:text-base font-medium">{item.name}</h4>
                      <span className="text-xs text-[#C5A880] font-semibold whitespace-nowrap ml-4">{item.distance}</span>
                    </div>
                    <p className="text-xs text-white/40 font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 h-[400px] md:h-[500px] relative overflow-hidden border border-white/10 rounded-sm">
            {/* Elegant Mock Google Map Placeholder box */}
            <div className="absolute inset-0 bg-[#0e0e0e] flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-[#C5A880]/10 flex items-center justify-center text-[#C5A880] mb-6 animate-pulse">
                <Navigation size={28} />
              </div>
              <h4 className="font-serif text-lg text-white mb-2">HOTEL LAGAN PALACE</h4>
              <p className="text-xs text-white/50 max-w-sm font-light mb-6">
                {HOTEL.address}
              </p>
              <div className="text-[10px] tracking-wider uppercase text-white/40 space-y-1">
                <p>Latitude: 22.9678° N</p>
                <p>Longitude: 76.0594° E</p>
              </div>
              <a 
                href={`https://maps.google.com/?q=${encodeURIComponent(HOTEL.address)}`}
                target="_blank" 
                rel="noreferrer"
                className="mt-8 text-[10px] tracking-[0.2em] uppercase border border-[#C5A880] text-[#C5A880] px-8 py-3.5 hover:bg-[#C5A880] hover:text-[#121212] transition-colors rounded-sm"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
