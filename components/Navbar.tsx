import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="w-full max-w-6xl mx-auto px-6 py-8 md:py-12 flex items-center justify-between">
      <Link href="/" className="text-2xl font-bold tracking-widest text-espresso hover:opacity-85 transition-opacity">
        JAYNEFORGE<span className="text-bronze">.</span>
      </Link>
      <nav className="hidden md:flex items-center space-x-12 text-sm font-medium tracking-wider uppercase">
        <Link href="/work/booking-engine" className="hover:text-bronze transition-colors duration-300">Case Study</Link>
        <Link href="/about" className="hover:text-bronze transition-colors duration-300">About & Methodology</Link>
        <Link href="/contact" className="hover:text-bronze transition-colors duration-300">Contact</Link>
      </nav>
      <div className="md:hidden">
        <Link href="/contact" className="text-sm font-medium tracking-wider uppercase border border-espresso px-4 py-2 rounded hover:bg-espresso hover:text-alabaster transition-all">
          Contact
        </Link>
      </div>
    </header>
  );
}