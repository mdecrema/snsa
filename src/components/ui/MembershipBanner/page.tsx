// src/components/ui/MembershipBanner.tsx
import Image from 'next/image';
import Link from 'next/link';

interface MembershipBannerProps {
  title?: string;
  buttonText?: string;
  buttonHref?: string;
  imageSrc?: string;
}

export function MembershipBanner({
  title = 'Become a Member of the SNSA',
  buttonText = 'Find out more',
  buttonHref = '/membership',
  imageSrc = '/images/community_3.jpg',
}: MembershipBannerProps) {
  return (
    <div className="relative w-full bg-sixth overflow-hidden min-h-[258px] shadow-sm">
      {/* Immagine a destra: full-bleed fino al bordo destro su desktop */}
      <div className="relative h-56 w-full md:absolute md:inset-y-0 md:right-0 md:w-1/3 md:h-full">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      {/* Contenitore allineato esattamente al margine delle 3 card (max-w-7xl) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full md:w-2/3 py-10 md:py-14 md:pr-12 flex flex-col justify-center items-start text-white min-h-[258px]">
          <h2 className="text-2xl md:text-3xl font-bold leading-snug">
            {title}
          </h2>
          <Link
            href={buttonHref}
            className="mt-5 inline-block px-5 py-2.5 border-2 border-white text-white text-sm hover:bg-white hover:text-sixth transition-colors tracking-widest font-montserrat"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </div>
  );
}