import { Button } from "@/components/ui/button";
import { ArrowRight, Instagram, Mail, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

export default function Footer() {
  return (
    <footer className="bg-moss text-linen pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        {/* Lead Magnet Section */}
        <div className="bg-linen text-charcoal p-8 md:p-12 rounded-2xl relative overflow-hidden mb-20 shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-clay/20 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-moss/10 rounded-full -ml-32 -mb-32 blur-3xl" />
          
          <div className="grid md:grid-cols-2 gap-12 relative z-10 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-moss">
                Descarga Gratis: Vermicompostaje en 5 Pasos
              </h2>
              <p className="font-body text-lg text-charcoal/80 mb-6">
                Aprende a montar tu primera compostera, evitar errores comunes y cosechar humus en menos de 90 días. Sin tecnicismos. Solo lo que funciona.
              </p>
              <ul className="space-y-2 mb-6">
                {["Guía paso a paso", "Lista de alimentos permitidos", "Protocolo de emergencia"].map((item) => (
                  <li key={item} className="flex items-center gap-2 font-sans text-sm font-medium text-moss">
                    <div className="w-1.5 h-1.5 rounded-full bg-sienna" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white/50 backdrop-blur-sm p-6 rounded-xl border border-clay/20">
              <form className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <Input 
                    placeholder="Tu Nombre" 
                    className="bg-linen border-clay/30 focus-visible:ring-moss text-charcoal placeholder:text-charcoal/50" 
                  />
                  <Input 
                    type="email" 
                    placeholder="Tu Email" 
                    className="bg-linen border-clay/30 focus-visible:ring-moss text-charcoal placeholder:text-charcoal/50" 
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="tips" className="border-moss/50 data-[state=checked]:bg-moss data-[state=checked]:text-linen" />
                  <label
                    htmlFor="tips"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-charcoal/80"
                  >
                    Quiero recibir tips semanales de compostaje
                  </label>
                </div>
                <Button className="w-full bg-sienna hover:bg-sienna/90 text-linen font-sans py-6 text-lg">
                  Descargar Guía Gratis
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-linen/10 pb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-linen flex items-center justify-center text-moss font-serif font-bold text-lg">
                L
              </div>
              <span className="font-serif text-xl font-bold tracking-tight">
                Lombriz Viva
              </span>
            </div>
            <p className="font-body text-linen/80 max-w-xs">
              Ciencia y paciencia para tu suelo. Transformando residuos en vida, un núcleo a la vez.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-lg text-clay">Explorar</h4>
            <ul className="space-y-2">
              {["Tienda", "Guía de Cuidados", "Blog", "Preguntas Frecuentes"].map((link) => (
                <li key={link}>
                  <a href="#" className="font-sans text-linen/70 hover:text-linen transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-lg text-clay">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-linen/70">
                <Mail className="w-5 h-5 text-clay" />
                <a href="mailto:hola@lombrizviva.cl" className="hover:text-linen">hola@lombrizviva.cl</a>
              </li>
              <li className="flex items-center gap-3 text-linen/70">
                <MessageCircle className="w-5 h-5 text-clay" />
                <a href="#" className="hover:text-linen">+56 9 1234 5678</a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-lg text-clay">Síguenos</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-linen/20 flex items-center justify-center text-linen hover:bg-clay hover:border-clay transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              {/* Add more social icons as needed */}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-linen/50 font-sans">
          <p>&copy; {new Date().getFullYear()} Lombriz Viva. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-linen transition-colors">Términos y Condiciones</a>
            <a href="#" className="hover:text-linen transition-colors">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
