import { CheckCircle2 } from 'lucide-react';

export function WhyImportant() {
  const reasons = [
    {
      title: 'Postura efficiente',
      description:
        'Una buona postura favorisce l\'efficienza del movimento e riduce il carico articolare.',
    },
    {
      title: 'Mobilità sicura',
      description:
        'La mobilità è la base per esprimere forza in modo sicuro e funzionale.',
    },
    {
      title: 'Benessere globale',
      description:
        'Il bodybuilding non è solo estetica: è forza, disciplina, controllo e benessere globale.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Perché lavorare su postura, mobilità e forza
            </h2>

            <div className="space-y-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <CheckCircle2 size={28} className="text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-red-50 rounded-xl border-l-4 border-red-600">
              <p className="text-lg text-slate-800 font-medium">
                Un approccio integrato che combina forza, mobilità e postura è la chiave per
                ottenere risultati duraturi e prevenire infortuni.
              </p>
            </div>
          </div>

          <div className="relative">
            <img
              src="/postura.jpeg"
              alt="Postura e mobilità"
              className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
