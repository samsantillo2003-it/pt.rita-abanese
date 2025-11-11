import { Award, Users, Video, Target } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Award,
      text: 'Specialista in Postural Training',
    },
    {
      icon: Target,
      text: 'Allenamento bodybuilding personalizzato',
    },
    {
      icon: Video,
      text: 'Programmi a distanza e in presenza',
    },
    {
      icon: Users,
      text: 'Miglioramento mobilità, postura, forza',
    },
  ];

  return (
    <section className="py-20 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Chi sono
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Ciao, sono Rita Albanese. Da anni mi dedico al bodybuilding e alla correzione posturale
              perché credo che una buona postura e mobilità siano fondamentali per performare al meglio
              e prevenire infortuni. Ti aiuto a costruire un corpo forte e armonioso, e a mantenerti in salute.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-lg bg-slate-50 hover:bg-red-50 transition-colors duration-300"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                      <Icon size={20} className="text-red-600" />
                    </div>
                    <p className="text-sm font-medium text-slate-800 leading-snug">
                      {feature.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-red-600 rounded-2xl transform rotate-3"></div>
              <img
                src="/foto principale.jpeg"
                alt="Rita Albanese"
                className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
