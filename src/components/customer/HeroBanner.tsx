import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, Clock, ShieldCheck, Tag } from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const { banners, setView, setSelectedCategorySlug } = useStore();
  const activeBanners = banners.filter(b => b.active && b.type === 'slider');
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 35, seconds: 42 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const slideTimer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
    }, 6000);
    return () => clearInterval(slideTimer);
  }, [activeBanners.length]);

  if (activeBanners.length === 0) return null;
  const currentBanner = activeBanners[currentIndex];

  const handleBannerClick = () => {
    if (currentBanner.link.includes('category=')) {
      const slug = currentBanner.link.split('category=')[1];
      setSelectedCategorySlug(slug);
      setView('catalog');
    } else {
      setView('catalog');
    }
  };

  return (
    <div className="relative overflow-hidden bg-slate-900 text-white rounded-3xl shadow-xl mb-10 border border-slate-800/80">
      {/* Background Image with Gradient Overlay */}
      <div className="relative h-[380px] sm:h-[440px] md:h-[480px] w-full overflow-hidden">
        <img
          src={currentBanner.image}
          alt={currentBanner.title}
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 scale-105 opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-transparent flex items-center">
          
          {/* Banner Text Content */}
          <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full z-10">
            <div className="max-w-2xl space-y-5">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/10 border border-white/20 rounded-full text-indigo-300 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>Pilihan Editor UMKM</span>
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-tight text-white font-sans">
                {currentBanner.title}
              </h2>

              {/* Subtitle */}
              <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed font-normal max-w-lg">
                {currentBanner.subtitle}
              </p>

              {/* Countdown Timer Badge */}
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-full w-fit">
                <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="text-xs text-slate-300 font-medium">Berakhir Dalam:</span>
                <div className="flex items-center gap-1 font-mono font-bold text-xs text-indigo-300">
                  <span className="bg-black/40 px-2 py-0.5 rounded-md">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span>:</span>
                  <span className="bg-black/40 px-2 py-0.5 rounded-md">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span>:</span>
                  <span className="bg-black/40 px-2 py-0.5 rounded-md">{String(timeLeft.seconds).padStart(2, '0')}</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={handleBannerClick}
                  className="px-6 py-3 bg-white text-slate-900 font-bold rounded-full shadow-md hover:px-8 transition-all flex items-center gap-2 text-sm group w-fit"
                >
                  <span>{currentBanner.button_text || 'Belanja Sekarang'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => setView('catalog')}
                  className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full backdrop-blur-md border border-white/20 text-sm transition-all flex items-center gap-2"
                >
                  <Tag className="w-4 h-4 text-indigo-300" />
                  <span>Katalog Lengkap</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Slider Navigation Controls */}
      {activeBanners.length > 1 && (
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3">
          <div className="flex items-center gap-1.5 mr-3 bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-md">
            {activeBanners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  currentIndex === idx ? 'w-6 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + activeBanners.length) % activeBanners.length)}
            className="p-2.5 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md border border-white/10 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % activeBanners.length)}
            className="p-2.5 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md border border-white/10 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
