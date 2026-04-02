import Header from '@/components/LandingPage/Header';
import Gallery from '@/components/LandingPage/Gallery';
import ScrollToTop from '@/components/LandingPage/ScrollToTop';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Header />

      {/* Hero section with background video */}
      <section id="home" className="relative min-h-[70vh] sm:min-h-[80vh] flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden
        >
          <source src="/Hero-section-Video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40 dark:bg-black/50" aria-hidden />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl drop-shadow-lg">
            <span className="font-funky text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] tracking-wide">
              MOUTHFRESH
            </span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-white/90 max-w-2xl mx-auto drop-shadow">
            Pressed Peppermint.
          </p>
          <p className="mt-4 w-full max-w-6xl mx-auto text-sm sm:text-base text-white font-bold tracking-widest drop-shadow px-6 py-3 rounded-lg backdrop-blur-md bg-white/5 dark:bg-black/20 border-2 border-red-500">
            A product of Mouthfresh Nigeria Limited
          </p>
        </div>
      </section>

      {/* Fresh Breath, Pure Confidence section */}
      <section className="bg-white dark:bg-gray-900 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
            <div className="flex-1 flex flex-col justify-center text-left">
              <h2 className="font-baloo-bhai-2 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                <span className="text-fresh-red">Fresh Breath,</span>
                <br />
                <span className="text-fresh-green">Pure Confidence.</span>
              </h2>
              <p className="font-baloo-bhai-2 mt-6 text-base sm:text-lg text-black dark:text-gray-200 max-w-xl">
                Discover our pressed peppermint mints. Crafted for lasting freshness, designed for your pocket, made for moments that matter.
              </p>
            </div>
            <div className="flex-1 flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-md aspect-square rounded-2xl bg-gray-100 dark:bg-gray-800 p-6 flex items-center justify-center">
                <Image
                  src="/istockphoto-454941873-612x612 1.png"
                  alt="Pressed peppermint mints in a tin"
                  width={612}
                  height={612}
                  className="object-contain w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Benefits you Deserve section */}
      <section id="about" className="relative py-16 sm:py-20 overflow-hidden">
        <Image
          src="/Leaf-image.png"
          alt=""
          fill
          className="object-cover blur-[2px]"
          priority={false}
        />
        <div className="absolute inset-0 bg-green-900/70 dark:bg-green-950/80" aria-hidden />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-baloo-bhai-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-white">
            The Benefits you <span className="text-fresh-red">Deserve</span>
          </h2>
          <p className="font-baloo-bhai-2 mt-4 text-center text-white/95 text-base sm:text-lg max-w-2xl mx-auto">
            Every mint is crafted with care, using only the finest ingredients for your wellbeing.
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="font-baloo-bhai-2 text-lg font-bold">
                <span className="text-fresh-green">100% </span>
                <span className="text-fresh-red">Natural</span>
              </h3>
              <p className="font-baloo-bhai-2 mt-2 text-sm text-black dark:text-gray-200">
                Made with pure peppermint oil and natural ingredients. No artificial flavors.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="font-baloo-bhai-2 text-lg font-bold">
                <span className="text-fresh-green">Long Lasting </span>
                <span className="text-fresh-red">Freshness</span>
              </h3>
              <p className="font-baloo-bhai-2 mt-2 text-sm text-black dark:text-gray-200">
                Our pressed formula releases freshness gradually for hours of confidence.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="font-baloo-bhai-2 text-lg font-bold">
                <span className="text-fresh-green">Instant </span>
                <span className="text-fresh-red">Relief</span>
              </h3>
              <p className="font-baloo-bhai-2 mt-2 text-sm text-black dark:text-gray-200">
                Quick-dissolving technology provides immediate breath freshening.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="font-baloo-bhai-2 text-lg font-bold">
                <span className="text-fresh-green">Sugar </span>
                <span className="text-fresh-red">Free</span>
              </h3>
              <p className="font-baloo-bhai-2 mt-2 text-sm text-black dark:text-gray-200">
                Zero sugar, zero guilt. Perfect for health-conscious individuals.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="font-baloo-bhai-2 text-lg font-bold">
                <span className="text-fresh-green">Enamel </span>
                <span className="text-fresh-red">Safe</span>
              </h3>
              <p className="font-baloo-bhai-2 mt-2 text-sm text-black dark:text-gray-200">
                Gentle on teeth with added calcium for stronger enamel protection.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="font-baloo-bhai-2 text-lg font-bold">
                <span className="text-fresh-green">Hydrating </span>
                <span className="text-fresh-red">Formula</span>
              </h3>
              <p className="font-baloo-bhai-2 mt-2 text-sm text-black dark:text-gray-200">
                Contains xylitol to keep your mouth moisturized and healthy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Loved by Thousands - Testimonials */}
      <section className="bg-white dark:bg-gray-900 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-baloo-bhai-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-fresh-green text-center uppercase tracking-wide">
            Loved by Thousands
          </h2>
          <p className="font-baloo-bhai-2 mt-3 text-center text-black dark:text-gray-200 text-base sm:text-lg max-w-xl mx-auto">
            Join the Mouthfresh community and experience the difference.
          </p>
          <div className="mt-10 flex flex-col md:flex-row gap-6 lg:gap-8 items-stretch justify-center">
            <div className="flex-1 flex flex-col bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 min-w-0">
              <div className="flex gap-0.5 mb-4" aria-label="5 stars">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-5 h-5 text-fresh-red shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="font-baloo-bhai-2 text-black dark:text-gray-200 text-sm sm:text-base flex-1">
                Finally, a mint that actually lasts! I keep a tin in my purse and one at my desk. Can&apos;t live without them now.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#007E28] flex items-center justify-center text-white font-baloo-bhai-2 font-bold text-lg shrink-0">
                  SM
                </div>
                <div>
                  <p className="font-baloo-bhai-2 font-bold text-fresh-green">Sarah Modupe</p>
                  <p className="font-baloo-bhai-2 text-sm text-black dark:text-gray-300">Marketing Executive</p>
                </div>
              </div>
            </div>
            <div className="flex-1 flex flex-col bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 min-w-0">
              <div className="flex gap-0.5 mb-4" aria-label="5 stars">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-5 h-5 text-fresh-red shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="font-baloo-bhai-2 text-black dark:text-gray-200 text-sm sm:text-base flex-1">
                The natural ingredients make all the difference. My dentist even noticed the improvement in my oral health!
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#007E28] flex items-center justify-center text-white font-baloo-bhai-2 font-bold text-lg shrink-0">
                  OJ
                </div>
                <div>
                  <p className="font-baloo-bhai-2 font-bold text-fresh-green">Olushola James</p>
                  <p className="font-baloo-bhai-2 text-sm text-black dark:text-gray-300">Gym Instructor</p>
                </div>
              </div>
            </div>
            <div className="flex-1 flex flex-col bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 min-w-0">
              <div className="flex gap-0.5 mb-4" aria-label="5 stars">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-5 h-5 text-fresh-red shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="font-baloo-bhai-2 text-black dark:text-gray-200 text-sm sm:text-base flex-1">
                As someone with dietary restrictions, finding a sugar-free mint this delicious is a game-changer.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#007E28] flex items-center justify-center text-white font-baloo-bhai-2 font-bold text-lg shrink-0">
                  ER
                </div>
                <div>
                  <p className="font-baloo-bhai-2 font-bold text-fresh-green">Emily Robins</p>
                  <p className="font-baloo-bhai-2 text-sm text-black dark:text-gray-300">Nutritionist</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Gallery />

      {/* Last section: Ingredients + Footer */}
      <footer id="discover" className="relative bg-red-950/90 dark:bg-red-950/95 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-[url('/Mouthfresh%20ADs%201.png')] bg-cover bg-center" aria-hidden />
        <div className="relative z-10">
          {/* Main content: Ad image + Ingredients */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
              <div className="flex-1 flex justify-center lg:justify-start min-w-0">
                <div className="relative w-full max-w-lg aspect-4/3 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-500/30">
                  <Image
                    src="/Mouthfresh ADs 1.png"
                    alt="Mouthfresh pressed peppermint - freshness in every bite"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
              <div className="flex-1 flex flex-col min-w-0">
                <h2 className="font-baloo-bhai-2 text-xl sm:text-2xl font-bold text-white uppercase tracking-wide mb-6">
                  Only the finest, pure ingredients
                </h2>
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-4 bg-white dark:bg-gray-800 rounded-xl p-4 border-2 border-red-500 text-black dark:text-gray-100">
                    <span className="shrink-0 w-8 h-8 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">100%</span>
                    <div>
                      <h3 className="font-baloo-bhai-2 font-bold text-lg">Peppermint Oil</h3>
                      <p className="font-baloo-bhai-2 text-sm text-black dark:text-gray-300">Pure, cold-pressed peppermint for authentic freshness.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 bg-red-600 dark:bg-red-700 rounded-xl p-4 border-2 border-white text-white">
                    <span className="shrink-0 w-8 h-8 rounded-full bg-white text-red-600 text-xs font-bold flex items-center justify-center">Natural</span>
                    <div>
                      <h3 className="font-baloo-bhai-2 font-bold text-lg">Xylitol</h3>
                      <p className="font-baloo-bhai-2 text-sm opacity-95">Plant-based sweetener that&apos;s kind to your teeth.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 bg-white dark:bg-gray-800 rounded-xl p-4 border-2 border-red-500 text-black dark:text-gray-100">
                    <span className="shrink-0 w-8 h-8 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">Added</span>
                    <div>
                      <h3 className="font-baloo-bhai-2 font-bold text-lg">Calcium</h3>
                      <p className="font-baloo-bhai-2 text-sm text-black dark:text-gray-300">Strengthens enamel with every mint.</p>
                    </div>
                  </div>
                </div>
                <p className="font-baloo-bhai-2 mt-6 text-white/90 text-sm sm:text-base">
                  We believe in transparency. Every ingredient is carefully selected for purity, efficacy, and your health.
                </p>
              </div>
            </div>
          </div>

          {/* Footer bar: social, nav, contact, scroll-to-top */}
          <div className="border-t border-red-800/50 bg-red-950 dark:bg-black/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border-2 border-white/60 flex items-center justify-center text-white hover:border-white hover:bg-white/10 transition-colors" aria-label="Instagram">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.919-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.919.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border-2 border-white/60 flex items-center justify-center text-white hover:border-white hover:bg-white/10 transition-colors" aria-label="LinkedIn">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border-2 border-white/60 flex items-center justify-center text-white hover:border-white hover:bg-white/10 transition-colors" aria-label="Facebook">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border-2 border-white/60 flex items-center justify-center text-white hover:border-white hover:bg-white/10 transition-colors" aria-label="TikTok">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.09 3.5 2.97 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
                </a>
              </div>
              <nav className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-white/80 font-baloo-bhai-2 text-sm">
                <a href="#home" className="hover:text-white transition-colors">Home</a>
                <a href="#about" className="hover:text-white transition-colors">About</a>
                <a href="#discover" className="hover:text-white transition-colors">Contact</a>
                <a href="#features" className="hover:text-white transition-colors">Gallery</a>
              </nav>
              <div className="flex items-center gap-4">
                <a href="#discover" className="font-baloo-bhai-2 px-6 py-2.5 rounded-full bg-red-500 hover:bg-red-600 text-white font-bold text-sm transition-colors">
                  Contact Us
                </a>
                <ScrollToTop />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
