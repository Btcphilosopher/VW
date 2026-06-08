/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { X, Check, ShoppingBag, Coins, Lock, Sparkles, HelpCircle } from 'lucide-react';

interface ShopItem {
  id: string;
  name: string;
  price: number;
  description: string;
  icon: string;
  category: string;
}

interface ShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  vwtBalance: number;
  onSpendBalance: (amount: number) => void;
  walletConnected: boolean;
  walletAddress: string | null;
  onAddActivityLog: (action: string, amount: number) => void;
}

export default function ShopModal({
  isOpen,
  onClose,
  vwtBalance,
  onSpendBalance,
  walletConnected,
  walletAddress,
  onAddActivityLog
}: ShopModalProps) {
  const [purchaseSuccess, setPurchaseSuccess] = useState<string | null>(null);

  const shopProducts: ShopItem[] = [
    {
      id: 'prod-keychain',
      name: 'ID. NFC Schlüsselanhänger',
      price: 60,
      description: 'Zertifizierter smarter Holz-Anhänger mit NFC-Kryptochip zum automatischen Entriegeln deines ID.',
      icon: '🪵',
      category: 'Zubehör'
    },
    {
      id: 'prod-hud',
      name: 'Cyberpunk HUD Neon-Farbschema',
      price: 120,
      description: 'Volldigitales, kontrastreiches AR-Head-Up-Display Theme für eine verbesserte Fahrt im Dunkeln.',
      icon: '🎨',
      category: 'Software'
    },
    {
      id: 'prod-charge',
      name: '500 km HPC-Schnellladebonus',
      price: 200,
      description: 'Kostenloses Laden an allen Konzern-Schnellladestationen (Ionity/PowerCo) für 500 nachhaltige Kilometer.',
      icon: '⚡',
      category: 'Energie'
    },
    {
      id: 'prod-sound',
      name: 'Retro Bulli Soundpaket (T1/T2)',
      price: 100,
      description: 'Einzigartiger historischer Sound für den ID. Buzz, der originalgetreu im Fußraum virtuell erklingt.',
      icon: '📻',
      category: 'Software'
    }
  ];

  const handleBuy = (item: ShopItem) => {
    if (!walletConnected) {
      alert("Schließe bitte zuerst dein Volkswagen e-ID Wallet an (Konto oben oder im Digitalen Welten Portal)!");
      return;
    }

    if (vwtBalance < item.price) {
      alert(`Unzureichendes Guthaben! Der Artikel kostet ${item.price} VWT. Du besitzt aktuell ${vwtBalance} VWT. Aktiviere im 'Digitalen Welten' Portal smarte ökologische Entscheidungen, um mehr Token zu verdienen!`);
      return;
    }

    // Deduct and ledger update
    onSpendBalance(item.price);
    onAddActivityLog(`Gekauft: ${item.name}`, -item.price);
    setPurchaseSuccess(item.name);
    
    setTimeout(() => {
      setPurchaseSuccess(null);
    }, 4000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-55 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div 
        className="relative w-full max-w-3xl bg-[#0a0b0d] border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-6 md:p-8"
        id="shop-modal"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-white p-1 hover:bg-white/5 rounded-full cursor-pointer z-50"
          id="close-shop-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Shop information */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/5 mb-6">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#f59e0b]" />
            <div>
              <h3 className="font-display font-medium text-lg text-white">Volkswagen Future Shop Suite</h3>
              <p className="font-sans text-[10px] text-gray-400">Nutze deine verdienten VWT-Token für reale Prämien und Softwareupgrades</p>
            </div>
          </div>

          {/* User balance display inside Shop */}
          <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/20 rounded-xl py-2 px-4 flex items-center gap-2">
            <Coins className="w-4 h-4 text-[#f59e0b]" />
            <div className="font-mono text-xs text-white">
              <span className="text-[10px] text-gray-400 font-sans block leading-none">MEIN KONTOSTand:</span>
              <span className="font-bold text-[#f59e0b] text-sm">{vwtBalance} VWT</span>
            </div>
          </div>
        </div>

        {/* Successful Purchase indicator overlay banner */}
        {purchaseSuccess && (
          <div className="bg-emerald-900/20 border border-emerald-500/20 rounded-xl p-4 mb-6 text-emerald-300 text-xs flex items-start gap-3 animate-fade-in">
            <span className="p-1.5 bg-emerald-500/10 rounded-full text-emerald-400">✓</span>
            <div>
              <h5 className="font-bold text-white uppercase tracking-wider">Kauf erfolgreich abgeschlossen!</h5>
              <p className="mt-1 text-gray-400">
                Du hast <strong className="text-white">{purchaseSuccess}</strong> erworben. Ein digitaler Gutscheincode und deine Bestellbestätigung wurden an <strong className="text-white">tom@ahyx.org</strong> übermittelt.
              </p>
              <span className="font-mono text-[9px] text-sky-400 block mt-2">Gutschein-Ref: did:vw:voucher-0x9fh3</span>
            </div>
          </div>
        )}

        {/* Products Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {shopProducts.map((prod) => {
            const isAffordable = vwtBalance >= prod.price;
            return (
              <div 
                key={prod.id}
                className="glass-card rounded-xl p-5 border border-white/5 flex flex-col justify-between group hover:border-[#f59e0b]/25 duration-300"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-2xl p-1 bg-white/5 rounded-lg select-none">{prod.icon}</span>
                    <span className="font-mono text-xs text-[#f59e0b] font-bold bg-[#f59e0b]/5 px-2.5 py-1 rounded border border-[#f59e0b]/10">
                      {prod.price} VWT
                    </span>
                  </div>
                  
                  <span className="text-[8px] font-mono font-medium text-gray-500 tracking-wider uppercase mt-4 block">
                    {prod.category}
                  </span>
                  
                  <h4 className="font-display font-medium text-sm text-white mt-1 leading-tight">
                    {prod.name}
                  </h4>
                  
                  <p className="font-sans text-[11px] text-gray-400 mt-2 leading-relaxed">
                    {prod.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/5">
                  {walletConnected ? (
                    <button
                      onClick={() => handleBuy(prod)}
                      className={`w-full text-center py-2.5 text-[10px] font-display font-semibold tracking-widest uppercase rounded transition-colors cursor-pointer ${isAffordable ? 'bg-sky-600 hover:bg-sky-500 text-white' : 'bg-white/5 text-gray-500 border border-white/5 cursor-not-allowed'}`}
                      disabled={!isAffordable}
                    >
                      {isAffordable ? 'Mit VWT Kaufen' : 'Nicht genügend Token'}
                    </button>
                  ) : (
                    <button
                      className="w-full text-center py-2.5 text-[10px] font-display font-semibold tracking-widest uppercase rounded bg-white/2 text-gray-500 border border-white/5 flex items-center justify-center gap-1 cursor-default"
                    >
                      <Lock className="w-3 h-3" />
                      <span>Wallet gesperrt</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Security Warning notice */}
        <div className="mt-6 bg-[#0A0A0A] border border-white/5 rounded-xl p-3 flex items-start gap-2.5 text-[10px] text-gray-500">
          <HelpCircle className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Deine Transaktionsbelege werden dezentral auf deiner privaten e-ID Blockchain-Historie (DID: tom@ahyx.org) gespeichert. Deine Einkäufe sind unveränderlich kryptografisch signiert.
          </p>
        </div>

        <div className="mt-8 flex justify-end">
          <button 
            onClick={onClose}
            className="bg-white/5 hover:bg-white/10 text-white font-display text-[10px] font-semibold tracking-wider py-2.5 px-6 rounded-full uppercase cursor-pointer"
          >
            Zurück zur Übersicht
          </button>
        </div>

      </div>
    </div>
  );
}
