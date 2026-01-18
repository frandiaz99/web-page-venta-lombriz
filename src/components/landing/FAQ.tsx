import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Play } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      question: "¿Llegan vivas por correo?",
      answer: "Sí. Usamos embalaje térmico con ventilación controlada. Garantizamos 100% de supervivencia o reposición gratuita. Nuestro récord de entrega exitosa es del 99.2%."
    },
    {
      question: "¿Qué pasa si mi compostera huele mal?",
      answer: "Un mal olor indica exceso de humedad o sobrealimentación. Nuestra guía incluye un protocolo de rescate en 48 horas. También ofrecemos soporte por WhatsApp sin costo.",
      hasVideo: true
    },
    {
      question: "¿Cuántas lombrices necesito para mi hogar?",
      answer: "Para una familia de 4 personas: 500-1000 lombrices. Ellas se reproducen rápido — en 3 meses puedes duplicar tu población si las condiciones son óptimas."
    },
    {
      question: "¿Puedo criarlas en clima frío/caluroso?",
      answer: "Las lombrices californianas toleran 5°C a 30°C. Incluimos tips de aislamiento térmico en la guía. En climas extremos, recomendamos ubicación interior."
    },
    {
      question: "¿Cuánto tiempo tarda en producirse humus?",
      answer: "Entre 60-90 días desde que agregas residuos. El proceso es continuo: siempre tendrás humus fresco si alimentas regularmente."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-linen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="sticky top-32">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-6">
              Preguntas Que Todos Hacen <span className="text-clay italic">(Y Deberías Hacer)</span>
            </h2>
            <p className="font-body text-lg text-charcoal/80 mb-8 max-w-md">
              Resolver dudas es parte del proceso. Aquí reunimos las consultas más frecuentes de nuestra comunidad.
            </p>
            <div className="bg-moss/5 border border-moss/20 rounded-xl p-6 inline-block">
              <p className="font-sans font-bold text-moss mb-1">¿Tienes otra duda?</p>
              <p className="font-body text-charcoal/80 text-sm mb-4">Escríbenos directamente a nuestro WhatsApp.</p>
              <a href="#" className="font-sans text-sm font-bold text-sienna hover:underline">
                Chat con un experto →
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-clay/10">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b-clay/20 last:border-0">
                  <AccordionTrigger className="font-serif text-xl font-bold text-charcoal hover:text-moss hover:no-underline text-left py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="font-body text-lg text-charcoal/70 leading-relaxed pb-6">
                    <p className="mb-4">{faq.answer}</p>
                    {faq.hasVideo && (
                      <div className="flex items-center gap-3 p-4 bg-linen rounded-lg border border-clay/20 cursor-pointer hover:bg-clay/10 transition-colors group">
                        <div className="w-10 h-10 rounded-full bg-sienna flex items-center justify-center text-linen group-hover:scale-110 transition-transform">
                          <Play className="w-4 h-4 fill-current" />
                        </div>
                        <div>
                          <p className="font-sans font-bold text-charcoal text-sm">Ver Tutorial en Video</p>
                          <p className="font-sans text-xs text-charcoal/60">1:45 min</p>
                        </div>
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
