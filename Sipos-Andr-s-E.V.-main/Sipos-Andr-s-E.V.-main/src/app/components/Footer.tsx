import { Link } from "react-router";
import { Zap, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  const serviceAreas = ["Budapest", "Pest megye"];

  const quickLinks = [
    { href: "/residential", label: "Lakossági Szolgáltatások" },
    { href: "/commercial", label: "Kereskedelmi Szolgáltatások" },
    { href: "/specialty", label: "Speciális Szolgáltatások" },
    { href: "/emergency", label: "Sürgősségi Elhárítás" },
  ];

  return (
    <footer className="bg-[var(--vie-charcoal)] text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Zap className="h-6 w-6 text-[var(--vie-gold)]" fill="currentColor" />
              <span className="font-bold text-lg">Sipos András E.V.</span>
            </Link>
            <p className="text-sm text-gray-300 mb-4">
              Budapest és Pest megye megbízható villanyszerelője. Engedéllyel rendelkező, biztosított és 0-24 elérhető.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a href="tel:+36-30-123-4567" className="flex items-center gap-2 text-gray-300 hover:text-[var(--vie-gold)] transition-colors">
                <Phone className="h-4 w-4" />
                <span>+36 30 123 4567</span>
              </a>
              <a href="mailto:info@siposandras.hu" className="flex items-center gap-2 text-gray-300 hover:text-[var(--vie-gold)] transition-colors">
                <Mail className="h-4 w-4" />
                <span>info@siposandras.hu</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-[var(--vie-gold)]">Gyorslinkek</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-300 hover:text-[var(--vie-gold)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-[var(--vie-gold)]">Szolgáltatási Területek</h3>
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-1 text-[var(--vie-dusty-teal)] flex-shrink-0" />
              <div className="text-sm text-gray-300">
                {serviceAreas.map((area, index) => (
                  <span key={area}>
                    {area}
                    {index < serviceAreas.length - 1 && " • "}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-[var(--vie-gold)]">Nyitvatartás</h3>
            <div className="text-sm text-gray-300 space-y-1">
              <p>Hétfő - Péntek: 8:00 - 18:00</p>
              <p>Szombat: 9:00 - 16:00</p>
              <p>Vasárnap: Csak Sürgősségi Esetben</p>
              <p className="text-destructive font-medium mt-2">0-24 Sürgősségi Szolgáltatás</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Sipos András E.V. Minden jog fenntartva.
          </p>
          <div className="flex gap-4 text-sm text-gray-400">
            <a href="#" className="hover:text-[var(--vie-gold)] transition-colors">Adatvédelmi Irányelvek</a>
            <span>•</span>
            <a href="#" className="hover:text-[var(--vie-gold)] transition-colors">Felhasználási Feltételek</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
