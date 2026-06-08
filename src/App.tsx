/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header.tsx';
import HeroSection from './components/HeroSection.tsx';
import BentoCards from './components/BentoCards.tsx';
import CarSlider from './components/CarSlider.tsx';
import CarDetailModal from './components/CarDetailModal.tsx';
import Web3Console from './components/Web3Console.tsx';
import ShopModal from './components/ShopModal.tsx';
import ImpactSection from './components/ImpactSection.tsx';
import FooterWidgets from './components/FooterWidgets.tsx';
import Footer from './components/Footer.tsx';
import { Car } from './types.ts';

export default function App() {
  // Shared persistent states
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [web3ConsoleOpen, setWeb3ConsoleOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [vwtBalance, setVwtBalance] = useState<number>(35);
  const [walletConnected, setWalletConnected] = useState<boolean>(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  
  // Ledger Activity logs
  const [activityLog, setActivityLog] = useState<Array<{
    id: string;
    action: string;
    amount: number;
    timestamp: string;
  }>>([
    {
      id: 'init-log-1',
      action: 'Genetischer e-ID Node registriert',
      amount: 0,
      timestamp: '08.06 12:29'
    },
    {
      id: 'init-log-2',
      action: 'Willkommens-Boni freigeschaltet',
      amount: 35,
      timestamp: '08.06 12:30'
    }
  ]);

  // Handle address generation on wallet connect
  const handleConnectWallet = () => {
    if (walletConnected) {
      setWalletConnected(false);
      setWalletAddress(null);
      addActivityLog('Konto e-ID abgemeldet', 0);
    } else {
      setWalletConnected(true);
      const generatedAddress = 'did:vw:0x' + Array.from({length: 16}, () => Math.floor(Math.random()*16).toString(16)).join('');
      setWalletAddress(generatedAddress);
      addActivityLog('e-ID Wallet erfolgreich connected', 0);
    }
  };

  const addActivityLog = (action: string, amount: number) => {
    const timeNow = new Date();
    const formattedTime = `${String(timeNow.getDate()).padStart(2, '0')}.${String(timeNow.getMonth() + 1).padStart(2, '0')} ${String(timeNow.getHours()).padStart(2, '0')}:${String(timeNow.getMinutes()).padStart(2, '0')}`;
    
    setActivityLog((prev) => [
      {
        id: 'log-' + Math.random().toString(36).substring(2, 9),
        action,
        amount,
        timestamp: formattedTime
      },
      ...prev
    ]);
  };

  const handleUpdateBalance = (amount: number) => {
    setVwtBalance((prev) => prev + amount);
  };

  const handleSpendBalance = (amount: number) => {
    setVwtBalance((prev) => prev - amount);
  };

  const handleScrollToImpact = () => {
    const element = document.querySelector('#nachhaltigkeit');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] font-sans antialiased text-slate-100" id="app-root">
      
      {/* Absolute top grid glow overlays */}
      <div className="absolute top-0 inset-x-0 h-[640px] bg-gradient-to-b from-indigo-950/25 via-transparent to-transparent pointer-events-none -z-40" />
      <div className="absolute top-[800px] left-1/4 w-[340px] h-[340px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none -z-40" />
      <div className="absolute top-[2100px] right-10 w-[420px] h-[420px] bg-indigo-600/5 rounded-full blur-[180px] pointer-events-none -z-40" />

      {/* Nav Header */}
      <Header 
        onOpenWeb3={() => setWeb3ConsoleOpen(true)}
        onOpenShop={() => setShopOpen(true)}
        walletConnected={walletConnected}
        walletAddress={walletAddress}
        vwtBalance={vwtBalance}
      />

      {/* Main Sections */}
      <main>
        
        {/* Hero Section Banner */}
        <HeroSection 
          onSelectCar={(car) => setSelectedCar(car)}
          onOpenWeb3={() => setWeb3ConsoleOpen(true)}
        />

        {/* Bento Columns Grid */}
        <BentoCards 
          onOpenWeb3={() => setWeb3ConsoleOpen(true)}
          onScrollToImpact={handleScrollToImpact}
        />

        {/* Double-Split Ecosystem Web3 section */}
        <section className="py-20 px-6 lg:px-12 bg-[#0A0A0A]/90 border-t border-white/5 relative z-10" id="web3">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Column 1: Headline Block */}
            <div className="lg:col-span-6 flex flex-col items-start gap-5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-[1px] bg-indigo-500"></span>
                <span className="font-mono text-[9px] uppercase text-indigo-400 tracking-widest">
                  WILLKOMMEN IM WEB 3.0
                </span>
              </div>
              <h2 className="font-display font-light text-3xl sm:text-4xl text-white tracking-tight leading-tight uppercase">
                DIGITAL. DEZENTRAL. DU.
              </h2>
              <p className="font-sans text-xs text-gray-400 leading-relaxed max-w-lg">
                Wir geben dir die volle Kontrolle zurück über deine automobilen Telemetriedaten und belohnen deine aktive Mitwirkung an einer intelligenteren, reibungslosen Mobilität mit echten kutanen Werten.
              </p>
              
              <button 
                onClick={() => setWeb3ConsoleOpen(true)}
                className="group flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 hover:border-indigo-500/50 font-display text-[10px] font-semibold text-white uppercase tracking-widest py-3.5 px-8 rounded-full transition-all cursor-pointer mt-4 shadow-lg shadow-indigo-500/5"
                id="cta-discover-ecosystem"
              >
                <span>ENTDECKE DAS ECOSYSTEM</span>
                <span className="text-indigo-400 transition-transform group-hover:translate-x-1">&rarr;</span>
              </button>
            </div>

            {/* Column 2: 4-Pillars Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div 
                onClick={() => setWeb3ConsoleOpen(true)}
                className="glass-card rounded-xl p-5 border border-white/5 cursor-pointer hover:border-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/5 transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4 border border-indigo-500/10 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  <span className="text-md">👤</span>
                </div>
                <h4 className="font-display font-medium text-xs text-white uppercase tracking-wider">DIGITALE IDENTITÄT</h4>
                <p className="font-sans text-[10px] text-gray-500 mt-2 leading-relaxed">
                  Eine sichere, selbstbestimmte Kryptografie-Identität für alle deine Mobilitäts-Interaktionen.
                </p>
              </div>

              <div 
                onClick={() => setWeb3ConsoleOpen(true)}
                className="glass-card rounded-xl p-5 border border-white/5 cursor-pointer hover:border-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/5 transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4 border border-indigo-500/10 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  <span className="text-md">🔒</span>
                </div>
                <h4 className="font-display font-medium text-xs text-white uppercase tracking-wider">DATENHOHEIT</h4>
                <p className="font-sans text-[10px] text-gray-500 mt-2 leading-relaxed">
                  Du entscheidest federführend, welche Telemetrie-Daten geteilt werden – transparent und fair vergütet.
                </p>
              </div>

              <div 
                onClick={() => setWeb3ConsoleOpen(true)}
                className="glass-card rounded-xl p-5 border border-white/5 cursor-pointer hover:border-[#f59e0b]/25 hover:shadow-lg hover:shadow-[#f59e0b]/5 transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-[#f59e0b]/10 flex items-center justify-center text-[#f59e0b] mb-4 border border-[#f59e0b]/10 group-hover:bg-[#f59e0b] group-hover:text-black transition-all">
                  <span className="text-md">🎁</span>
                </div>
                <h4 className="font-display font-medium text-xs text-white uppercase tracking-wider">BELOHNUNGEN</h4>
                <p className="font-sans text-[10px] text-gray-500 mt-2 leading-relaxed">
                  Verdiene fahrökologische VWT-Tokens für umweltschonendes Fahren und nachhaltige Routen.
                </p>
              </div>

              <div 
                onClick={() => setWeb3ConsoleOpen(true)}
                className="glass-card rounded-xl p-5 border border-white/5 cursor-pointer hover:border-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/5 transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4 border border-indigo-500/10 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  <span className="text-md">🌐</span>
                </div>
                <h4 className="font-display font-medium text-xs text-white uppercase tracking-wider">OPEN ECOSYSTEM</h4>
                <p className="font-sans text-[10px] text-gray-500 mt-2 leading-relaxed">
                  Ein offenes, dezentrales Entwicklernetzwerk für Partner, Ladedienstleister und die globale Community.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* Carousel Fleet slider Lineup */}
        <CarSlider onSelectCar={(car) => setSelectedCar(car)} />

        {/* Double split Sustainability and Metrics Section */}
        <ImpactSection />

        {/* Bottom Widgets grid */}
        <FooterWidgets onOpenWeb3={() => setWeb3ConsoleOpen(true)} />

      </main>

      {/* Global Footer */}
      <Footer 
        onOpenWeb3={() => setWeb3ConsoleOpen(true)}
        onOpenShop={() => setShopOpen(true)}
      />

      {/* Modals & Portal Layers */}
      <CarDetailModal 
        car={selectedCar} 
        onClose={() => setSelectedCar(null)} 
      />

      <Web3Console 
        isOpen={web3ConsoleOpen}
        onClose={() => setWeb3ConsoleOpen(false)}
        vwtBalance={vwtBalance}
        onUpdateBalance={handleUpdateBalance}
        walletConnected={walletConnected}
        onConnectWallet={handleConnectWallet}
        walletAddress={walletAddress}
        activityLog={activityLog}
        onAddActivityLog={addActivityLog}
      />

      <ShopModal 
        isOpen={shopOpen}
        onClose={() => setShopOpen(false)}
        vwtBalance={vwtBalance}
        onSpendBalance={handleSpendBalance}
        walletConnected={walletConnected}
        walletAddress={walletAddress}
        onAddActivityLog={addActivityLog}
      />

    </div>
  );
}
