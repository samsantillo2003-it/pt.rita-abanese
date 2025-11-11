import { Instagram, Facebook, Mail, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Rita Albanese</h3>
            <p className="text-gray-400 leading-relaxed">
              Personal Trainer & Postural Specialist dedicata al tuo benessere fisico e alla tua
              salute posturale.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contatti</h4>
            <div className="space-y-3">
              <a
                href="mailto:info@ritaalbanese.com"
                className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Mail size={18} />
                info@ritaalbanese.com
              </a>
              <a
                href="tel:+390123456789"
                className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Phone size={18} />
                +39 012 345 6789
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Seguimi</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/ritaalbanese"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors duration-300"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/ritaalbanese"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors duration-300"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} Rita Albanese. Tutti i diritti riservati.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
              Termini e Condizioni
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
