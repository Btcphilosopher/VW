/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Car, NewsItem, InteractiveOption } from './types.ts';

// Dynamic import paths for the generated assets (to resolve properly in Vite build)
import aeroHero from './assets/images/id_aero_hero_1780921802489.png';
import id2allProfile from './assets/images/id_2all_profile_1780921821695.png';

export const CAR_DATA: Car[] = [
  {
    id: 'id-2all',
    name: 'ID. 2all',
    tagline: 'Das E-Auto für Millionen.',
    description: 'Elektromobilität kompakt, durchdacht und erschwinglich. Der ID. 2all setzt neue Maßstäbe in Sachen Alltagstauglichkeit, Raumökonomie und intuitiver Technik für das urbane Zeitalter.',
    releaseYear: 'Ab 2026',
    imageUrl: id2allProfile,
    specs: {
      range: 'Bis zu 450 km (WLTP)',
      battery: '56 kWh (netto)',
      power: '166 kW / 226 PS',
      acceleration: '6,9 Sekunden (0-100 km/h)',
      driveType: 'Frontantrieb (MEB Entry Platform)'
    },
    highlights: [
      'Gepäckraumvolumen von 490 bis 1.330 Litern',
      'Volkswagen Travel Assist und Park Assist Plus',
      'IQ.LIGHT LED-Matrixscheinwerfer',
      'Integrierter ID. Software 3.0 Ladedienst mit Routenplaner'
    ]
  },
  {
    id: 'id-aero',
    name: 'ID. AERO',
    tagline: 'Die Premium-Limousine mit fließender Aerodynamik.',
    description: 'Blickfang mit herausragender Effizienz. Das aerodynamische Design der Flaggschiff-Limousine sorgt für minimalen Luftwiderstand (cW 0,228) und maximale Reichweite in Kombination mit digitalem Luxus.',
    releaseYear: 'Ab 2025',
    imageUrl: aeroHero,
    specs: {
      range: 'Bis zu 620 km (WLTP)',
      battery: '77 kWh (netto)',
      power: '210 kW / 286 PS',
      acceleration: '5,4 Sekunden (0-100 km/h)',
      driveType: 'Heckantrieb (MEB Platform)'
    },
    highlights: [
      'Digital Cockpit mit Augmented Reality Head-Up-Display',
      'Fließende Silhouette mit bündig integrierten Türgriffen',
      'Smart Air Vents – Intelligente Klimaanlage mit Sprachsteuerung',
      'Neue Generation ID. Software mit optimierter Ladekurve'
    ]
  },
  {
    id: 'id-buzz',
    name: 'ID. BUZZ',
    tagline: 'Der elektrische Kult-Bus für Beruf und Familie.',
    description: 'Zukunftsweisende Mobilität inspiriert vom legendären VW Bulli. Vollständig elektrisch, maximal vernetzt und mit enormen Platzverhältnissen für alle deine Abenteuer.',
    releaseYear: 'Ab 2024',
    imageUrl: 'https://images.unsplash.com/photo-1669463777517-56efde378ecd?q=80&w=1000&auto=format&fit=crop', // Stunning VW ID Buzz professional studio photography
    specs: {
      range: 'Bis zu 425 km (WLTP)',
      battery: '77 kWh (netto)',
      power: '150 kW / 204 PS',
      acceleration: '10,2 Sekunden (0-100 km/h)',
      driveType: 'Heckantrieb'
    },
    highlights: [
      'Flexibles Raumkonzept mit bis zu 2.205 Litern Ladevolumen',
      'Bi-direktionales Laden zur Stromspeicherung für dein Zuhause',
      'Nachhaltig produziert mit recyclebaren Materialien im Innenraum',
      'Einzigartiges Kult-Design mit optionaler Zweifarblackierung'
    ]
  },
  {
    id: 'id-gti',
    name: 'ID. GTI',
    tagline: 'Die sportliche Legende wird vollelektrisch.',
    description: 'Emotion trifft Elektrifizierung. Das ikonische GTI-Gefühl interpretiert für die Zukunft: Unmittelbares Ansprechverhalten, hochpräzises Kurvenverhalten und sportlich anspruchsvolles Design.',
    releaseYear: 'Ab 2027',
    imageUrl: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=1000&auto=format&fit=crop', // Dark sports car vibe side profile
    specs: {
      range: 'Bis zu 480 km (WLTP)',
      battery: '62 kWh (netto)',
      power: '210 kW / 286 PS',
      acceleration: '5,1 Sekunden (0-100 km/h)',
      driveType: 'Frontantrieb mit GTI Experience Control'
    },
    highlights: [
      'Elektronische Vorderachs-Quersperre (GTI-Dienstansteuerung)',
      'GTI Digital-Soundgenerator mit historischen Soundprofilen (Golf GTI I/VI/VIII)',
      'Sport-Schalensitze mit klassischem Karo-Muster digital veredelt',
      'GTI Leichtmetallfelgen im futuristischen 3D-Turbinen-Design'
    ]
  }
];

