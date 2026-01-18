import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-charcoal">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=2070&auto=format&fit=crop"
          alt="Macro view of rich compost soil"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/30 via-transparent to-charcoal/80" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-linen leading-[1.1] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Oro Negro para Tus Plantas. <span className="text-clay italic">Vida para Tu Suelo.</span>
          </h1>
          
          <p className="font-body text-xl md:text-2xl text-linen/90 mb-10 max-w-2xl leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Criamos lombrices californianas de alta pureza, climatizadas y listas para transformar tus residuos orgánicos en el fertilizante más potente de la naturaleza.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <Button className="bg-moss hover:bg-moss/90 text-linen text-lg px-8 py-6 font-sans rounded-none md:rounded-md transition-all hover:scale-105">
              Ver Productos
            </Button>
            <Button variant="outline" className="border-linen/30 text-linen hover:bg-linen hover:text-charcoal text-lg px-8 py-6 font-sans backdrop-blur-sm rounded-none md:rounded-md transition-all">
              Cómo Funciona
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-linen/50 animate-bounce hidden md:block">
        <ArrowDown className="w-6 h-6" />
      </div>
    </section>
  );
}
