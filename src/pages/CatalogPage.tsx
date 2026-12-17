import React, { useState } from 'react';
import { ArrowRight, Crown } from 'lucide-react';

interface CatalogPageProps {
  onSelectTemplate: (templateId: string, customGuestName?: string) => void;
}

interface ProTemplateItem {
  id: string;
  tierNumber: number;
  name: string;
  couple: string;
  theme: string;
  thumbnail: string;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({ onSelectTemplate }) => {
  const [guestName, setGuestName] = useState('Tim Undiksha');

  const proTemplates: ProTemplateItem[] = [
    {
      id: 'dea-juna',
      tierNumber: 1,
      name: 'Crimson Floral Velvet',
      couple: 'Felicya & Hito',
      theme: 'Crimson Velvet & Champagne Gold (PRO 1)',
      thumbnail: '/assets/dea-juna/gallery-1.png',
    },
    {
      id: 'partha-star',
      tierNumber: 2,
      name: 'Balinese Coastal Romance',
      couple: 'Partha & Star',
      theme: 'Deep Ocean Navy & Balinese Gold (PRO 2)',
      thumbnail: '/assets/partha-star/photo-3.jpg',
    },
    {
      id: 'vogue',
      tierNumber: 3,
      name: 'Modern Vogue Editorial',
      couple: 'Felicya & Hito',
      theme: 'Warm Oatmeal & Charcoal Noir (PRO 3)',
      thumbnail: '/assets/dea-juna/gallery-3.png',
    },
    {
      id: 'pearl',
      tierNumber: 4,
      name: 'Quiet Luxury Pearl',
      couple: 'Felicya & Hito',
      theme: 'Alabaster White, Silk Cream & Champagne Gold (PRO 4)',
      thumbnail: '/assets/dea-juna/gallery-1.png',
    },
    {
      id: 'emerald',
      tierNumber: 5,
      name: 'Emerald Botanical Glasshouse',
      couple: 'Felicya & Hito',
      theme: 'Deep Emerald, Botanical Sage & Antique Gold (PRO 5)',
      thumbnail: '/assets/dea-juna/couple-bg-1.jpg',
    },
    {
      id: 'javanese',
      tierNumber: 6,
      name: 'Modern Javanese Royal',
      couple: 'Felicya & Hito',
      theme: 'Espresso Mahogany, Sogan & Kraton Gold (PRO 6)',
      thumbnail: '/assets/dea-juna/couple-bg-2.jpg',
    },
    {
      id: 'celestial',
      tierNumber: 7,
      name: 'Celestial Midnight Gala',
      couple: 'Felicya & Hito',
      theme: 'Obsidian Sapphire, Midnight Navy & Starlight Silver (PRO 7)',
      thumbnail: '/assets/dea-juna/couple-bg-1.jpg',
    },
    {
      id: 'tuscan',
      tierNumber: 8,
      name: 'Tuscan Terracotta Sunset',
      couple: 'Felicya & Hito',
      theme: 'Warm Terracotta, Olive Sage & Sunlit Linen (PRO 8)',
      thumbnail: '/assets/dea-juna/couple-bg-3.jpg',
    },
    {
      id: 'sakura',
      tierNumber: 9,
      name: 'Sakura Kyoto Silk',
      couple: 'Felicya & Hito',
      theme: 'Blush Sakura, Vermilion Seal, Ivory Silk & Gold Leaf (PRO 9)',
      thumbnail: '/assets/dea-juna/gallery-2.png',
    },
    {
      id: 'batak',
      tierNumber: 10,
      name: 'Royal Batak Ulos Heritage',
      couple: 'Felicya & Hito',
      theme: 'Obsidian Ebony, Royal Ulos Maroon, Ivory & Woven Gold (PRO 10)',
      thumbnail: '/assets/dea-juna/couple-bg-1.jpg',
    },
    {
      id: 'chinese',
      tierNumber: 11,
      name: 'Imperial Chinoiserie Silk',
      couple: 'Felicya & Hito',
      theme: 'Imperial Red & Gold, Golden Dragon, Shuangxi & Tea Pai (PRO 11)',
      thumbnail: '/assets/dea-juna/gallery-1.png',
    },
  ];

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-stone-800 p-6 sm:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 mb-8 border-b border-stone-200 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold tracking-wider uppercase mb-2">
              <Crown className="w-3.5 h-3.5" />
              <span>PRO TIER COLLECTION · 11 TEMPLATES</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-stone-900 font-semibold">
              Katalog Undangan Digital PRO
            </h1>
            <p className="text-sm text-stone-500 mt-1">
              11 tema undangan pernikahan PRO siap integrasi (React / TypeScript / Tailwind CSS).
            </p>
          </div>

          <div className="flex flex-col gap-1.5 sm:w-72">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Preview Nama Tamu (?to=...)
            </label>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Contoh: Bapak Budi & Ibu"
              className="px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm text-stone-800 focus:outline-none focus:border-amber-600 shadow-2xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {proTemplates.map((tpl) => (
            <div
              key={tpl.id}
              className="rounded-2xl border border-amber-300/80 overflow-hidden bg-white shadow-sm hover:shadow-lg hover:border-amber-500/80 transition-all flex flex-col"
            >
              <div className="h-44 bg-stone-200 relative overflow-hidden flex items-center justify-center">
                <img
                  src={tpl.thumbnail}
                  alt={tpl.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-0.5 rounded-md bg-black/65 backdrop-blur-sm text-[10px] text-white font-semibold tracking-wide">
                    PRO #{tpl.tierNumber}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-gradient-to-r from-amber-600 to-yellow-500 text-white shadow-xs">
                    <Crown className="w-2.5 h-2.5" />
                    <span>PRO TIER</span>
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="mb-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-700/85">
                    {tpl.theme}
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-stone-900 mt-1">
                    {tpl.name}
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">{tpl.couple}</p>
                </div>

                <button
                  onClick={() => onSelectTemplate(tpl.id, guestName)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 bg-stone-900 hover:bg-amber-900 text-amber-100 shadow-sm"
                >
                  <span>Buka Undangan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
