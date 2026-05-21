import { Wind, Instagram, MessageCircle } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/5534999999999?text=Ol%C3%A1%2C%20quero%20agendar%20meu%20voo%20duplo%20de%20paramotor!';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 py-14 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Wind className="w-6 h-6 text-sky-400" />
              <span className="text-white font-extrabold text-lg">Paramotor UDI</span>
            </div>
            <p className="text-sm leading-relaxed">
              Voos duplos de paramotor em Uberlândia e região. Segurança, liberdade e
              experiências inesquecíveis.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Início', href: '#hero' },
                { label: 'Por que Voar Conosco', href: '#features' },
                { label: 'Sobre o Piloto', href: '#sobre' },
                { label: 'Como Funciona', href: '#como-funciona' },
                { label: 'Galeria', href: '#galeria' },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="hover:text-sky-400 transition-colors duration-150"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-green-400 transition-colors duration-150"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp — Agendamentos
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-sky-400 transition-colors duration-150"
                >
                  <Instagram className="w-4 h-4" />
                  Instagram
                </a>
              </li>
              <li className="text-gray-500 text-xs">
                Uberlândia — MG, Brasil
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <span>© {year} Paramotor UDI. Todos os direitos reservados.</span>
          <span>Feito com paixão pelo voo livre.</span>
        </div>
      </div>
    </footer>
  );
}
