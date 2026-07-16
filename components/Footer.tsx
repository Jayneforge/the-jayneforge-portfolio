export default function Footer() {
  return (
    <footer className="w-full max-w-6xl mx-auto px-6 py-12 border-t border-latte/20 flex flex-col md:flex-row items-center justify-between gap-6 text-sm mt-20">
      <div className="text-espresso/50">
        &copy; {new Date().getFullYear()} JAYNEFORGE. Built with Next.js & Vercel.
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 font-medium">
        <a href="mailto:thejayneforge@outlook.com" className="hover:text-bronze transition-colors duration-300">
          thejayneforge@outlook.com
        </a>
        <a href="https://github.com/jayneforge" target="_blank" rel="noopener noreferrer" className="hover:text-bronze transition-colors duration-300">
          github.com/jayneforge
        </a>
      </div>
    </footer>
  );
}