export const NEWS_DATA: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Größte Batteriezellfabrik Europas in Salzgitter startet',
    category: 'Technik',
    date: '04. Juni 2026',
    summary: 'Volkswagen und PowerCo forcieren die Unabhängigkeit bei der Batterieversorgung. Ab Ende des Jahres laufen die ersten standardisierten Einheitszellen vom Band.',
    content: 'Die PowerCo SE, das Batterie-Tochterunternehmen der Volkswagen Group, rüstet sich für die Massenproduktion. In der Fabrik in Salzgitter werden modernste Fertigungstechniken eingesetzt, die den Energiebedarf um bis zu 30 Prozent senken. Die standardisierte Einheitszelle wird in bis zu 80 Prozent aller Konzern-Fahrzeuge zum Einsatz kommen und die Batteriekosten um bis zu 50 Prozent reduzieren.',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=300&auto=format&fit=crop',
    readTime: '3 min Lesezeit'
  },
  {
    id: 'news-2',
    title: 'ID. 2all: Das erschwingliche E-Auto für Millionen',
    category: 'Fahrzeuge',
    date: '28. Mai 2026',
    summary: 'Mit einem Einstiegspreis von unter 25.000 Euro beweist Volkswagen, dass Elektromobilität für jeden zugänglich sein kann, ohne Kompromisse bei der Reichweite.',
    content: 'Im Rahmen des Zukunftsgipfels der Marke wurde das Serienkonzept des ID. 2all verfeinert. Das Auto kombiniert modernste Fahrassistenzsoftware, erstklassige Effizienz und ein überraschend geräumiges Interieur mit einem Kofferraumvolumen, das Fahrzeuge aus höheren Klassen in den Schatten stellt. Produktionsstart ist für Mitte 2026 im Werk Martorell angesiedelt.',
    imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=300&auto=format&fit=crop',
    readTime: '4 min Lesezeit'
  },
  {
    id: 'news-3',
    title: 'Over-the-Air Update v4.5: Neue Navigationswelten',
    category: 'Software',
    date: '15. Mai 2026',
    summary: 'Neue Routenoptimierung und Ladeplanung. Die künstliche Intelligenz lernt nun deine Fahrgewohnheiten und bereitet Ladestationen dynamisch vor.',
    content: 'Das neueste Software-Update verbessert die Ladeplanung deutlich. Die Batterie wird bei Fahrten zu Schnellladesäulen automatisch vortemperiert, was Ladezeiten um bis zu 10 Minuten verkürzt. Zudem wird die Sprachbedienung durch eine intelligente Cloud-Assistenz erweitert, die natürlichere Konversationen und komplexe Fahrzeugetipps ermöglicht.',
    imageUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=300&auto=format&fit=crop',
    readTime: '2 min Lesezeit'
  }
];

export const WEB3_OPTIONS: InteractiveOption[] = [
  {
    id: 'opt-eco-drive',
    title: 'Öko-Fahrmodus aktivieren',
    description: 'Wechsle in den vorausschauenden und energieeffizienten Modus beim täglichen Pendeln.',
    tokenReward: 12,
    icon: 'Leaf'
  },
  {
    id: 'opt-grid-share',
    title: 'Vehicle-to-Grid Speicher teilen',
    description: 'Stelle die Batterie deines Autos während Spitzenlastzeiten dem Stromnetz als Puffer zur Verfügung.',
    tokenReward: 25,
    icon: 'Zap'
  },
  {
    id: 'opt-data-donation',
    title: 'Anonymisierte Mobilitätsdaten spenden',
    description: 'Teile Straßenzustands- und Verkehrsdaten zur cloudbasierten Verkehrsfluss-Optimierung.',
    tokenReward: 8,
    icon: 'Database'
  },
  {
    id: 'opt-clean-wash',
    title: 'Wasserlose, ökologische Autowäsche',
    description: 'Nutze zertifizierte Bio-Reinigungspartner an den VW Stationen.',
    tokenReward: 15,
    icon: 'Sparkles'
  }
];
