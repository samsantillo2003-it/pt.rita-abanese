import { Activity, Laptop } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Activity,
      title: 'Allenamenti in sala (dal vivo)',
      description:
        'Sessioni in presenza con guida completa: tecnica, mobilità, postura e forza.',
      image: '/motivazione.jpg',
    },
    {
      icon: Laptop,
      title: 'Allenamenti a distanza / Online',
      description:
        'Programmi personalizzati, video-lezioni e supporto continuo ovunque tu sia.',
      image: '/postura.jpeg',
    },
    {
      icon: Activity,
      title: 'Postura & mobilità',
      description:
        'Percorsi mirati per migliorare allineamento, mobilità e prevenzione infortuni.',
      image: '/postura.jpeg',
    },
  ];

  return (
    <section className="py-20 bg-slate-50" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            I miei servizi
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Programmi personalizzati per raggiungere i tuoi obiettivi di fitness e benessere
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                    <Icon size={24} className="text-white" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <button className="text-red-600 font-semibold hover:text-red-700 transition-colors">
                    Scopri di più →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
