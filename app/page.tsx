import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col justify-center">
      <section className="w-full max-w-5xl mx-auto px-6 py-16 md:py-28 flex flex-col space-y-8 md:space-y-12">
        
        {/* Warm & Personal Welcome Tag */}
        <div className="inline-flex items-center space-x-3 self-start bg-latte/20 px-4 py-1.5 rounded-full border border-latte/30">
          <span className="w-2.5 h-2.5 rounded-full bg-bronze animate-pulse"></span>
          <span className="text-xs uppercase tracking-widest font-semibold text-espresso/80">Available for Automations & Consulting</span>
        </div>

        {/* Humanized Hero Header */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-7xl font-light tracking-tight leading-tight text-espresso">
            Hi, I&apos;m <span className="font-bold text-espresso">Jayne</span><span className="text-bronze">.</span>
          </h1>
          <p className="text-2xl md:text-4xl font-light tracking-wide text-espresso/90 max-w-3xl leading-relaxed">
            I design and build automated solutions that <span className="relative inline-block text-espresso font-semibold">are unique to you<span className="absolute left-0 bottom-1 w-full h-[3px] bg-bronze/40"></span></span>.
          </p>
        </div>

        {/* Contextual Subtext */}
        <p className="text-lg md:text-xl font-light text-espresso/70 max-w-2xl leading-relaxed">
          I bridge the gap between elegant digital interfaces and complex, automated backend systems. By shaping intuitive flows and forging bulletproof system logic, I turn structural chaos into fluid, hands-free business engines.
        </p>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-8">
          <Link href="/work/booking-engine" className="px-8 py-4 bg-espresso text-alabaster font-medium tracking-wide rounded-md hover:bg-espresso/90 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5">
            Explore My Work
          </Link>
          <Link href="/contact" className="group flex items-center space-x-2 text-espresso font-medium tracking-wide py-4">
            <span>Let&apos;s collaborate</span>
            <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300 text-bronze" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Core Capabilities Section */}
      <section className="w-full bg-latte/10 border-t border-b border-latte/30 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
            
            <div className="space-y-4 group">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-latte/20 text-bronze border border-latte/40 group-hover:bg-bronze group-hover:text-alabaster transition-all duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold tracking-wide text-espresso">Shape & Design</h3>
              <p className="text-espresso/70 font-light leading-relaxed">
                Every detail is deliberate. I craft minimalist, tech-forward user experiences emphasizing functional white space, elegant typography, and interfaces built to balance modern beauty with usability.
              </p>
            </div>

            <div className="space-y-4 group">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-latte/20 text-bronze border border-latte/40 group-hover:bg-bronze group-hover:text-alabaster transition-all duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold tracking-wide text-espresso">Build & Automate</h3>
              <p className="text-espresso/70 font-light leading-relaxed">
                Beneath custom aesthetics sit raw engine logic. I program complex automation workflows using robust node layouts, sync custom APIs, and establish dynamic databases to keep business engines running seamlessly.
              </p>
            </div>

            <div className="space-y-4 group">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-latte/20 text-bronze border border-latte/40 group-hover:bg-bronze group-hover:text-alabaster transition-all duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold tracking-wide text-espresso">Refine & Manage</h3>
              <p className="text-espresso/70 font-light leading-relaxed">
                Execution demands structure. Relying on strict technical project management principles, I audit, iterate, and continuously test pipelines to ensure your systems perform reliably under production load.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}