/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Leaf, Award, Recycle, ShieldCheck, ChevronDown, Check } from 'lucide-react';

export default function ImpactSection() {
  const [activeStat, setActiveStat] = useState<number | null>(null);

  const statDetails = [
    {
      index: 0,
      title: '-40% CO₂ Reduktion',
      badge: 'Bis 25.04.2030',
      description: 'Verringerung des CO₂-Fußabdrucks pro Fahrzeug über den gesamten Lebenszyklus um mindestens 40% im Vergleich zu 2018.',
      actions: [
        'Ausschließliche Verwendung von grünem Strom in der Produktion',
        'Dekarbonisierung der Stahl- und Aluminium-Lieferketten',
        'Optimierung des Logistiknetzwerks zur Verringerung des Transit-CO₂'
      ]
    },
    {
      index: 1,
      title: '100% Elektrisch in Europa',
      badge: 'Bis Ende 2033',
      description: 'Vollständige Umstellung der Neuwagen-Flotte der Marke Volkswagen in Europa auf emissionsfreie Batterie-Elektromobilität (BEV).',
      actions: [
        'Einstellung der Produktion klassischer Verbrennungsmotoren',
        'Ausbau von Giga-Zellfabriken in Europa mit PowerCo',
        'Erhöhung des BEV-Verkaufsanteils auf über 80% bis 2030'
      ]
    },
    {
      index: 2,
      title: '100% Nachhaltige Materialien',
      badge: 'Bis 15.01.2050',
      description: 'Vollständige Schließung von Materialkreisläufen. Nutzung von recycelten Kunststoffen, Metallen und bio-basierten Stoffen im Interieur und Exterieur.',
      actions: [
        'Einsatz von Seaqual®-Garn (recycelte Ozean-Abfälle) in Sitzbezügen',
        '95-prozentige Recyclingfähigkeit des Traktionsakkus',
        'Verzicht auf tierische Lederkomponenten im Innenraum'
      ]
    }
  ];

  return (
    <section 
      className="py-16 px-6 lg:px-12 bg-[#0A0A0A]/70 border-t border-white/5 relative z-10"
      id="nachhaltigkeit"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Forest Lake Pristine Image Segment */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative group overflow-hidden rounded-2xl border border-white/10 shadow-2xl h-[320px] lg:h-[420px]">
              
              {/* Pristine high-contrast pine forest lake visual fitting the reference exactly */}
              <img 
                src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1000&auto=format&fit=crop" 
                alt="Volkswagen nature ecosystem sustainability" 
                className="w-full h-full object-cover select-none transition-transform duration-[6000ms] group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              
              {/* Dark vignette blending boundaries */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              
              {/* Left Bottom Teaser Overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="font-mono text-[9px] text-[#99f6e4] tracking-widest uppercase bg-emerald-950/80 backdrop-blur-md px-3 py-1 border border-emerald-500/20 rounded">
                  NATURSCHUTZ-PIONIER Projekt
                </span>
                <p className="font-display text-white text-md mt-2 font-medium">
                  Rund um unsere Produktionswerke sichern wir intakte Biotope und forstliche Mischbestände.
                </p>
              </div>

            </div>
          </div>

          {/* Right Column: Title + Interactive Stats */}
          <div className="lg:col-span-7 flex flex-col items-start gap-8">
            
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-[1px] bg-emerald-400"></span>
                <span className="font-mono text-[9px] uppercase text-emerald-400 tracking-widest">
                  UNSER IMPACT
                </span>
              </div>
              <h2 className="font-display font-light text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                GEMEINSAM NACH VORN
              </h2>
              <p className="font-sans text-xs text-gray-400 mt-4 leading-relaxed max-w-xl">
                Wir reduzieren nicht nur direktes CO₂ im Fahrbetrieb, sondern investieren massiv in erneuerbare Energielieferungen sowie modernste Kreislaufwirtschaften, um den ökologischen Fußabdruck unserer Lieferketten vollständig zu dekarbonisieren.
              </p>
            </div>

            {/* Three key circular metrics styled to reference image layout */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
              
              {/* Metric 1 */}
              <div 
                onClick={() => setActiveStat(activeStat === 0 ? null : 0)}
                className={`glass-card rounded-xl p-5 border cursor-pointer select-none transition-all hover:border-[#2dd4bf]/40 ${activeStat === 0 ? 'border-emerald-500/30 bg-emerald-950/10' : 'border-white/5'}`}
              >
                <div className="relative flex items-center justify-center w-14 h-14 bg-emerald-500/10 rounded-full border border-emerald-500/25 mb-4">
                  <Leaf className="w-6 h-6 text-emerald-400" />
                  <div className="absolute inset-0 rounded-full border-2 border-emerald-400/30 border-t-emerald-400 animate-spin-slow"></div>
                </div>
                <h4 className="font-display text-2xl font-bold text-white leading-none">-40%</h4>
                <p className="font-mono text-[9px] text-gray-400 uppercase tracking-widest mt-2">
                  CO₂ Reduktion bis 2030 (vs. 2018)
                </p>
                <span className="text-[8px] text-emerald-400 font-semibold mt-4 block">Details anzeigen &darr;</span>
              </div>

              {/* Metric 2 */}
              <div 
                onClick={() => setActiveStat(activeStat === 1 ? null : 1)}
                className={`glass-card rounded-xl p-5 border cursor-pointer select-none transition-all hover:border-[#2dd4bf]/40 ${activeStat === 1 ? 'border-emerald-500/30 bg-emerald-950/10' : 'border-white/5'}`}
              >
                <div className="relative flex items-center justify-center w-14 h-14 bg-emerald-500/10 rounded-full border border-emerald-500/25 mb-4">
                  <Award className="w-6 h-6 text-emerald-400" />
                  <div className="absolute inset-0 rounded-full border-2 border-emerald-400/20 border-t-emerald-400/80 animate-spin-slow"></div>
                </div>
                <h4 className="font-display text-2xl font-bold text-white leading-none">100%</h4>
                <p className="font-mono text-[9px] text-gray-400 uppercase tracking-widest mt-2">
                  Elektrisch in Europa bis 2033
                </p>
                <span className="text-[8px] text-emerald-400 font-semibold mt-4 block">Details anzeigen &darr;</span>
              </div>

              {/* Metric 3 */}
              <div 
                onClick={() => setActiveStat(activeStat === 2 ? null : 2)}
                className={`glass-card rounded-xl p-5 border cursor-pointer select-none transition-all hover:border-[#2dd4bf]/40 ${activeStat === 2 ? 'border-emerald-500/30 bg-emerald-950/10' : 'border-white/5'}`}
              >
                <div className="relative flex items-center justify-center w-14 h-14 bg-emerald-500/10 rounded-full border border-emerald-500/25 mb-4">
                  <Recycle className="w-6 h-6 text-emerald-400" />
                  <div className="absolute inset-1 rounded-full border-2 border-emerald-400/25"></div>
                </div>
                <h4 className="font-display text-2xl font-bold text-white leading-none">100%</h4>
                <p className="font-mono text-[9px] text-gray-400 uppercase tracking-widest mt-2">
                  Nachhaltige Materialien bis 2050
                </p>
                <span className="text-[8px] text-emerald-400 font-semibold mt-4 block">Details anzeigen &darr;</span>
              </div>

            </div>

            {/* Expanded Detailed view panel when user clicks on any metric */}
            {activeStat !== null && (
              <div className="w-full glass-card border border-emerald-500/20 bg-emerald-950/5 rounded-xl p-6 mt-2 animate-fade-in text-xs leading-relaxed text-gray-300">
                <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-3">
                  <h4 className="font-display font-medium text-white uppercase tracking-wider text-sm flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>{statDetails[activeStat].title}</span>
                  </h4>
                  <span className="font-mono text-[9px] bg-emerald-400/10 px-2.5 py-0.5 rounded text-emerald-400">{statDetails[activeStat].badge}</span>
                </div>
                
                <p>{statDetails[activeStat].description}</p>
                
                <div className="mt-4 flex flex-col gap-1.5">
                  <span className="text-[9px] font-mono text-gray-400 tracking-wider">UNSERE MAßNAHMEN IM DETAIL</span>
                  {statDetails[activeStat].actions.map((act, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-300 font-sans">
                      <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
