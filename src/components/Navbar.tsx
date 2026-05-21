import { useState, useEffect } from 'react';
import { Wind, Menu, X } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/5534999999999?text=Ol%C3%A1%2C%20quero%20agendar%20meu%20voo%20duplo%20de%20paramotor!';

const links = [
  { label: 'Início', href: '#hero' },
  { label: 'Diferenciais', href: '#features' },
  { label: 'Piloto', href: '#sobre' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Galeria', href: '#galeria' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2">
          <Wind className={`w-6 h-6 ${scrolled ? 'text-sky-500' : 'text-white'}`} />
          <span className={`font-extrabold text-lg ${scrolled ? 'text-gray-900' : 'text-white'}`}>
            Paramotor UDI
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`text-sm font-medium transition-colors duration-150 ${
                scrolled ? 'text-gray-600 hover:text-sky-500' : 'text-white/85 hover:text-white'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold px-5 py-2 rounded-full transition-colors duration-150"
          >
            Agendar Voo
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden p-1 ${scrolled ? 'text-gray-800' : 'text-white'}`}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg px-5 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-gray-700 font-medium py-1 hover:text-sky-500 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 bg-orange-500 text-white font-bold text-sm px-5 py-3 rounded-full text-center"
          >
            Agendar Voo
          </a>
        </div>
      )}
    </header>
  );
}
