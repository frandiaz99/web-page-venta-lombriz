import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

type Product = {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  image: string;
  tags: string[];
  description: string;
  features: string[];
  category: "home" | "urban" | "commercial";
};

const products: Product[] = [
  {
    id: "1",
    name: "Balcón Verde",
    subtitle: "Kit Urbano de Inicio",
    price: "$24.990",
    image: "https://images.unsplash.com/photo-1599598425947-2300b4e47855?q=80&w=800&auto=format&fit=crop",
    tags: ["Urbano", "Principiantes"],
    category: "urban",
    description: "Ideal para apartamentos y espacios reducidos. Transforma tus residuos de cocina en abono sin olores ni complicaciones.",
    features: ["500 Lombrices Californianas", "Compostera compacta 30L", "Guía digital de inicio", "Sustrato inicial"]
  },
  {
    id: "2",
    name: "Escala Comercial",
    subtitle: "Núcleo Profesional",
    price: "$150.000",
    image: "https://images.unsplash.com/photo-1622383563227-0440113a0ea0?q=80&w=800&auto=format&fit=crop",
    tags: ["Agricultura", "Gran Escala"],
    category: "commercial",
    description: "Para agricultores y proyectos comunitarios. Maximiza tu producción de humus con genética de alto rendimiento.",
    features: ["5.000 Lombrices seleccionadas", "Manual de operación comercial", "Asesoría técnica 1h", "Envío prioritario"]
  },
  {
    id: "3",
    name: "Humus Premium",
    subtitle: "Fertilizante Orgánico",
    price: "$8.990",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=800&auto=format&fit=crop",
    tags: ["Todo Uso", "Listo para usar"],
    category: "home",
    description: "El oro negro listo para tus plantas. Cernido fino, libre de impurezas y cargado de nutrientes.",
    features: ["Saco de 5kg", "pH balanceado", "Rico en ácidos húmicos", "Certificado orgánico"]
  }
];

export default function ProductCatalog() {
  const [filter, setFilter] = useState<"all" | "urban" | "commercial" | "home">("all");

  const filteredProducts = filter === "all" 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <section id="shop" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-4xl font-bold text-charcoal mb-4">
              Catálogo de Productos
            </h2>
            <p className="font-body text-lg text-charcoal/70">
              Selecciona la solución que mejor se adapte a tu espacio y objetivos.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "Todos" },
              { id: "urban", label: "Urbano" },
              { id: "home", label: "Hogar" },
              { id: "commercial", label: "Comercial" },
            ].map((f) => (
              <Button
                key={f.id}
                variant={filter === f.id ? "default" : "outline"}
                onClick={() => setFilter(f.id as any)}
                className={`
                  ${filter === f.id ? "bg-moss text-linen" : "text-charcoal border-clay/30 hover:bg-clay/10"}
                  font-sans rounded-full px-6 transition-all
                `}
              >
                {f.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group relative bg-linen rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-clay/30 hover:-translate-y-1">
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.tags.map(tag => (
                    <Badge key={tag} className="bg-white/90 text-charcoal hover:bg-white backdrop-blur-sm font-sans font-normal">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                {/* Quick Add Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center">
                   <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-white/90 text-charcoal hover:bg-white backdrop-blur-sm shadow-lg font-sans">
                        Ver Detalles Rápidos
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-linen sm:max-w-[600px] border-none p-0 overflow-hidden flex flex-col md:flex-row gap-0">
                      <div className="w-full md:w-1/2 h-64 md:h-auto bg-gray-100">
                         <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
                      </div>
                      <div className="p-8 w-full md:w-1/2 flex flex-col justify-center">
                        <h3 className="font-serif text-2xl font-bold text-charcoal mb-2">{product.name}</h3>
                        <p className="font-sans text-moss font-medium mb-4">{product.price}</p>
                        <p className="font-body text-charcoal/80 mb-6 text-sm">{product.description}</p>
                        <ul className="space-y-2 mb-6">
                           {product.features.slice(0, 3).map((f, i) => (
                             <li key={i} className="text-xs font-sans text-charcoal/70 flex items-center gap-2">
                               <div className="w-1 h-1 bg-moss rounded-full" /> {f}
                             </li>
                           ))}
                        </ul>
                        <Button className="w-full bg-moss hover:bg-moss/90 text-linen">
                          Añadir al Carrito
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-charcoal group-hover:text-moss transition-colors">
                      {product.name}
                    </h3>
                    <p className="font-sans text-sm text-charcoal/60">
                      {product.subtitle}
                    </p>
                  </div>
                  <span className="font-sans font-bold text-lg text-moss">
                    {product.price}
                  </span>
                </div>
                
                <div className="w-full h-px bg-clay/20 my-4" />
                
                <ul className="space-y-2 mb-6">
                  {product.features.slice(0, 2).map((feature, i) => (
                    <li key={i} className="font-body text-sm text-charcoal/70 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-clay" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button variant="outline" className="w-full border-clay/30 hover:bg-moss hover:text-linen hover:border-moss transition-all group-hover:bg-moss group-hover:text-linen group-hover:border-moss">
                  Añadir al Carrito <ShoppingCart className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
