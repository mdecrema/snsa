'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import {
  Search,
  MapPin,
  ExternalLink,
  CheckCircle2,
  ArrowUpRight,
  X,
} from 'lucide-react';
import type { Member, MemberCategory } from '@/app/generated/prisma';
import CtaBanner from '@/src/components/ui/CtaBanner/page';
import PageHeader from '@/src/components/ui/PageHeader/page';

export type MemberWithCategory = Member & {
  category: MemberCategory;
};

interface MembersClientDirectoryDict {
  pageHeader: {
    title: string;
    subtitle: string;
    description: string;
  };
  memberList: {
    searchBar: {
      [key: string]: string;
      placeholder: string;
      filterBy: string;
      all: string;
      brands: string;
      laboratories: string;
      professionals: string;
      retailers: string;
      partners: string;
      found: string;
      certifiedMembers: string;
      noMembersFound: string;
      filtersReset: string;
    };
    memberCard?: {
      discover?: string;
      visitWebsite?: string;
      close?: string;
      memberSince?: string;
    };
  };
  ctaBanner: {
    title: string;
    subtitle: string;
    buttonText: string;
  };
}

interface Props {
  initialCategories: MemberCategory[];
  initialMembers: MemberWithCategory[];
  dict: MembersClientDirectoryDict;
}

