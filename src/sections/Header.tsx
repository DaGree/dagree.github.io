import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { navItems } from '../data/resume';
import { useActiveSection } from '../hooks/useActiveSection';

const sectionIds = navItems.map((n) => n.id);

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-[#111827] font-semibold text-lg tracking-tight hover:text-[#6D5DF6] transition-colors"
          >
            Даниил Иванов
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? 'text-[#6D5DF6] bg-[#6D5DF6]/5'
                    : 'text-[#4B5563] hover:text-[#111827] hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://t.me/DaGree"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#4B5563] hover:text-[#6D5DF6] transition-colors"
            >
              Telegram
            </a>
            <a
              href="./resume-product-manager.docx"
              download
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#111827] text-white text-sm font-medium rounded-xl hover:bg-[#2d2f36] transition-colors"
            >
              <Download size={14} />
              Резюме
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#111827]"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-all ${
                  activeSection === item.id
                    ? 'text-[#6D5DF6] bg-[#6D5DF6]/5'
                    : 'text-[#4B5563] hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 border-t border-gray-100 mt-3">
              <a
                href="https://t.me/DaGree"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3 text-[#4B5563] hover:text-[#6D5DF6]"
              >
                Написать в Telegram
              </a>
              <a
                href="./resume-product-manager.docx"
                download
                className="flex items-center gap-2 px-4 py-3 text-[#4B5563] hover:text-[#6D5DF6]"
              >
                Скачать резюме
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
