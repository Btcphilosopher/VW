/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface FooterProps {
  onOpenWeb3: () => void;
  onOpenShop: () => void;
}

export default function Footer({ onOpenWeb3, onOpenShop }: FooterProps) {
  const handleScrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-slate-950/90 border-t border-white/5 py-12 px-6 lg:px-12 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-[11px] font-display font-medium tracking-widest text-gray-500">
        
        {/* Left Side: Logo and links */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            {/* VW SVG Icon logo */}
            <svg 
              className="w-10 h-10 text-gray-400 group-hover:text-white transition-colors duration-400" 
              viewBox="0 0 100 100" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5"
            >
              <circle cx="50" cy="50" r="45" strokeWidth="2.5" />
              <path d="M26 31 L44 80 L50 63 L56 80 L74 31" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M32 31 L47 70 L50 61 L53 70 L68 31" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M38 31 L50 60 L62 31" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-display text-xs font-semibold tracking-widest text-gray-400 group-hover:text-white transition-colors">
              VOLKSWAGEN
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-gray-500 font-sans text-xs">
            <span>|</span>
            <button 
              onClick={() => handleScrollTo('#fahrzeuge')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Fahrzeuge
            </button>
            <span>&bull;</span>
            <button 
              onClick={onOpenWeb3} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Web 3.0
            </button>
            <span>&bull;</span>
            <button 
              onClick={onOpenShop} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Shop Suite
            </button>
          </div>
        </div>

        {/* Center links: KARRIERE, PRESSE, INVESTOREN, RECHTLICHES, KONTAKT */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-gray-400">
          <a href="https://www.volkswagenag.com/de/careers.html" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" id="footer-career">
            KARRIERE
          </a>
          <a href="https://www.volkswagen-newsroom.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" id="footer-press">
            PRESSE
          </a>
          <a href="https://www.volkswagenag.com/de/investor-relations.html" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" id="footer-investors">
            INVESTOREN
          </a>
          <a href="https://www.volkswagen.de/de/rechtliches.html" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" id="footer-legal">
            RECHTLICHES
          </a>
          <a href="https://www.volkswagen.de/de/kontakt.html" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" id="footer-contact">
            KONTAKT
          </a>
        </div>

        {/* Right side: Copyright info */}
        <div className="text-gray-600 text-[10px] font-mono text-center md:text-right">
          <p>© Volkswagen 2026</p>
          <p className="text-[8px] text-gray-800 mt-1">Sicherer Node: tom@ahyx.org</p>
        </div>

      </div>
    </footer>
  );
}
