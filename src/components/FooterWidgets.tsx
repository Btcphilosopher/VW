/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { 
  ArrowRight, 
  Send, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Check, 
  Users, 
  FileText, 
  Clock, 
  Coins, 
  BookmarkCheck,
  X
} from 'lucide-react';
import { NEWS_DATA } from '../data.ts';
import { NewsItem } from '../types.ts';

interface FooterWidgetsProps {
  onOpenWeb3: () => void;
}

export default function FooterWidgets({ onOpenWeb3 }: FooterWidgetsProps) {
  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Community Join State
  const [joinedCommunity, setJoinedCommunity] = useState(false);

  // Active News Reader Modal State
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
  };

  const handleJoinCommunity = () => {
    setJoinedCommunity(true);
  };

  return (
    <>
      <section 
        className="py-16 px-6 lg:px-12 bg-slate-950 border-t border-white/5 relative z-10"
        id="widgets-grid"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Widget 1: COMMUNITY */}
            <div className="glass-card rounded-xl p-6 border border-white/5 flex flex-col justify-between group">
              <div>
                <span className="font-mono text-[9px] text-sky-400 uppercase tracking-widest block mb-2">COMMUNITY</span>
                <h4 className="font-display font-medium text-lg text-white leading-tight">
                  WERDE TEIL<br />DER BEWEGUNG.
                </h4>
                <p className="font-sans text-xs text-gray-400 mt-4 leading-relaxed">
                  Tritt unserem dezentralen Netzwerk bei. Tausche dich mit über 12.000 E-Pionieren aus und nimm an exklusiven Beta-Testings teil.
                </p>

                {/* Overlapped avatars grid exact as reference logo (+12k badge) */}
                <div className="flex items-center gap-2 mt-6">
                  <div className="flex -space-x-3 overflow-hidden">
                    <img 
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-950 object-cover" 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" 
                      alt="User profile"
                      referrerPolicy="no-referrer"
                    />
                    <img 
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-950 object-cover" 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" 
                      alt="User profile"
                      referrerPolicy="no-referrer"
                    />
                    <img 
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-950 object-cover" 
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" 
                      alt="User profile"
                      referrerPolicy="no-referrer"
                    />
                    <img 
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-950 object-cover" 
                      src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop" 
                      alt="User profile"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="font-mono text-xs font-semibold text-sky-400 bg-sky-500/10 rounded px-2.5 py-0.5 border border-sky-400/10">
                    +12K Pionier
                  </span>
                </div>
              </div>

              <div className="mt-8">
                {joinedCommunity ? (
                  <div className="bg-emerald-900/10 border border-emerald-500/20 text-emerald-400 text-[10px] py-1.5 px-3 rounded flex items-center justify-center gap-1.5 font-semibold font-display tracking-wider uppercase">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>In Gemeinschaft !</span>
                  </div>
                ) : (
                  <button 
                    onClick={handleJoinCommunity}
                    className="w-full text-center border-b border-white/25 hover:border-sky-400 py-3 text-[10px] font-display font-semibold text-sky-400 hover:text-white uppercase tracking-widest transition-all cursor-pointer flex items-center justify-between"
                    id="join-community-btn"
                  >
                    <span>Community Beitreten</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1" />
                  </button>
                )}
              </div>
            </div>

            {/* Widget 2: AKTUELLES */}
            <div className="glass-card rounded-xl p-6 border border-white/5 flex flex-col justify-between group">
              <div>
                <span className="font-mono text-[9px] text-sky-400 uppercase tracking-widest block mb-2 font-semibold">AKTUELLES NEWSFEED</span>
                <h4 className="font-display font-medium text-lg text-white leading-tight">
                  MOBILITÄT<br />IM BLICKPUNKT.
                </h4>

                {/* Map News lines with small graphic icons */}
                <div className="flex flex-col gap-3 mt-5">
                  {NEWS_DATA.map((news) => (
                    <div 
                      key={news.id} 
                      onClick={() => setSelectedNews(news)}
                      className="cursor-pointer flex items-center gap-3 bg-white/2 hover:bg-white/5 border border-white/2 p-2 rounded duration-200"
                    >
                      {/* Miniature thumbnail */}
                      <img 
                        src={news.imageUrl} 
                        alt="Thumbnail" 
                        className="w-10 h-10 object-cover rounded"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="text-[10px] text-white font-medium truncate group-hover:text-sky-300 leading-tight">
                          {news.title}
                        </h5>
                        <div className="flex items-center gap-2 text-[8px] text-gray-500 font-mono mt-0.5">
                          <span>{news.category}</span>
                          <span>&bull;</span>
                          <span>{news.readTime}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-white/5 pt-4 text-center">
                <span className="text-[9px] text-gray-500 font-mono">Moderne ID. Nachrichten</span>
              </div>
            </div>

            {/* Widget 3: VW TOKEN */}
            <div className="glass-card rounded-xl p-6 border border-white/5 flex flex-col justify-between group">
              <div>
                <span className="font-mono text-[9px] text-sky-400 uppercase tracking-widest block mb-2">VW TOKEN</span>
                <h4 className="font-display font-medium text-lg text-white leading-tight">
                  UNSER UTILITY<br />KRYPTO TOKEN.
                </h4>
                <p className="font-sans text-xs text-gray-400 mt-4 leading-relaxed">
                  Sichere dir VWT Token für fahrökologische Betätigungen und löse sie gegen kostenlose Ladeboni oder exklusives Zubehör ein.
                </p>

                {/* 3D Shiny Metallic Token Coin Graphic drawing */}
                <div className="flex justify-center items-center my-4 relative h-16">
                  {/* Glowing halo surrounding token */}
                  <div className="absolute w-12 h-12 rounded-full bg-cyan-400/20 blur-xl animate-pulse" />
                  
                  <svg 
                    onClick={onOpenWeb3}
                    className="w-14 h-14 text-sky-400 drop-shadow-[0_0_12px_rgba(56,189,248,0.4)] cursor-pointer hover:rotate-45 duration-700 select-none animate-bounce"
                    viewBox="0 0 100 100" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.5"
                  >
                    <ellipse cx="50" cy="50" rx="40" ry="24" strokeWidth="2" stroke="currentColor" fill="rgba(8,47,73,0.3)" />
                    <ellipse cx="50" cy="46" rx="40" ry="24" strokeWidth="2.5" stroke="#38bdf8" fill="rgba(56,189,248,0.1)" />
                    {/* Inner W on the Ellipse Coin center */}
                    <path d="M38 38 L46 54 L50 48 L54 54 L62 38" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M42 38 L48 50 L52 50 L58 38" stroke="#38bdf8" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              <div className="mt-4">
                <button 
                  onClick={onOpenWeb3}
                  className="w-full text-center border-b border-white/25 hover:border-sky-400 py-3 text-[10px] font-display font-semibold text-sky-400 hover:text-white uppercase tracking-widest transition-all cursor-pointer flex items-center justify-between"
                  id="learn-token-btn"
                >
                  <span>Token Verwalten</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Widget 4: NEWSLETTER */}
            <div className="glass-card rounded-xl p-6 border border-white/5 flex flex-col justify-between group">
              <div>
                <span className="font-mono text-[9px] text-sky-400 uppercase tracking-widest block mb-2">NEWSLETTER</span>
                <h4 className="font-display font-medium text-lg text-white leading-tight">
                  BLEIBE AUF DEM<br />LAUFENDEN.
                </h4>
                <p className="font-sans text-xs text-gray-400 mt-4 leading-relaxed">
                  Trage dich in unseren Newsletter ein und erfahre neue Updates zu Flotten, Software und Web 3.0 als Erstes.
                </p>

                {/* Rich Form submitting */}
                {newsletterSubscribed ? (
                  <div className="mt-6 bg-sky-950/20 border border-sky-500/20 rounded-lg p-3 text-sky-300 text-[10px] flex items-center gap-2 animate-fade-in">
                    <BookmarkCheck className="w-5 h-5 text-sky-400" />
                    <span>Erfolgreich abonniert! Vielen Dank.</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="mt-6 flex flex-col gap-2">
                    <div className="relative">
                      <input 
                        type="email" 
                        placeholder="Deine E-Mail-Adresse"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        className="w-full bg-[#0A0A0A] border border-white/10 hover:border-white/20 focus:border-sky-400 outline-none p-3 pr-10 text-[11px] rounded text-white"
                        required
                      />
                      <button 
                        type="submit"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer p-0.5"
                        id="newsletter-submit-arrow"
                      >
                        <Send className="w-3.5 h-3.5 text-sky-400" />
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Social Icons matching exactly the target logo footer widget */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-start gap-4 text-gray-500">
                <a href="https://twitter.com/volkswagen" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" id="social-twitter">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://instagram.com/volkswagen" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" id="social-instagram">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://linkedin.com/company/volkswagen-ag" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" id="social-linkedin">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://youtube.com/volkswagen" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" id="social-youtube">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* News Reader Modal Layer */}
      {selectedNews && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-xl bg-[#0a0b0d] border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto" id="news-details-modal">
            
            <button 
              onClick={() => setSelectedNews(null)}
              className="absolute right-4 top-4 text-gray-400 hover:text-white p-1 hover:bg-white/5 rounded-full cursor-pointer z-50"
              id="close-news-modal-btn"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-1 px-2.5 bg-sky-500/10 text-sky-400 font-mono text-[9px] rounded uppercase tracking-wider">
                  {selectedNews.category}
                </span>
                <span className="text-gray-500 text-[10px] font-mono">{selectedNews.date}</span>
              </div>

              <h3 className="font-display text-2xl font-light text-white leading-tight">
                {selectedNews.title}
              </h3>
              
              <div className="my-6 w-full h-[220px] rounded-lg overflow-hidden border border-white/5">
                <img 
                  src={selectedNews.imageUrl} 
                  alt={selectedNews.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex items-center gap-1.5 text-xs text-sky-400 font-mono mb-4">
                <Clock className="w-4 h-4" />
                <span>{selectedNews.readTime}</span>
              </div>

              <div className="font-sans text-gray-300 text-xs leading-relaxed space-y-4">
                <p className="font-medium text-white">{selectedNews.summary}</p>
                <p>{selectedNews.content}</p>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/5 flex justify-end">
              <button 
                onClick={() => setSelectedNews(null)}
                className="bg-white/5 hover:bg-white/10 text-white font-display text-[10px] font-semibold tracking-wider py-2.5 px-6 rounded-full uppercase cursor-pointer"
              >
                Gelesen & Schließen
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
