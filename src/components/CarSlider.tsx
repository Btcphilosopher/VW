/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Check, ChevronLeft, ChevronRight, Gauge, Info } from 'lucide-react';
import { CAR_DATA } from '../data.ts';
import { Car } from '../types.ts';

interface CarSliderProps {
  onSelectCar: (car: Car) => void;
}

export default function CarSlider({ onSelectCar }: CarSliderProps) {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [showComparison, setShowComparison] = useState(false);

  // Simple slider scrolling action
  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = 340; // width + gap
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      className="py-16 px-6 lg:px-12 bg-[#0A0A0A] border-t border-white/5 relative z-10"
      id="fahrzeuge"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-[1px] bg-sky-400"></span>
              <span className="font-mono text-[9px] uppercase text-sky-400 tracking-widest">
                UNSERE FAHRZEUGE
              </span>
            </div>
            <h2 className="font-display font-light text-3xl sm:text-4xl text-white tracking-tight">
              ELEKTRISCH. FÜR EINE NEUE ÄRA.
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowComparison(!showComparison)}
              className="flex items-center gap-1.5 text-[10px] font-display font-semibold text-sky-400 hover:text-white uppercase tracking-widest border border-sky-400/20 bg-sky-400/5 hover:bg-sky-400/15 py-2.5 px-4 rounded-full transition-all cursor-pointer"
              id="compare-models-toggle-btn"
            >
              <Info className="w-3.5 h-3.5" />
              <span>{showComparison ? 'Modelle Schließen' : 'Modelle Vergleichen'}</span>
            </button>

            {/* Carousel navigation controls styled exactly as in the image */}
            <div className="flex gap-2">
              <button 
                onClick={() => scroll('left')}
                className="w-10 h-10 border border-white/10 hover:border-white/30 hover:bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
                title="Zurück"
                id="fleet-slider-left-btn"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-10 h-10 border border-white/10 hover:border-white/30 hover:bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
                title="Weiter"
                id="fleet-slider-right-btn"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Comparative Matrix View */}
        {showComparison && (
          <div className="glass-card rounded-2xl p-6 md:p-8 border border-white/10 mb-10 overflow-x-auto shadow-2xl animate-fade-in">
            <h3 className="font-display font-medium text-lg text-white mb-6 uppercase tracking-wider flex items-center gap-2">
              <span className="p-1 bg-sky-400/15 text-sky-400 rounded-full text-xs">🛠️</span>
              <span>VERGLEICHSMATRIX: ID. FAHRZEUG-LINEUP</span>
            </h3>

            <table className="w-full text-left font-sans text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-mono text-[10px] tracking-widest uppercase">
                  <th className="py-3 px-4">Modell</th>
                  <th className="py-3 px-4">Reichweite (WLTP)</th>
                  <th className="py-3 px-4">Leistung (kW/PS)</th>
                  <th className="py-3 px-4">Batterie Netto</th>
                  <th className="py-3 px-4">Beschleunigung (0-100)</th>
                  <th className="py-3 px-4">Verfügbarkeit</th>
                  <th className="py-3 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {CAR_DATA.map((car) => (
                  <tr key={car.id} className="hover:bg-white/2 transition-colors">
                    <td className="py-4 px-4 font-display font-medium text-sm text-white">{car.name}</td>
                    <td className="py-4 px-4 text-sky-300 font-mono font-medium">{car.specs.range}</td>
                    <td className="py-4 px-4 text-gray-300">{car.specs.power}</td>
                    <td className="py-4 px-4 text-gray-300">{car.specs.battery}</td>
                    <td className="py-4 px-4 text-gray-300">{car.specs.acceleration}</td>
                    <td className="py-4 px-4"><span className="px-2.5 py-1 rounded bg-sky-500/10 text-sky-400 text-[9px] font-mono">{car.releaseYear}</span></td>
                    <td className="py-4 px-4 text-right">
                      <button 
                        onClick={() => onSelectCar(car)}
                        className="text-sky-400 hover:text-white font-semibold flex items-center gap-1 ml-auto cursor-pointer font-display text-[10px] uppercase tracking-widest"
                      >
                        Wählen &rarr;
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Multi-Card Horizon Slider Grid */}
        <div 
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory scroll-smooth"
          id="fleet-slider-container"
        >
          {CAR_DATA.map((car) => (
            <div 
              key={car.id}
              onClick={() => onSelectCar(car)}
              className="flex-shrink-0 w-[280px] sm:w-[325px] glass-card border border-white/6 hover:border-white/20 rounded-xl p-5 cursor-pointer group snap-start transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image segment with hover zoom scale */}
              <div className="w-full h-[180px] overflow-hidden rounded-lg bg-black/40 relative">
                {car.imageUrl ? (
                  <img 
                    src={car.imageUrl} 
                    alt={car.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 object-center"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                    <span className="text-[10px] text-gray-500 select-none">ID Graphic Placeholder</span>
                  </div>
                )}
                
                {/* Float tag */}
                <span className="absolute top-3 left-3 bg-[#0a0b0d]/80 backdrop-blur-md text-[9px] font-mono font-medium text-sky-300 border border-white/15 px-2.5 py-1 rounded">
                  {car.releaseYear}
                </span>
                
                {/* Dark vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Text specifications and metadata */}
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <h4 className="font-display font-medium text-lg text-white leading-none">
                    {car.name}
                  </h4>
                  <p className="font-sans text-[11px] text-gray-400 mt-1.5 uppercase tracking-wide">
                    {car.tagline}
                  </p>
                </div>
                
                {/* Arrow indicator */}
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:bg-sky-500 group-hover:text-white group-hover:border-sky-500 transition-all duration-300">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>

              {/* Secondary Specs Row preview in card */}
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
                <span className="flex items-center gap-1 text-sky-400 bg-sky-500/5 px-2 py-0.5 rounded">
                  <Gauge className="w-3.5 h-3.5" />
                  <span>{car.specs.range.split(' ')[0]} {car.specs.range.split(' ')[1]} km</span>
                </span>
                <span>{car.specs.acceleration.split(' ')[0]} Sek</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Bottom Line link to compare vehicles */}
        <div className="mt-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-6">
          <p className="font-sans text-xs text-gray-400">
            Erfahre mehr über die voll vernetzte ID. Generation mit bidirektionalem Laden, Over-the-Air Updates und intelligentem Batteriemanagement.
          </p>
          <button 
            onClick={() => handleScrollTo('#nachhaltigkeit')} 
            className="flex items-center gap-1.5 text-[10px] font-display font-semibold text-sky-400 hover:text-white uppercase tracking-widest transition-colors cursor-pointer"
            id="all-models-details-btn"
          >
            <span>Nachhaltigkeit & Produktion betrachten</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}

const handleScrollTo = (selector: string) => {
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
