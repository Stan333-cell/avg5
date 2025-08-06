import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Instagram, 
  Youtube,
  Wrench
} from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { label: 'Acasă', id: 'hero' },
    { label: 'Despre Noi', id: 'despre' },
    { label: 'Servicii', id: 'servicii' },
    { label: 'Galerie', id: 'galerie' },
    { label: 'Testimoniale', id: 'testimoniale' },
    { label: 'FAQ', id: 'faq' },
  ];

  const services = [
    'Vopsitorie Auto',
    'Tinichigerie',
    'Polish & Detailing',
    'Service Mecanic',
    'Vulcanizare',
    'Consultanță Auto'
  ];

  return (
    <footer id="contact" className="bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <Wrench className="h-8 w-8 text-[#1DBF73] mr-2" />
              <span className="text-2xl font-bold">AVG GARAGE</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Atelierul auto de încredere din Cristești, Iași. 
              Servicii premium de vopsitorie, tinichigerie și reparații auto 
              cu garanție și rezultate de excepție.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com/avggarage"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-700 hover:bg-[#1DBF73] rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/avggarage"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-700 hover:bg-[#1DBF73] rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com/@avggarage"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-700 hover:bg-[#1DBF73] rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Link-uri Rapide</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-[#1DBF73] transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Serviciile Noastre</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-gray-300">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-[#1DBF73] mr-3 mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <p>Strada Principală, Nr. 123</p>
                  <p>Cristești, Iași, România</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-[#1DBF73] mr-3 flex-shrink-0" />
                <a 
                  href="tel:+40750123456" 
                  className="text-gray-300 hover:text-[#1DBF73] transition-colors duration-300"
                >
                  +40 750 123 456
                </a>
              </div>
              
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-[#1DBF73] mr-3 flex-shrink-0" />
                <a 
                  href="mailto:contact@avggarage.ro" 
                  className="text-gray-300 hover:text-[#1DBF73] transition-colors duration-300"
                >
                  contact@avggarage.ro
                </a>
              </div>
              
              <div className="flex items-start">
                <Clock className="h-5 w-5 text-[#1DBF73] mr-3 mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <p>Luni - Vineri: 08:00 - 18:00</p>
                  <p>Sâmbătă: 08:00 - 14:00</p>
                  <p>Duminică: Închis</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 AVG GARAGE. Toate drepturile rezervate.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <button className="hover:text-[#1DBF73] transition-colors duration-300">
                Politica de Confidențialitate
              </button>
              <button className="hover:text-[#1DBF73] transition-colors duration-300">
                Termeni și Condiții
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;