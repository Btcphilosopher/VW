/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, Leaf, Shield, Smartphone, Zap, CheckCircle2 } from 'lucide-react';

interface BentoCardsProps {
  onOpenWeb3: () => void;
  onScrollToImpact: () => void;
}

export default function BentoCards({ onOpenWeb3, onScrollToImpact }: BentoCardsProps) {
  // Column 1: Software Node Grid canvas simulation
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeNodesCount, setActiveNodesCount] = useState(25);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
    }> = [];

    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 2 + 1,
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint grid background
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.04)';
      ctx.lineWidth = 1;
      const step = 20;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw particle nodes
      ctx.fillStyle = 'rgba(99, 102, 241, 0.7)';
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        // Connect particles within proximity
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 70) {
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.4 * (1 - dist / 70)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Column 3 interactive mobile phone screen simulator
  const [mobileLocked, setMobileLocked] = useState(true);
  const [phoneBattery, setPhoneBattery] = useState(92);
  const [acOn, setAcOn] = useState(false);

  const toggleMobileLock = () => {
    setMobileLocked(!mobileLocked);
  };

  const toggleAc = () => {
    setAcOn(!acOn);
  };

  return (
    <section 
      className="py-16 px-6 lg:px-12 bg-[#0A0A0A]/40 relative z-10"
      id="technologie"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Three Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Volkswagen in 2030 - Software, die bewegt */}
          <div className="glass-card rounded-2xl border border-white/5 hover:border-indigo-500/20 duration-300 overflow-hidden flex flex-col justify-between group h-[520px]">
            <div className="p-8">
              <span className="font-mono text-[9px] text-indigo-400 uppercase tracking-widest block mb-1">VOLKSWAGEN IN 2030</span>
              <h3 className="font-display text-2xl font-light text-white leading-tight">
                SOFTWARE,<br />DIE BEWEGT
              </h3>
              <p className="font-sans text-xs text-gray-400 mt-4 leading-relaxed">
                Unsere Fahrzeuge werden durch Software definiert, kontinuierlich verbessert und immer auf dem neuesten Stand. Klicke auf das interaktive Graphenfeld unten, um die Node-Kapitalisierung zu erhöhen.
              </p>
            </div>

            {/* Interactive Canvas Graph Section */}
            <div className="relative flex-1 bg-black/40 border-y border-white/5 cursor-crosshair overflow-hidden min-h-[160px]">
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
              <div className="absolute bottom-4 left-6 flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-sky-400 animate-pulse"></span>
                <span className="font-mono text-[9px] text-sky-300 uppercase tracking-wider">
                  Live Neural Engine Graph: {activeNodesCount} ms Latency
                </span>
              </div>
            </div>

            <div className="p-8 pb-7">
              <button 
                onClick={onOpenWeb3}
                className="flex items-center gap-2 text-[10px] font-display font-semibold text-sky-400 hover:text-white uppercase tracking-widest transition-colors cursor-pointer"
                id="tech-learn-btn-1"
              >
                <span>Ecosystem erkunden</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Card 2: Nachhaltigkeit - 100% Verantwortung */}
          <div className="glass-card rounded-2xl border border-white/8 hover:border-green-500/20 duration-300 overflow-hidden flex flex-col justify-between group h-[520px]">
            <div className="p-8">
              <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-widest block mb-1">NACHHALTIGKEIT</span>
              <h3 className="font-display text-2xl font-light text-white leading-tight">
                100%<br />VERANTWORTUNG
              </h3>
              <p className="font-sans text-xs text-gray-400 mt-4 leading-relaxed">
                Wir arbeiten entlang der gesamten Wertschöpfungskette klimaneutral und ressourcenschonend. Das ist unsere Verpflichtung für künftige Generationen.
              </p>
            </div>

            {/* Premium organic leaf SVG graphic representation matching the reference exactly */}
            <div className="relative flex-1 flex items-center justify-center bg-black/10 min-h-[160px] overflow-hidden">
              <div className="absolute inset-x-0 -bottom-10 h-36 bg-emerald-900/10 blur-2xl rounded-full" />
              
              {/* Detailed aesthetic glowing background Grid overlayed by Leaf SVGs */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500 via-transparent to-transparent" />
              
              <svg 
                className="w-44 h-44 text-emerald-500/80 drop-shadow-[0_0_20px_rgba(16,185,129,0.3)] select-none animate-pulse-slow transition-transform hover:scale-110 duration-500"
                viewBox="0 0 200 200" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Modern styling line-art Leaf */}
                <path d="M100,165 C60,110 55,75 75,50 C95,25 100,20 100,20 C100,20 105,25 125,50 C145,75 140,110 100,165 Z" />
                <path d="M100,20 L100,165" strokeWidth="1" />
                <path d="M100,55 L80,35" strokeWidth="1" />
                <path d="M100,75 L120,55" strokeWidth="1" />
                <path d="M100,95 L72,70" strokeWidth="1" />
                <path d="M100,115 L128,90" strokeWidth="1" />
                <path d="M100,135 L76,115" strokeWidth="1" />
                <path d="M100,150 L124,130" strokeWidth="1" />
              </svg>
            </div>

            <div className="p-8 pb-7">
              <button 
                onClick={onScrollToImpact}
                className="flex items-center gap-2 text-[10px] font-display font-semibold text-emerald-400 hover:text-white uppercase tracking-widest transition-colors cursor-pointer"
                id="tech-learn-btn-2"
              >
                <span>Entdecke mehr</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Card 3: My VW 3.0 - Dein Ökosystem */}
          <div className="glass-card rounded-2xl border border-white/5 hover:border-indigo-500/20 duration-300 overflow-hidden flex flex-col justify-between group h-[520px]">
            <div className="p-8">
              <span className="font-mono text-[9px] text-indigo-400 uppercase tracking-widest block mb-1">MY VW 3.0</span>
              <h3 className="font-display text-2xl font-light text-white leading-tight">
                DEIN ÖKOSYSTEM
              </h3>
              <p className="font-sans text-xs text-gray-400 mt-4 leading-relaxed">
                Dein Volkswagen, deine Daten, deine Vorteile. Sicher. Transparent. In deiner Hand. Übernimm die volle Kontrolle in der mobilen App.
              </p>
            </div>

            {/* Smart mobile smartphone mockup layout */}
            <div className="relative flex-1 flex justify-center items-start min-h-[160px] overflow-hidden pt-2 px-10">
              <div className="w-[170px] h-[230px] bg-slate-900 rounded-t-2xl border-t border-x border-white/10 p-2 shadow-2xl relative transition-transform duration-500 group-hover:-translate-y-2">
                {/* Speaker indicator */}
                <div className="w-16 h-3 bg-slate-950 mx-auto rounded-full mb-3 border border-white/5 flex items-center justify-center">
                  <span className="block w-2 h-0.5 bg-gray-600 rounded"></span>
                </div>
                
                {/* Mobile Dashboard Contents */}
                <div className="text-white text-[9px] flex flex-col gap-2 font-display h-full">
                  <div className="flex justify-between items-center text-gray-400 font-mono text-[7px]">
                    <span>MY VW App</span>
                    <span>12:29</span>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-lg p-2 flex flex-col gap-1.5 backdrop-blur-sm">
                    <div className="flex justify-between items-center">
                       <span className="text-indigo-300 font-semibold uppercase text-[7px]">ID. AERO</span>
                      <Smartphone className="w-2.5 h-2.5 text-indigo-400" />
                    </div>
                    {/* Battery progress metric */}
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs font-bold leading-none">{phoneBattery}%</span>
                      <span className="text-[6px] text-gray-400">SOC</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-1">
                      <div className="bg-indigo-500 h-1 rounded-full" style={{ width: `${phoneBattery}%` }}></div>
                    </div>
                  </div>

                  {/* Remote Lock Button */}
                  <div className="grid grid-cols-2 gap-1 px-0.5">
                    <button 
                      onClick={toggleMobileLock}
                      className={`py-1 px-1 rounded flex flex-col items-center gap-0.5 transition-colors cursor-pointer ${mobileLocked ? 'bg-white/5 border border-white/10 text-gray-400' : 'bg-green-600/30 border border-green-500/20 text-green-300'}`}
                    >
                      <Shield className="w-3 h-3" />
                      <span className="text-[6px]">{mobileLocked ? 'Gesperrt' : 'Entriegelt'}</span>
                    </button>

                    <button 
                      onClick={toggleAc}
                      className={`py-1 px-1 rounded flex flex-col items-center gap-0.5 transition-colors cursor-pointer ${acOn ? 'bg-indigo-600/30 border border-indigo-500/20 text-indigo-300' : 'bg-white/5 border border-white/10 text-gray-400'}`}
                    >
                      <Zap className="w-3 h-3 text-indigo-400" />
                      <span className="text-[6px]">{acOn ? 'Klima AN' : 'Klima Aus'}</span>
                    </button>
                  </div>

                  {/* Token notification teaser */}
                  <div className="bg-indigo-950/40 border border-indigo-800/20 rounded p-1 text-[7px] text-indigo-300 flex items-center gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5 text-indigo-400" />
                    <span className="font-semibold block truncate">VWT Token + 2.4 erhalten</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 pb-7">
              <button 
                onClick={onOpenWeb3}
                className="flex items-center gap-2 text-[10px] font-display font-semibold text-indigo-400 hover:text-white uppercase tracking-widest transition-colors cursor-pointer"
                id="tech-learn-btn-3"
              >
                <span>Mehr erfahren</span>
                <ArrowUpRight className="w-4 h-4 text-indigo-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
