/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Globe, User, Menu, X, ChevronDown, UserCheck, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onOpenWeb3: () => void;
  onOpenShop: () => void;
  walletConnected: boolean;
  walletAddress: string | null;
  vwtBalance: number;
}

export default function Header({
  onOpenWeb3,
  onOpenShop,
  walletConnected,
  walletAddress,
  vwtBalance
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('DE');
  const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);

  // User details from runtime metadata
  const userEmail = "tom@ahyx.org";

  const handleScrollTo = (selector: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const selectLanguage = (lang: string) => {
    setCurrentLang(lang);
    setLangDropdownOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-slate-950/80 backdrop-blur-xl border-b border-white/5 transition-all duration-300 px-6 lg:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-3 cursor-pointer group"
            id="vw-brand-logo"
          >
            {/* Highly detailed custom SVG for modern Volkswagen Logo */}
            <svg 
              className="w-10 h-10 text-white transition-transform duration-500 group-hover:rotate-[360deg]" 
              viewBox="0 0 100 100" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5"
            >
              <circle cx="50" cy="50" r="45" strokeWidth="3" />
              {/* The Inner VW letter elements with exact precise alignments */}
              <path d="M26 31 L44 80 L50 63 L56 80 L74 31" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M32 31 L47 70 L50 61 L53 70 L68 31" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M38 31 L50 60 L62 31" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-display font-medium text-lg tracking-widest text-white group-hover:text-cyber-blue transition-colors duration-200">
              VOLKSWAGEN
            </span>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 font-display text-xs font-semibold tracking-widest text-gray-400">
            <button 
              onClick={() => handleScrollTo('#fahrzeuge')} 
              className="hover:text-white transition-colors cursor-pointer py-1 relative group"
              id="nav-fahrzeuge"
            >
              FAHRZEUGE
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyber-blue transition-all group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => handleScrollTo('#technologie')} 
              className="hover:text-white transition-colors cursor-pointer py-1 relative group"
              id="nav-technologie"
            >
              TECHNOLOGIE
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyber-blue transition-all group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => handleScrollTo('#nachhaltigkeit')} 
              className="hover:text-white transition-colors cursor-pointer py-1 relative group"
              id="nav-nachhaltigkeit"
            >
              NACHHALTIGKEIT
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyber-green transition-all group-hover:w-full"></span>
            </button>
            <button 
              onClick={onOpenWeb3} 
              className="hover:text-white transition-colors cursor-pointer py-1 relative group text-cyber-blue"
              id="nav-web3"
            >
              DIGITALE WELTEN
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyber-blue transition-all group-hover:w-full"></span>
            </button>
            <button 
              onClick={onOpenShop} 
              className="hover:text-white transition-colors cursor-pointer py-1 relative group"
              id="nav-shop"
            >
              SHOP
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#f59e0b] transition-all group-hover:w-full"></span>
            </button>
          </nav>

          {/* Right Controls */}
          <div className="hidden lg:flex items-center gap-6 text-xs font-semibold tracking-widest text-gray-300">
            {/* Language Selector */}
            <div className="relative">
              <button 
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 hover:text-white transition-colors uppercase cursor-pointer"
                id="language-selector-btn"
              >
                <Globe className="w-4 h-4 text-gray-400" />
                <span>{currentLang}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${langDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {langDropdownOpen && (
                <div className="absolute right-0 mt-3 w-32 glass-card rounded-lg overflow-hidden border border-white/10 z-55 shadow-2xl">
                  {['DE', 'EN', 'FR'].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => selectLanguage(lang)}
                      className={`w-full text-left px-4 py-2 hover:bg-white/10 text-[10px] tracking-wider transition-colors cursor-pointer ${currentLang === lang ? 'text-cyber-blue bg-white/5 font-bold' : 'text-gray-300'}`}
                    >
                      {lang === 'DE' ? 'Deutsch (DE)' : lang === 'EN' ? 'English (EN)' : 'Français (FR)'}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Account Info Button */}
            <button 
              onClick={() => setAccountDrawerOpen(true)}
              className="flex items-center gap-2 hover:text-white transition-colors border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full cursor-pointer group"
              id="account-details-btn"
            >
              {walletConnected ? (
                <UserCheck className="w-4 h-4 text-cyber-green" />
              ) : (
                <User className="w-4 h-4 text-gray-400 group-hover:text-cyber-blue" />
              )}
              <span>KONTO</span>
              {walletConnected && (
                <span className="animate-pulse flex h-2 w-2 rounded-full bg-cyber-green"></span>
              )}
            </button>
          </div>

          {/* Tablet & Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center gap-4">
            <button 
              onClick={() => setAccountDrawerOpen(true)}
              className="p-1 text-gray-300 hover:text-white cursor-pointer"
              id="mobile-account-btn"
            >
              <User className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 text-gray-300 hover:text-white cursor-pointer"
              id="mobile-hamburger-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-slate-950/98 backdrop-blur-2xl flex flex-col justify-center px-10 py-12 transition-all duration-300">
          <div className="flex flex-col gap-8 text-xl font-display font-medium tracking-widest">
            <button 
              onClick={() => handleScrollTo('#fahrzeuge')} 
              className="text-left py-2 hover:text-cyber-blue"
            >
              FAHRZEUGE
            </button>
            <button 
              onClick={() => handleScrollTo('#technologie')} 
              className="text-left py-2 hover:text-cyber-blue"
            >
              TECHNOLOGIE
            </button>
            <button 
              onClick={() => handleScrollTo('#nachhaltigkeit')} 
              className="text-left py-2 hover:text-cyber-green"
            >
              NACHHALTIGKEIT
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenWeb3(); }} 
              className="text-left py-2 text-cyber-blue"
            >
              DIGITALE WELTEN (WEB 3.0)
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenShop(); }} 
              className="text-left py-2 text-[#f59e0b]"
            >
              SHOP
            </button>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col gap-4 text-xs tracking-widest text-gray-400">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-gray-500" />
              <span>SPRACHE:</span>
              <button onClick={() => selectLanguage('DE')} className={`hover:text-white ${currentLang === 'DE' ? 'text-cyber-blue font-bold' : ''}`}>DE</button>
              <span>|</span>
              <button onClick={() => selectLanguage('EN')} className={`hover:text-white ${currentLang === 'EN' ? 'text-cyber-blue font-bold' : ''}`}>EN</button>
              <span>|</span>
              <button onClick={() => selectLanguage('FR')} className={`hover:text-white ${currentLang === 'FR' ? 'text-cyber-blue font-bold' : ''}`}>FR</button>
            </div>
            <p className="text-[10px] text-gray-600">ID: tom@ahyx.org</p>
          </div>
        </div>
      )}

      {/* Account Info Modal Drawer */}
      {accountDrawerOpen && (
        <div className="fixed inset-0 z-55 flex justify-end bg-black/65 backdrop-blur-sm transition-opacity">
          <div className="w-full max-w-md bg-slate-900 border-l border-white/10 h-full p-8 flex flex-col shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyber-blue" />
                <h3 className="font-display font-medium text-lg tracking-wider text-white">Mein Volkswagen Konto</h3>
              </div>
              <button 
                onClick={() => setAccountDrawerOpen(false)}
                className="text-gray-400 hover:text-white p-1 hover:bg-white/5 rounded-full"
                id="close-account-drawer-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 py-8 flex flex-col gap-6">
              {/* User Identity Dashboard Card */}
              <div className="glass-card rounded-xl p-6 border border-white/10">
                <span className="text-[9px] font-mono uppercase tracking-widest text-gray-400">DIGITAL DECENTRAL ID</span>
                <h4 className="font-display text-white text-md mt-1 truncate">{userEmail}</h4>
                <div className="mt-4 flex flex-col gap-2 border-t border-white/5 pt-4 text-xs">
                  <div className="flex justify-between text-gray-400">
                    <span>Status:</span>
                    <span className="text-cyber-green font-semibold">Aktiver Pionier</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Reg-Datum:</span>
                    <span>08. Juni 2026</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Zertifikat:</span>
                    <span className="font-mono text-[10px] text-sky-400">did:vw:0x7lmh...</span>
                  </div>
                </div>
              </div>

              {/* Web3 Token Balance Wallet Indicator */}
              <div className="bg-gradient-to-r from-sky-950/50 to-[#0c4a6e]/50 rounded-xl p-6 border border-sky-500/10">
                <span className="text-[9px] font-mono uppercase tracking-widest text-sky-400">MEIN MOBILITY WALLET</span>
                <div className="flex items-baseline justify-between mt-2">
                  <h4 className="font-display text-3xl font-bold text-white glow-text">
                    {vwtBalance} <span className="text-sm font-normal text-sky-300">VWT</span>
                  </h4>
                  <span className="text-[10px] text-sky-300 font-mono bg-sky-500/10 px-2 py-0.5 rounded">Token</span>
                </div>
                <p className="text-[11px] text-gray-400 mt-2">
                  Du verdienst VW Utility Tokens (VWT) durch umweltfreundliches Fahren, Netz-Sharing und anonymisiertes Teilen von Mobilitätsdaten.
                </p>
                <button 
                  onClick={() => { setAccountDrawerOpen(false); onOpenWeb3(); }}
                  className="mt-4 w-full text-center bg-sky-600 hover:bg-sky-500 text-white text-[10px] font-display font-semibold tracking-widest py-2 rounded uppercase transition-colors"
                >
                  Guthaben verwalten
                </button>
              </div>

              {/* Achievements Badge Container */}
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-mono text-gray-500 tracking-widest uppercase">MEINE AUSZEICHNUNGEN</span>
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass-card p-3 rounded-lg flex items-center gap-2">
                    <span className="text-2xl">🌱</span>
                    <div>
                      <p className="text-[11px] text-white font-medium">Eco Driver</p>
                      <p className="text-[9px] text-gray-400">CO₂ gespart</p>
                    </div>
                  </div>
                  <div className="glass-card p-3 rounded-lg flex items-center gap-2">
                    <span className="text-2xl">🔌</span>
                    <div>
                      <p className="text-[11px] text-white font-medium">Netz-Puffer</p>
                      <p className="text-[9px] text-gray-400">V2G aktiviert</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 text-center">
              <p className="text-[10px] text-gray-500 font-mono">VW E-ID v3.0 // Sicher & Verschlüsselt</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
