/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { CAR_DATA } from '../data.ts';
import { Car } from '../types.ts';

interface HeroSectionProps {
  onSelectCar: (car: Car) => void;
  onOpenWeb3: () => void;
}

export default function HeroSection({ onSelectCar, onOpenWeb3 }: HeroSectionProps) {
  // Let's make a real 5-slide dynamic switcher representing the "01 / 05" in the image!
  const heroSlides = [
    {
      index: '01',
      title: 'ZUKUNFT IST FÜR ALLE GEMACHT',
      subtitle: 'Wir denken Mobilität neu – nachhaltig, intelligent und für eine bessere Welt.',
      buttonText: 'UNSERE VISION 2030',
      actionType: 'scroll-technologie',
      carId: 'id-aero',
      highlightTitle: 'ID. AERO',
      highlightTagline: 'Elektro. Intelligent. Inspirierend.',
      bgGradient: 'from-[#0A0A0A] via-slate-900/40 to-[#0A0A0A]',
      carObj: CAR_DATA.find(c => c.id === 'id-aero')
    },
    {
      index: '02',
      title: 'MOBILITÄT FÜR JEDEN ERREICHBAR',
      subtitle: 'Der ID. 2all beweist, dass Zukunftstechnologie kein Luxusgut sein muss.',
      buttonText: 'MEHR ZUM ID. 2all',
      actionType: 'car-detail',
      carId: 'id-2all',
      highlightTitle: 'ID. 2all',
      highlightTagline: 'Das E-Auto für Millionen. Ab 2026.',
      bgGradient: 'from-[#0A0A0A] via-indigo-950/30 to-[#0A0A0A]',
      carObj: CAR_DATA.find(c => c.id === 'id-2all')
    },
    {
      index: '03',
      title: 'DER VOLLELEKTRISCHE KULT-BUS',
      subtitle: 'Der originale VW Bulli, adaptiert für das emissionsfreie digitale Zeitalter.',
      buttonText: 'MEHR ZUM ID. BUZZ',
      actionType: 'car-detail',
      carId: 'id-buzz',
      highlightTitle: 'ID. BUZZ',
      highlightTagline: 'Der Kult-Bus für Beruf & Familie.',
      bgGradient: 'from-[#0A0A0A] via-slate-900/40 to-[#0A0A0A]',
      carObj: CAR_DATA.find(c => c.id === 'id-buzz')
    },
    {
      index: '04',
      title: 'SPORTLICHKEIT IM NEUEN FORMAT',
      subtitle: 'Emotion trifft Elektrifizierung: Das legendäre GTI-Gefühl geht emissionsfrei in Führung.',
      buttonText: 'PROTOTYP INSPIZIEREN',
      actionType: 'car-detail',
      carId: 'id-gti',
      highlightTitle: 'ID. GTI Concept',
      highlightTagline: 'Die Sportlegende wird elektrisch.',
      bgGradient: 'from-[#0A0A0A] via-slate-900/40 to-[#0A0A0A]',
      carObj: CAR_DATA.find(c => c.id === 'id-gti')
    },
    {
      index: '05',
      title: 'DIGITAL. DEZENTRAL. DU.',
      subtitle: 'Die Verschmelzung von Hardware und Software schafft ein offenes, lohnendes Web 3.0 Ökosystem.',
      buttonText: 'ECOSYSTEM BETRETEN',
      actionType: 'open-web3',
      carId: null,
      highlightTitle: 'Web 3.0 Portal',
      highlightTagline: 'Datenhoheit & Krypto-Leistungen.',
      bgGradient: 'from-[#0A0A0A] via-indigo-950/40 to-[#0A0A0A]'
    }
  ];

  // We can track current active slide
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const currentSlide = heroSlides[activeSlideIndex];

  const nextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handlePrimaryAction = () => {
    if (currentSlide.actionType === 'scroll-technologie') {
      const element = document.querySelector('#technologie');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    } else if (currentSlide.actionType === 'car-detail' && currentSlide.carObj) {
      onSelectCar(currentSlide.carObj);
    } else if (currentSlide.actionType === 'open-web3') {
      onOpenWeb3();
    }
  };

  const handleHighlightClick = () => {
    if (currentSlide.carObj) {
      onSelectCar(currentSlide.carObj);
    } else {
      onOpenWeb3();
    }
  };

  return (
    <section 
      className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden px-6 lg:px-12 py-10"
      id="hero-section"
    >
      {/* Background Graphic elements mimicking the image's layout */}
      <div className={`absolute inset-0 bg-gradient-to-b ${currentSlide.bgGradient} transition-colors duration-1000 -z-20`} />
      
      {/* Dynamic image based on active slide */}
      <div className="absolute inset-0 w-full h-full -z-10 bg-[#0A0A0A]/40">
        {currentSlide.carObj && currentSlide.carObj.imageUrl ? (
          <img 
            src={currentSlide.carObj.imageUrl} 
            alt={currentSlide.title} 
            className="w-full h-full object-cover object-center scale-105 select-none animate-pulse-slow object-top opacity-60 lg:opacity-75"
            referrerPolicy="no-referrer"
          />
        ) : (
          /* Abstract digital futuristic portal fallback background */
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-indigo-900/30 via-[#121212] to-[#0A0A0A] opacity-80" />
        )}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0A0A0A] to-transparent" />
      </div>

      {/* Top Slider Track Meta lines (Left aligned "01" vertical chain seen in the reference) */}
      <div className="hidden lg:flex absolute left-12 top-1/4 flex-col items-center gap-6 z-10">
        <span className="font-mono text-[10px] uppercase text-gray-400 tracking-widest rotate-270 mb-4 select-none">
          {currentSlide.index}
        </span>
        <div className="w-[1px] h-32 bg-white/10 relative">
          <div 
            className="absolute left-0 w-[1px] bg-cyber-blue transition-all duration-500" 
            style={{ 
              top: `${(activeSlideIndex / (heroSlides.length - 1)) * 100}%`,
              height: '30px'
            }}
          />
        </div>
        <span className="font-mono text-[10px] text-gray-500 tracking-widest mt-4">
          05
        </span>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 my-auto items-center pt-8">
        
        {/* Left Headline Column */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 lg:pl-12">
          
          <div className="flex items-center gap-2">
            <span className="w-6 h-[1px] bg-cyber-blue"></span>
            <span className="font-mono text-[10px] uppercase text-cyber-blue tracking-widest">
              {currentSlide.index} — VISION
            </span>
          </div>

          <h1 className="font-display font-light text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-white">
            {currentSlide.title}
          </h1>

          <p className="font-sans text-gray-300 text-sm sm:text-base leading-relaxed max-w-lg">
            {currentSlide.subtitle}
          </p>

          <button 
            onClick={handlePrimaryAction}
            className="group flex items-center gap-3 border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 text-xs font-display font-semibold tracking-widest text-white px-8 py-4.5 rounded-full transition-all duration-300 mt-4 cursor-pointer"
            id={`hero-action-${currentSlide.index}`}
          >
            <span>{currentSlide.buttonText}</span>
            <ArrowRight className="w-4 h-4 text-cyber-blue transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        </div>

        {/* Right Highlight Teaser Card (matches exact target image UI block) */}
        <div className="lg:col-span-5 flex flex-col items-end justify-center w-full">
          <div className="w-full max-w-sm glass-card border border-white/10 p-6 sm:p-8 rounded-xl relative overflow-hidden shadow-2xl transition-all duration-500 hover:border-white/25">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-blue/5 rounded-full blur-3xl" />
            
            <span className="font-mono text-[9px] text-cyber-blue tracking-widest uppercase">ID. MOBILITY SHOWCASE</span>
            <h3 className="font-display text-2xl font-normal text-white mt-1">
              {currentSlide.highlightTitle}
            </h3>
            
            <p className="font-sans text-xs text-gray-400 mt-2 leading-relaxed">
              {currentSlide.highlightTagline}
            </p>

            <button 
              onClick={handleHighlightClick}
              className="mt-6 flex items-center gap-1.5 text-[10px] font-display font-semibold text-cyber-blue hover:text-white uppercase tracking-widest transition-colors cursor-pointer"
              id={`hero-detail-${currentSlide.index}`}
            >
              <span>Mehr erfahren</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Slider Navigation Selector Controls */}
            <div className="flex items-center justify-between mt-8 pt-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-white">
                  {currentSlide.index}
                </span>
                <span className="text-[10px] text-gray-500">/</span>
                <span className="font-mono text-xs text-gray-500">05</span>
              </div>

              {/* Arrow controls */}
              <div className="flex gap-2">
                <button 
                  onClick={prevSlide}
                  className="w-10 h-10 border border-white/10 hover:border-white/30 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all bg-white/2 cursor-pointer"
                  title="Zurück"
                  id="hero-slide-prev"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="w-10 h-10 border border-white/10 hover:border-white/30 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all bg-white/2 cursor-pointer"
                  title="Weiter"
                  id="hero-slide-next"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Central Scroll down mouse indicator */}
      <div 
        onClick={() => document.getElementById('technologie')?.scrollIntoView({ behavior: 'smooth' })}
        className="mx-auto flex flex-col items-center gap-2 cursor-pointer pb-2 group"
        id="scroll-indicator"
      >
        <div className="w-5 h-8 border-2 border-gray-500 group-hover:border-cyber-blue rounded-full flex items-start justify-center p-1 transition-colors duration-300">
          <div className="w-1.5 h-2.5 bg-gray-400 group-hover:bg-cyber-blue rounded-full animate-bounce" />
        </div>
      </div>

    </section>
  );
}

import { useState } from 'react';
