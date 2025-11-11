import { Quote, TrendingUp, Users, Award } from 'lucide-react';

export function Testimonials() {
  const getInitials = (name: string) => {
    const parts = name.trim().split(/\s+/);
    const first = parts[0]?.[0] ?? '';
    const lastRaw = parts.length > 1 ? parts[parts.length - 1] : '';
    const last = (lastRaw.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, '')[0] ?? '');
    return (first + last).toUpperCase();
  };
  const testimonials = [
    {
      name: 'Marco R.',
      text: 'Grazie a Rita ho imparato a correggere la mia postura e ora mi alleno senza dolori. I risultati sono evidenti!',
      image: '/avatar.svg',
    },
    {
      name: 'Giulia S.',
      text: 'Il programma personalizzato di Rita mi ha aiutato a raggiungere obiettivi che credevo impossibili. Professionalità al top!',
      image: '/avatar.svg',
    },
    {
      name: 'Luca M.',
      text: 'Seguire Rita anche a distanza è stato fantastico. Il supporto costante e le schede dettagliate fanno davvero la differenza.',
      image: '/avatar.svg',
    },
  ];

  const stats = [
    {
      icon: Users,
      value: '+50',
      label: 'Clienti seguiti',
    },
    {
      icon: TrendingUp,
      value: '80%',
      label: 'Miglioramento mobilità medio',
    },
    {
      icon: Award,
      value: '100%',
      label: 'Soddisfazione clienti',
    },
  ];

  return (
    <section className="py-20 bg-slate-50" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Risultati reali
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            La soddisfazione dei miei clienti è la mia migliore referenza
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon size={32} className="text-red-600" />
                </div>
                <div className="text-4xl font-bold text-slate-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <Quote size={32} className="text-red-500 mb-4" />
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center">
                  <span className="font-bold text-slate-900">
                    {getInitials(testimonial.name)}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">Cliente</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
