'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { ShareButton } from '../ShareButton/page';

interface CommunityCardsDict {
  sectionSubtitle?: string;
  sectionTitle?: string;
  card1: { title: string; description: string; buttonText: string; badge?: string };
  card2: { title: string; description: string; buttonText: string; badge?: string };
  card3: { title: string; description: string; buttonText: string; badge?: string };
}

interface CommunityCardsProps {
  dict: CommunityCardsDict;
}

export default function CommunitCards({ dict }: CommunityCardsProps) {
  const COMMUNITY_DATA = [
    {
      id: 'brands',
      num: '01',
      badge: dict.card1.badge ?? 'Brands & Labs',
      title: dict.card1.title,
      description: dict.card1.description,
      buttonText: dict.card1.buttonText,
      buttonHref: '/membership',
      imageSrc: '/images/microscopio.webp',
    },
    {
      id: 'professionals',
      num: '02',
      badge: dict.card2.badge ?? 'Professionals',
      title: dict.card2.title,
      description: dict.card2.description,
      buttonText: dict.card2.buttonText,
      buttonHref: '/membership',
      imageSrc: '/images/community_2.png',
    },
    {
      id: 'individuals',
      num: '03',
      badge: dict.card3.badge ?? 'Community',
      title: dict.card3.title,
      description: dict.card3.description,
      buttonText: dict.card3.buttonText,
      buttonHref: '/membership',
      imageSrc: '/images/skincare.webp',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto py-16 mt-10 md:py-24 px-4 sm:px-6 lg:px-8">
      {/* Header Editoriale di Introduzione */}
      <div className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-6">

        {/* Suggerimento visivo scroll solo su mobile */}
        <p className="text-[11px] font-montserrat uppercase tracking-widest text-gray-400 md:hidden">
          Swipe →
        </p>
      </div>

      {/*
        Mobile: Carosello orizzontale con snap (w-[85vw])
        Desktop (md+): Griglia classica a 3 colonne
      */}
      <div className="flex md:grid md:grid-cols-3 gap-6 lg:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none">
        {COMMUNITY_DATA.map((item) => {
          return (
            <div
              key={item.id}
              className="snap-center shrink-0 w-[85vw] sm:w-[70vw] md:w-full group relative bg-white border border-gray-200 border-b-4 border-b-transparent hover:border-b-accent shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between overflow-hidden md:hover:-translate-y-1.5"
            >
              <div className="w-full">
                {/* Immagine con Overlay e Badge Profilo */}
                <div className="relative w-full h-56 sm:h-60 overflow-hidden bg-accent">
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 768px) 85vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Sfumatura leggera in basso per stacco netto */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none" />

                  {/* Numero editoriale in alto a sinistra */}
                  {/* <div className="absolute top-4 left-4 z-10">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 bg-white/90 backdrop-blur-xs text-gray-900">
                      {item.num}
                    </span>
                  </div> */}

                  {/* Pulsante di condivisione posizionato in alto a destra */}
                  <div className="absolute top-3 right-3 z-20">
                    <ShareButton
                      title={item.title}
                      text={item.description}
                      url=""
                    />
                  </div>

                  {/* Badge target in basso a sinistra */}
                  <div className="absolute bottom-4 left-6 z-10">
                    <span className="text-[10px] font-montserrat font-bold uppercase tracking-widest text-white bg-accent/95 px-3 py-1 border border-white/20">
                      {item.badge}
                    </span>
                  </div>
                </div>

                {/* Corpo Testo */}
                <div className="p-6 sm:p-8 space-y-3">
                  <h3 className="text-2xl font-bold font-cormorant text-gray-900 group-hover:text-accent transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm font-inter text-gray-600 font-light leading-relaxed text-left">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Footer Card con CTA interattiva (UNICA area cliccabile per navigare) */}
              <Link
                href={item.buttonHref}
                className="w-full px-6 sm:px-8 py-4 border-t border-gray-100 bg-[#FBFBFB] hover:bg-accent/5 flex items-center justify-between transition-colors mt-auto group/cta"
              >
                <span className="text-xs font-montserrat font-bold uppercase tracking-widest text-accent">
                  {item.buttonText}
                </span>

                <span className="w-8 h-8 flex items-center justify-center border border-gray-200 bg-white text-accent group-hover/cta:bg-accent group-hover/cta:text-white group-hover/cta:border-accent transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                </span>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}