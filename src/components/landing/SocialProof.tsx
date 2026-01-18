import { Star } from "lucide-react";

export default function SocialProof() {
  const testimonials = [
    {
      name: "Camila R.",
      role: "Huertera Urbana",
      text: "Llegaron todas vivas y muy activas. En dos meses ya tengo mi primer humus líquido. El kit de inicio es perfecto para departamentos.",
      rating: 5
    },
    {
      name: "Roberto M.",
      role: "Agricultor Orgánico",
      text: "La calidad genética es notable. Compré 3 núcleos para iniciar una cama de compostaje y la reproducción ha sido explosiva. Muy recomendados.",
      rating: 5
    },
    {
      name: "Ana P.",
      role: "Iniciante",
      text: "Tenía miedo de los olores, pero seguí la guía al pie de la letra y funciona perfecto. Es increíble ver cómo reduje mi basura.",
      rating: 4
    }
  ];

  return (
    <section className="py-20 bg-charcoal text-linen relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="max-w-xl">
             <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              La Comunidad Dice
            </h2>
            <div className="flex items-center gap-2">
              <div className="flex text-sienna">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="font-sans text-sm opacity-80">4.9/5 basado en +500 clientes</span>
            </div>
          </div>
          <div className="w-full h-px bg-linen/20 md:hidden" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-linen/5 border border-linen/10 p-8 rounded-xl backdrop-blur-sm hover:bg-linen/10 transition-colors">
              <div className="flex gap-1 text-sienna mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="font-body text-lg text-linen/90 mb-6 italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-sans font-bold text-linen">{t.name}</p>
                <p className="font-sans text-xs text-clay uppercase tracking-wider">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
