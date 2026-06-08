/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { X, CheckCircle, ShieldAlert, Sparkles, Compass, Timer, Zap, HelpCircle } from 'lucide-react';
import { Car } from '../types.ts';

interface CarDetailModalProps {
  car: Car | null;
  onClose: () => void;
}

export default function CarDetailModal({ car, onClose }: CarDetailModalProps) {
  const [paintColor, setPaintColor] = useState<'silver' | 'white' | 'dark' | 'gold'>('silver');
  const [testDriveBooked, setTestDriveBooked] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('2026-06-15');
  const [scheduleLocation, setScheduleLocation] = useState('Volkswagen ID Store Berlin');

  if (!car) return null;

  // Render a nice styling wrapper based on selected custom car coloring
  const getGlowStyle = () => {
    switch(paintColor) {
      case 'silver': return 'from-[#38bdf8]/20 shadow-[0_0_50px_rgba(56,189,248,0.15)]';
      case 'white': return 'from-[#f1f5f9]/15 shadow-[0_0_50px_rgba(241,245,249,0.12)]';
      case 'dark': return 'from-[#1e293b]/30 shadow-[0_0_50px_rgba(30,41,59,0.1)]';
      case 'gold': return 'from-[#f59e0b]/20 shadow-[0_0_50px_rgba(245,158,11,0.15)]';
    }
  };

  const handleBookDrive = (e: FormEvent) => {
    e.preventDefault();
    setTestDriveBooked(true);
  };

  return (
    <div className="fixed inset-0 z-55 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div 
        className="relative w-full max-w-5xl bg-[#0a0b0d] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row max-h-[92vh]"
        id="car-detail-modal"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-white hover:bg-white/5 p-1 rounded-full z-50 cursor-pointer"
          id="close-car-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left column: Car Visual, color selector */}
        <div className={`lg:w-1/2 bg-gradient-to-b ${getGlowStyle()} to-[#0A0A0A] p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/5`}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="p-1 px-2.5 bg-sky-500/15 text-sky-400 font-mono text-[9px] rounded-full uppercase tracking-wider">
                ID. BAUREIHE
              </span>
              <span className="text-gray-500 text-[10px] font-mono">{car.releaseYear}</span>
            </div>

            <h3 className="font-display text-3xl font-light text-white leading-none">
              {car.name}
            </h3>
            <p className="font-sans text-xs text-sky-300 uppercase tracking-widest mt-2">{car.tagline}</p>
          </div>

          {/* Large dynamic image displaying selected paint color backdrop styling */}
          <div className="my-8 relative flex items-center justify-center min-h-[220px]">
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/30 pointer-events-none" />
            
            {car.imageUrl ? (
              <img 
                src={car.imageUrl} 
                alt={car.name} 
                className="w-full max-h-[220px] object-contain rounded-lg relative z-10 transition-transform duration-500 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-44 bg-slate-900 rounded-lg flex items-center justify-center">
                <span className="font-mono text-[10px] text-gray-500 uppercase">3D Render offline</span>
              </div>
            )}

            {/* Glossy Paint reflection indicator */}
            <div className="absolute bottom-2 right-2 flex items-center gap-1.5 bg-black/60 rounded-full py-1 px-3 border border-white/10 text-[9px] font-mono text-gray-300 z-20">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse"></span>
              <span>Glossy Metallic Finish</span>
            </div>
          </div>

          {/* Interactive Car Color Picker (Paint selector) */}
          <div className="flex flex-col gap-2">
            <span className="text-[9px] text-gray-400 font-mono uppercase tracking-widest">METALLIC ORIGINAL LACKIERUNG</span>
            <div className="flex gap-3">
              {[
                { key: 'silver', bg: 'bg-slate-400', label: 'Cyber Silver' },
                { key: 'white', bg: 'bg-white', label: 'Glacier White' },
                { key: 'dark', bg: 'bg-slate-800', label: 'Deep Onyx' },
                { key: 'gold', bg: 'bg-amber-500', label: 'Electric Gold' },
              ].map((color) => (
                <button
                  key={color.key}
                  onClick={() => setPaintColor(color.key as any)}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${paintColor === color.key ? 'border-sky-400 scale-110 shadow-lg' : 'border-white/10 hover:border-white/30'}`}
                  title={color.label}
                  id={`paint-picker-${color.key}`}
                >
                  <span className={`w-5 h-5 rounded-full ${color.bg}`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Technical specs, highlights and mock booking form */}
        <div className="flex-1 p-8 overflow-y-auto flex flex-col justify-between max-h-[480px] lg:max-h-[92vh]">
          <div>
            <h4 className="font-display font-medium text-lg text-white mb-4 pb-2 border-b border-white/5">Technische Spezifikationen</h4>
            
            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/3 rounded-lg p-3 border border-white/5">
                <span className="text-[9px] text-gray-400 font-mono uppercase">Reichweite</span>
                <p className="font-display text-sm font-semibold text-white mt-1 flex items-center gap-1">
                  <Compass className="w-4 h-4 text-sky-400" />
                  <span>{car.specs.range}</span>
                </p>
              </div>

              <div className="bg-white/3 rounded-lg p-3 border border-white/5">
                <span className="text-[9px] text-gray-400 font-mono uppercase">Ladeklasse & Batterie</span>
                <p className="font-display text-sm font-semibold text-white mt-1 flex items-center gap-1">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  <span>{car.specs.battery}</span>
                </p>
              </div>

              <div className="bg-white/3 rounded-lg p-3 border border-white/5">
                <span className="text-[9px] text-gray-400 font-mono uppercase">Systemleistung</span>
                <p className="font-display text-sm font-semibold text-white mt-1">
                  {car.specs.power}
                </p>
              </div>

              <div className="bg-white/3 rounded-lg p-3 border border-white/5">
                <span className="text-[9px] text-gray-400 font-mono uppercase">Beschleunigung</span>
                <p className="font-display text-sm font-semibold text-white mt-1 flex items-center gap-1">
                  <Timer className="w-4 h-4 text-[#f59e0b]" />
                  <span>{car.specs.acceleration}</span>
                </p>
              </div>
            </div>

            <p className="font-sans text-xs text-gray-400 mt-5 leading-relaxed">
              {car.description}
            </p>

            {/* Highlights List */}
            <div className="mt-6">
              <h5 className="font-mono text-[10px] text-sky-400 tracking-widest uppercase mb-2">ZUKUNFTS-HIGHLIGHTS</h5>
              <ul className="flex flex-col gap-1.5">
                {car.highlights.map((hil, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-300">
                    <span className="text-emerald-400 text-sm mt-0.5">&bull;</span>
                    <span>{hil}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Simulated Reservation / Book Test Drive */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <h5 className="font-display font-medium text-xs text-white uppercase tracking-wider mb-4">Virtuelle Probefahrt reservieren</h5>
              
              {testDriveBooked ? (
                <div className="bg-emerald-900/10 border border-emerald-500/20 text-emerald-300 text-xs p-4 rounded-xl flex items-start gap-3 animate-fade-in">
                  <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h6 className="font-semibold text-white">Probefahrt erfolgreich reserviert!</h6>
                    <p className="text-gray-400 text-[11px] mt-1">
                      Eine Bestätigung wurde an <strong className="text-white">tom@ahyx.org</strong> gesendet. Unser Team kontaktiert dich in Kürze.
                    </p>
                    <div className="mt-3 flex gap-4 text-[10px] text-gray-400">
                      <span>Termin: {scheduleDate}</span>
                      <span>Händler: {scheduleLocation}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookDrive} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] text-gray-400 font-mono uppercase">Gewünschtes Datum</label>
                      <input 
                        type="date" 
                        value={scheduleDate} 
                        onChange={(e) => setScheduleDate(e.target.value)}
                        className="bg-white/3 border border-white/10 focus:border-sky-400 outline-none rounded p-2 text-xs text-white text-gray-300" 
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] text-gray-400 font-mono uppercase">Showroom Standort</label>
                      <select 
                        value={scheduleLocation}
                        onChange={(e) => setScheduleLocation(e.target.value)}
                        className="bg-[#0A0A0A] border border-white/10 focus:border-sky-400 outline-none rounded p-2 text-xs text-white"
                      >
                        <option value="Volkswagen ID Store Berlin">Volkswagen ID Store Berlin</option>
                        <option value="Volkswagen Future Center Hamburg">Volkswagen Future Center Hamburg</option>
                        <option value="ID Center München">ID. Center München</option>
                        <option value="Volkswagen Digital Labs Leipzig">Volkswagen Labs Leipzig</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-white/2 border border-white/5 rounded p-2 text-[10px] text-gray-500 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span>Kontakt-E-Mail: <span className="text-gray-300">tom@ahyx.org</span> (Wird automatisch übertragen)</span>
                  </div>

                  <button 
                    type="submit"
                    className="w-full text-center bg-sky-500 hover:bg-sky-400 text-white font-display text-[10px] font-semibold tracking-widest py-3 rounded uppercase transition-colors shadow-lg cursor-pointer"
                    id="submit-test-drive-btn"
                  >
                    Kostenlose Reservierung bestätigen
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-8 flex justify-end gap-3 border-t border-white/5 pt-5">
            <button 
              onClick={onClose}
              className="bg-white/5 hover:bg-white/10 text-white font-display text-[10px] font-semibold tracking-wider py-2.5 px-6 rounded-full uppercase cursor-pointer"
            >
              Fenster Schließen
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
