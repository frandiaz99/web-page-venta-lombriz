import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ShoppingCart } from "lucide-react";
import { useState, useEffect } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(3); // Mock cart count

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#" },
    { name: "Tienda", href: "#shop" },
    { name: "Guía de Cuidados", href: "#guide" },
    { name: "Sobre Nosotros", href: "#about" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-linen/95 backdrop-blur-sm py-3 shadow-sm border-b border-clay/20"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 z-50">
          <div className="w-8 h-8 rounded-full bg-moss flex items-center justify-center text-linen font-serif font-bold text-lg">
            L
          </div>
          <span className={`font-serif text-xl font-bold tracking-tight ${isScrolled ? 'text-charcoal' : 'text-charcoal'}`}>
            Lombriz Viva
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-charcoal hover:text-moss transition-colors font-sans font-medium text-sm"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="relative text-charcoal hover:text-moss hover:bg-clay/10"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-sienna text-linen text-[10px] font-bold flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Button>

          <Button className="hidden md:flex bg-moss hover:bg-moss/90 text-linen font-sans">
            Comprar Ahora
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-charcoal">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-linen w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-8 mt-10">
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="text-2xl font-serif text-charcoal hover:text-moss transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                  <a href="#contact" className="text-2xl font-serif text-charcoal hover:text-moss transition-colors">
                    Contacto
                  </a>
                </nav>
                <Button className="w-full bg-moss hover:bg-moss/90 text-linen font-sans text-lg py-6">
                  Ir a la Tienda
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