export default function MembersClientDirectory({
  initialCategories,
  initialMembers,
  dict,
}: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeMember, setActiveMember] = useState<MemberWithCategory | null>(null);

  // Chiusura modale con tasto ESC e blocco scroll della pagina sottostante
  useEffect(() => {
    if (!activeMember) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveMember(null);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeMember]);

  const filteredMembers = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return initialMembers.filter((member) => {
      const matchesCategory =
        selectedCategory === 'ALL' || member.category.name === selectedCategory;

      if (!query) return matchesCategory;

      const matchesSearch =
        member.name.toLowerCase().includes(query) ||
        member.location.toLowerCase().includes(query) ||
        member.description.toLowerCase().includes(query) ||
        (member.title?.toLowerCase().includes(query) ?? false) ||
        (member.subtitle?.toLowerCase().includes(query) ?? false);

      return matchesCategory && matchesSearch;
    });
  }, [initialMembers, searchQuery, selectedCategory]);

  const cardLabels = {
    discover: dict.memberList.memberCard?.discover ?? 'Scopri',
    visitWebsite: dict.memberList.memberCard?.visitWebsite ?? 'Visita il sito',
    close: dict.memberList.memberCard?.close ?? 'Chiudi',
    memberSince: dict.memberList.memberCard?.memberSince ?? 'Socio dal',
  };

  return (
    <div className="min-h-screen pb-20">
      <PageHeader
        title={dict.pageHeader.title}
        subtitle={dict.pageHeader.subtitle}
        description={dict.pageHeader.description}
        quickActions={[
          { label: 'Home', href: '/', variant: 'filled' },
          { label: 'Membership', href: '/membership', variant: 'outlined' },
        ]}
      />

      {/* SECTION 1: SEARCH & FILTER BAR */}
      <section className="max-w-6xl mx-auto pt-10 pb-6 px-6">
        <div className="bg-white p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 font-inter" />
            <input
              type="text"
              placeholder={dict.memberList.searchBar.placeholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 text-[#1A1A1A] placeholder-gray-400 font-inter focus:outline-none focus:border-[#004282] transition-all text-sm font-light"
            />
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 mr-2 font-montserrat">
              {dict.memberList.searchBar.filterBy}
            </span>

            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`px-4 py-2 text-xs font-medium font-inter tracking-wider transition-all cursor-pointer ${
                selectedCategory === 'ALL'
                  ? 'bg-accent text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {dict.memberList.searchBar.all}
            </button>

            {initialCategories.map((cat) => {
              const isActive = selectedCategory === cat.name;
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-4 py-2 text-xs font-medium font-inter tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'bg-accent text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {dict.memberList.searchBar[cat.name] || cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: MEMBER CARDS GRID (Layout originale con banner in alto) */}
      <section className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-3">
          <p className="text-xs uppercase tracking-widest text-gray-500 font-light font-inter">
            {dict.memberList.searchBar.found}{' '}
            <span className="text-accent font-semibold">{filteredMembers.length}</span>{' '}
            {dict.memberList.searchBar.certifiedMembers}
          </p>
        </div>

        {filteredMembers.length === 0 ? (
          <div className="bg-white p-12 text-center border border-dashed border-gray-300">
            <p className="text-gray-500 font-inter italic text-lg">
              {dict.memberList.searchBar.noMembersFound}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('ALL');
              }}
              className="mt-4 text-xs font-semibold text-accent hover:underline uppercase tracking-wider font-inter cursor-pointer"
            >
              {dict.memberList.searchBar.filtersReset}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden min-h-[500px] group"
              >
                <div>
                  {/* Card Header Image Area */}
                  <div
                    onClick={() => setActiveMember(member)}
                    className="relative w-full h-52 bg-accent flex items-center justify-center overflow-hidden border-b border-gray-200 cursor-pointer"
                  >
                    {member.imageUrl ? (
                      <Image
                        src={member.imageUrl}
                        alt={member.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-white/80 select-none p-4 text-center">
                        <span className="text-3xl font-inter tracking-widest uppercase text-blue-100/40">
                          {member.name.substring(0, 2)}
                        </span>
                        <span className="text-[10px] uppercase tracking-widest font-light mt-1 text-blue-200/60">
                          SNSA Certified Member
                        </span>
                      </div>
                    )}

                    {/* Category Tag */}
                    <div className="absolute bottom-4 left-4 z-10">
                      <span className="text-[10px] font-semibold font-montserrat tracking-widest uppercase text-white bg-accent/90 backdrop-blur-md px-3 py-1 shadow-sm">
                        {dict.memberList.searchBar[member.category.name] || member.category.name}
                      </span>
                    </div>

                    {/* Member Since Badge */}
                    <div className="absolute bottom-4 right-4 z-10">
                      <div className="text-[10px] font-montserrat italic text-accent bg-white/95 backdrop-blur-md px-2.5 py-1 shadow-sm">
                        {cardLabels.memberSince} {member.certifiedSince}
                      </div>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 space-y-4">
                    <div className="space-y-1.5">
                      {member.title && (
                        <p className="text-[11px] font-montserrat font-semibold uppercase tracking-widest text-accent">
                          {member.title}
                        </p>
                      )}

                      <h3
                        onClick={() => setActiveMember(member)}
                        className="text-xl font-inter font-medium text-[#1A1A1A] tracking-tight hover:text-accent transition-colors cursor-pointer"
                      >
                        {member.name}
                      </h3>

                      {member.subtitle && (
                        <p className="text-[11px] font-montserrat uppercase tracking-wider text-gray-500">
                          {member.subtitle}
                        </p>
                      )}

                      <div className="flex items-center gap-1.5 font-inter text-xs text-gray-500 font-light pt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                        <span>{member.location}</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600 font-inter font-light leading-relaxed line-clamp-4">
                      {member.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 py-4 border-t border-gray-200 font-inter flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1.5 text-xs font-light text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span className="text-[11px] uppercase tracking-wider">Standard SNSA</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveMember(member)}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium border border-accent text-white bg-accent hover:bg-white hover:text-accent transition-colors cursor-pointer"
                    aria-label={`${cardLabels.discover} ${member.name}`}
                  >
                    <span>{cardLabels.discover}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* MEMBER DETAIL POPUP (Immagine compatta a destra dei titoli, senza tagli/stretch) */}
      {activeMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 sm:p-6"
          onClick={() => setActiveMember(null)}
        >
          <div
            className="bg-white border border-gray-200 shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar con Badge e Tasto Chiudi */}
            <div className="px-6 sm:px-8 py-4 bg-[#FBFBFB] border-b border-gray-200 flex items-center justify-between gap-4 shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-semibold font-montserrat tracking-widest uppercase text-white bg-accent px-3 py-1">
                  {dict.memberList.searchBar[activeMember.category.name] || activeMember.category.name}
                </span>
                <span className="text-[10px] font-montserrat italic text-accent bg-white px-2.5 py-1 border border-gray-200">
                  {cardLabels.memberSince} {activeMember.certifiedSince}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveMember(null)}
                aria-label={cardLabels.close}
                className="p-2 bg-white text-gray-800 hover:bg-accent hover:text-white border border-gray-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Contenuto Scrollabile */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b border-gray-100 pb-6">
                {/* Destra: Immagine / Logo senza ritagli né deformazioni */}
                {activeMember.imageUrl && (
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 bg-[#FBFBFB] border border-gray-200 flex items-center justify-center overflow-hidden">
                    <Image
                      src={activeMember.imageUrl}
                      alt={activeMember.name}
                      fill
                      sizes="128px"
                      className="object-contain p-2"
                    />
                  </div>
                )}
                {/* Sinistra: Titolo, Nome, Sottotitolo e Località */}
                <div className="space-y-1.5 min-w-0 flex-1">
                  {activeMember.title && (
                    <p className="text-xs font-montserrat font-semibold uppercase tracking-widest text-accent">
                      {activeMember.title}
                    </p>
                  )}

                  <h3
                    id="member-modal-title"
                    className="text-2xl sm:text-3xl font-cormorant font-bold text-[#1A1A1A]"
                  >
                    {activeMember.name}
                  </h3>

                  {activeMember.subtitle && (
                    <p className="text-xs font-montserrat uppercase tracking-wider text-gray-500">
                      {activeMember.subtitle}
                    </p>
                  )}

                  <div className="flex items-center gap-1.5 font-inter text-xs text-gray-500 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>{activeMember.location}</span>
                  </div>
                </div>

                
              </div>

              <div className="text-sm text-gray-700 font-inter font-light leading-relaxed whitespace-pre-line">
                {activeMember.description}
              </div>
            </div>

            {/* Footer del Popup */}
            <div className="px-6 sm:px-8 py-4 bg-[#FBFBFB] border-t border-gray-200 flex items-center justify-between shrink-0">
              <button
                type="button"
                onClick={() => setActiveMember(null)}
                className="text-xs font-montserrat uppercase tracking-widest text-gray-500 hover:text-gray-900 cursor-pointer"
              >
                {cardLabels.close}
              </button>

              {activeMember.website && (
                <a
                  href={activeMember.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 text-xs font-montserrat uppercase tracking-widest border border-accent text-white bg-accent hover:bg-white hover:text-accent transition-colors"
                >
                  <span>{cardLabels.visitWebsite}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: CALL TO ACTION BANNER */}
      <CtaBanner
        title={dict.ctaBanner.title}
        subtitle={dict.ctaBanner.subtitle}
        buttonText={dict.ctaBanner.buttonText}
        buttonHref="/membership"
      />
    </div>
  );
}