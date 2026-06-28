import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES } from '../../constants/hotelData';

const CATEGORIES = [
  "All",
  "Hotel Exterior",
  "Lobby",
  "Rooms",
  "Restaurant",
  "Events",
  "Family Stay",
  "Nearby Attractions"
];

const GALLERY_ITEMS = [
  { url: IMAGES.hero, category: "Hotel Exterior" },
  { url: IMAGES.lobby, category: "Lobby" },
  { url: IMAGES.roomAC, category: "Rooms" },
  { url: IMAGES.roomFamily, category: "Rooms" },
  { url: IMAGES.dining, category: "Restaurant" },
  { url: IMAGES.banquet, category: "Events" },
  { url: IMAGES.roomFamily, category: "Family Stay" },
  { url: IMAGES.culture, category: "Nearby Attractions" }
];

export const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = activeCategory === "All" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <section className="bg-[#121212] py-24 md:py-32 text-white">
      <div className="px-6 md:px-16 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-4">Visual Narrative</p>
          <h2 className="font-serif text-3xl md:text-5xl">Photo Gallery</h2>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap gap-2 max-w-full overflow-x-auto hide-scrollbar pb-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setLightboxIndex(null); }}
              className={`text-[9px] md:text-[10px] uppercase tracking-widest px-4 py-2 border transition-all duration-300 rounded-sm whitespace-nowrap ${activeCategory === cat ? 'bg-[#C5A880] border-[#C5A880] text-[#121212]' : 'border-white/10 text-white/60 hover:border-white/40'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Layout */}
      <div className="px-6 md:px-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={`${item.url}-${idx}`}
              onClick={() => setLightboxIndex(idx)}
              className="relative aspect-[4/3] overflow-hidden border border-white/5 rounded-sm cursor-pointer group"
            >
              <img 
                src={item.url} 
                alt={`${item.category} view`} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A880] border border-[#C5A880] px-4 py-2 bg-[#121212]/80 rounded-sm">
                  View Fullscreen
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            />

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-5xl w-full aspect-[4/3] md:aspect-video z-10 flex items-center justify-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-[-40px] right-0 text-white hover:text-[#C5A880] transition-colors"
                aria-label="Close Lightbox"
              >
                <X size={30} strokeWidth={1.5} />
              </button>

              {/* Prev Arrow */}
              <button
                onClick={handlePrev}
                className="absolute left-[-20px] md:left-[-60px] text-white hover:text-[#C5A880] transition-colors bg-black/30 p-2 rounded-full"
                aria-label="Previous Image"
              >
                <ChevronLeft size={36} strokeWidth={1.5} />
              </button>

              {/* Main Image */}
              <img
                src={filteredItems[lightboxIndex].url}
                alt="Enlarged view"
                className="w-full h-full object-contain max-h-[80vh] border border-white/10"
              />

              {/* Next Arrow */}
              <button
                onClick={handleNext}
                className="absolute right-[-20px] md:right-[-60px] text-white hover:text-[#C5A880] transition-colors bg-black/30 p-2 rounded-full"
                aria-label="Next Image"
              >
                <ChevronRight size={36} strokeWidth={1.5} />
              </button>

              {/* Image Category Label */}
              <div className="absolute bottom-[-40px] left-0 text-[10px] uppercase tracking-widest text-[#C5A880]">
                {filteredItems[lightboxIndex].category} ({lightboxIndex + 1} / {filteredItems.length})
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
