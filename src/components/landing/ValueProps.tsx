import { Leaf, Award, Sprout } from "lucide-react";

export default function ValueProps() {
  const props = [
    {
      icon: Award,
      title: "Genética Certificada",
      description: "Lombrices rojas californianas puras (Eisenia fetida). Sin mezclas, sin especies invasoras, garantizando la máxima eficiencia de compostaje."
    },
    {
      icon: Sprout,
      title: "Climatización de 60 Días",
      description: "Cada núcleo pasa por un proceso de adaptación riguroso para asegurar una tasa de supervivencia del 100% al llegar a tu hogar."
    },
    {
      icon: Leaf,
      title: "Asesoría Experta",
      description: "No solo te vendemos lombrices. Te acompañamos en el proceso con guías detalladas y soporte directo para que tu compostera prospere."
    }
  ];

  return (
    <section className="py-24 bg-linen relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-clay/5 rounded-full blur-3xl -mr-32 -mt-32" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-6">
            No Todas las Lombrices Son Iguales
          </h2>
          <p className="font-body text-lg text-charcoal/80">
            Desde huerteros urbanos en balcones hasta operaciones agrícolas de hectáreas, confiamos en la ciencia y en la paciencia. Porque el compostaje no es magia: es biología bien hecha.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {props.map((prop, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-full bg-moss/10 flex items-center justify-center text-moss mb-6 group-hover:bg-moss group-hover:text-linen transition-all duration-300">
                <prop.icon className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">
                {prop.title}
              </h3>
              <p className="font-body text-charcoal/70 leading-relaxed">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
