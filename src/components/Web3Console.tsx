/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Plus, 
  Check, 
  Wallet, 
  Database, 
  Leaf, 
  Zap, 
  Sparkles, 
  ArrowRight, 
  Coins, 
  User, 
  TrendingUp, 
  X,
  History
} from 'lucide-react';
import { WEB3_OPTIONS } from '../data.ts';
import { InteractiveOption } from '../types.ts';

interface Web3ConsoleProps {
  isOpen: boolean;
  onClose: () => void;
  vwtBalance: number;
  onUpdateBalance: (amount: number) => void;
  walletConnected: boolean;
  onConnectWallet: () => void;
  walletAddress: string | null;
  activityLog: Array<{
    id: string;
    action: string;
    amount: number;
    timestamp: string;
  }>;
  onAddActivityLog: (action: string, amount: number) => void;
}

export default function Web3Console({
  isOpen,
  onClose,
  vwtBalance,
  onUpdateBalance,
  walletConnected,
  onConnectWallet,
  walletAddress,
  activityLog,
  onAddActivityLog
}: Web3ConsoleProps) {
  const [justEarned, setJustEarned] = useState<number | null>(null);
  const [activeDecisions, setActiveDecisions] = useState<string[]>([]);

  const handleDecisionToggle = (opt: InteractiveOption) => {
    if (!walletConnected) {
      alert("Bitte verbinde zuerst deine digitale Volkswagen ID (Konto oben oder Klick auf 'E-ID verbinden')!");
      return;
    }

    if (activeDecisions.includes(opt.id)) {
      // Deactivate
      setActiveDecisions(activeDecisions.filter(id => id !== opt.id));
      onUpdateBalance(-opt.tokenReward);
      onAddActivityLog(`Deaktiviert: ${opt.title}`, -opt.tokenReward);
    } else {
      // Activate and Earn!
      setActiveDecisions([...activeDecisions, opt.id]);
      onUpdateBalance(opt.tokenReward);
      onAddActivityLog(`Teilgenommen: ${opt.title}`, opt.tokenReward);
      
      setJustEarned(opt.tokenReward);
      setTimeout(() => setJustEarned(null), 2500);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div 
        className="relative w-full max-w-4xl bg-[#0a0b0d] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
        id="web3-hub-modal"
      >
        {/* Confetti-like floating indicator of token earnings */}
        {justEarned !== null && (
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-sky-500 text-white font-display text-xs font-semibold px-4 py-2 rounded-full shadow-lg z-55 animate-bounce flex items-center gap-2">
            <Coins className="w-4 h-4" />
            <span>Glückwunsch! +{justEarned} VWT verdient!</span>
          </div>
        )}

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-white hover:bg-white/5 p-1 rounded-full z-50 cursor-pointer"
          id="close-web3-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left column: Conceptual overview of the ecosystem */}
        <div className="md:w-5/12 bg-gradient-to-b from-[#111111] to-[#0A0A0A] p-8 flex flex-col justify-between border-r border-white/5">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="p-1 px-2.5 bg-sky-500/10 text-sky-400 font-mono text-[9px] rounded-full uppercase tracking-wider">
                Web 3.0 Portal
              </span>
              <span className="text-gray-500 text-[10px] font-mono">v4.2</span>
            </div>

            <h3 className="font-display text-2xl tracking-tight text-white leading-tight">
              DIGITALE.<br />DEZENTRALE.<br />MOBILITÄT.
            </h3>
            
            <p className="font-sans text-xs text-gray-400 mt-4 leading-relaxed">
              Willkommen bei der Volkswagen Web 3.0 Suite. Durch die Kombination von dezentraler E-ID, Datenhoheit und Utility Tokens formen wir das nachhaltige Verkehrssystem der Zukunft.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-sky-500/10 p-1 rounded">
                  <User className="w-3.5 h-3.5 text-sky-400" />
                </div>
                <div>
                  <h4 className="font-display font-medium text-[11px] text-white uppercase tracking-wider">Digitale Identität</h4>
                  <p className="font-sans text-[10px] text-gray-500 mt-0.5">Sichere E-ID für das nahtlose Laden, Abstellen und Teilen.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 bg-sky-500/10 p-1 rounded">
                  <Database className="w-3.5 h-3.5 text-sky-400" />
                </div>
                <div>
                  <h4 className="font-display font-medium text-[11px] text-white uppercase tracking-wider">Datenhoheit</h4>
                  <p className="font-sans text-[10px] text-gray-500 mt-0.5">Teile Mobilitätsdaten vollkommen anonym und behalte die exklusive Verfügung.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 bg-sky-500/10 p-1 rounded">
                  <Coins className="w-3.5 h-3.5 text-sky-400" />
                </div>
                <div>
                  <h4 className="font-display font-medium text-[11px] text-white uppercase tracking-wider">CO₂-Belohnung</h4>
                  <p className="font-sans text-[10px] text-gray-500 mt-0.5">Verdiene VWT Token für umweltschonendes Fahrverhalten.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/5">
            <p className="font-mono text-[9px] text-gray-600">Secure Protocol Engine • Powered by decentralized VW Cryptographic ledger system</p>
          </div>
        </div>

        {/* Right column: Interactive Sandbox (Dynamic panel) */}
        <div className="flex-1 p-8 overflow-y-auto flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/5">
              <div>
                <h4 className="font-display font-medium text-lg text-white">Mein Sandbox Hub</h4>
                <p className="font-sans text-[10px] text-gray-500">Beteilige dich aktiv und simuliere Einnahmen</p>
              </div>

              {/* Dynamic Connection Button */}
              <button 
                onClick={onConnectWallet}
                className={`text-[10px] font-display font-semibold tracking-wider uppercase px-4 py-2 rounded-full cursor-pointer flex items-center gap-2 transition-all ${walletConnected ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-sky-500 hover:bg-sky-400 text-white shadow-md'}`}
                id="wallet-connect-sandbox-btn"
              >
                <Wallet className="w-3.5 h-3.5" />
                <span>{walletConnected ? 'E-ID Verbunden' : 'E-ID Verbinden'}</span>
              </button>
            </div>

            {/* Wallet Address Display */}
            {walletConnected && (
              <div className="mt-4 bg-white/3 border border-white/5 rounded-lg px-4 py-2 flex justify-between items-center text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                  <span className="text-gray-400">Addresse:</span>
                  <span className="text-sky-300 select-all font-mono font-semibold">{walletAddress}</span>
                </div>
                <div className="text-right">
                  <span className="text-gray-500 text-[10px]">Pionier: tom@ahyx.org</span>
                </div>
              </div>
            )}

            {/* Smart Decision selectors */}
            <div className="mt-6 flex flex-col gap-4">
              <span className="text-[10px] text-sky-400 font-mono tracking-widest uppercase">SMARTE MOBILITÄTS-ENTSCHEIDUNGEN</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WEB3_OPTIONS.map((opt) => {
                  const isActive = activeDecisions.includes(opt.id);
                  return (
                    <div 
                      key={opt.id}
                      onClick={() => handleDecisionToggle(opt)}
                      className={`glass-card p-4 rounded-xl border cursor-pointer hover:border-sky-500/20 transition-all flex flex-col justify-between relative select-none ${isActive ? 'bg-sky-950/20 border-sky-500/30 shadow-sky-950/25 shadow-lg' : 'border-white/5 hover:bg-white/5'}`}
                    >
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="p-1 px-2 text-[9px] font-mono font-medium rounded bg-white/5 text-gray-300">
                            +{opt.tokenReward} VWT
                          </span>
                          
                          {isActive ? (
                            <span className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                              <Check className="w-3.5 h-3.5" strokeWidth={3} />
                            </span>
                          ) : (
                            <span className="w-5 h-5 rounded-full border border-white/10 flex items-center justify-center text-gray-500 group-hover:border-white/35">
                              <Plus className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                        <h5 className="font-display font-medium text-xs text-white mt-3">{opt.title}</h5>
                        <p className="font-sans text-[10px] text-gray-400 mt-1 leading-relaxed">{opt.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Ledger Activity Log */}
            <div className="mt-6 border-t border-white/5 pt-5">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] text-sky-400 font-mono tracking-widest uppercase flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5" />
                  <span>TRANSAKTIONSLOG / HISTORIE</span>
                </span>
                <span className="text-[10px] text-gray-400 font-mono">
                  Guthaben: {vwtBalance} VWT
                </span>
              </div>

              <div className="glass-card max-h-[140px] overflow-y-auto rounded-lg divide-y divide-white/5 text-[10px] font-mono p-1">
                {activityLog.length === 0 ? (
                  <p className="p-4 text-center text-gray-500 italic">Keine Transaktionen aufgezeichnet. Triff oben deine erste Wahl!</p>
                ) : (
                  activityLog.map((log) => (
                    <div key={log.id} className="p-2 px-3 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">[{log.timestamp}]</span>
                        <span className="text-white font-medium">{log.action}</span>
                      </div>
                      <span className={`font-semibold ${log.amount > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {log.amount > 0 ? `+${log.amount}` : log.amount} VWT
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button 
              onClick={onClose}
              className="bg-white/5 hover:bg-white/10 text-white font-display text-[10px] font-semibold tracking-wider py-2.5 px-6 rounded-full uppercase cursor-pointer"
            >
              Schließen
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
