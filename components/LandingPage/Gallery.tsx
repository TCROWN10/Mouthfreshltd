'use client';

import Image from 'next/image';

const GALLERY_IMAGES = [
  { src: '/Mouthfresh Package Re-Design Original CDR 2.jpg', alt: 'Mouthfresh package design' },
  { src: '/Mouthfresh Package Re-Design Original CDR.jpg', alt: 'Mouthfresh package' },
  { src: '/Mouthfresh ADs 1.png', alt: 'Mouthfresh ad' },
  { src: '/Mouthfresh AD Design 2.png', alt: 'Mouthfresh ad design' },
];

export default function Gallery() {
  return (
    <section id="features" className="py-12 sm:py-16 bg-gray-50 dark:bg-gray-900/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-black dark:text-white text-center">
          Our Products
        </h2>
        <p className="mt-2 text-center text-gray-600 dark:text-gray-400">
          See what we&apos;re all about
        </p>
      </div>

      <div className="relative w-full">
        <div className="flex animate-scroll-left">
          {/* First set */}
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={`a-${i}`}
              className="relative shrink-0 w-[280px] sm:w-[320px] h-[200px] sm:h-[240px] mx-3 rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 280px, 320px"
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={`b-${i}`}
              className="relative shrink-0 w-[280px] sm:w-[320px] h-[200px] sm:h-[240px] mx-3 rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 280px, 320px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
