import { ArrowRight } from 'lucide-react';

export function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      <div className="absolute inset-0 bg-[url('/motivazione.jpg')] bg-cover bg-center opacity-30"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Rita Albanese
        </h1>
        <p className="text-xl md:text-2xl text-red-500 mb-4 font-semibold">
          Personal Trainer & Postural Specialist
        </p>
        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Bodybuilding, mobilità e postura: la combinazione vincente per un corpo forte, sano e bilanciato
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <button
            onClick={scrollToContact}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Prenota una consulenza gratuita
            <ArrowRight size={20} />
          </button>
        </div>

        <div className="text-gray-400 text-sm">
          <a href="mailto:info@ritaalbanese.com" className="hover:text-red-500 transition-colors">
            info@ritaalbanese.com
          </a>
          <span className="mx-3">·</span>
          <a href="tel:+390123456789" className="hover:text-red-500 transition-colors">
            +39 012 345 6789
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
