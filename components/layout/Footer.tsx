"use client";

import {
  ArrowRight,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Separator } from "../ui/separator";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log("Newsletter subscription:", email);
      setEmail("");
    }
  };

  const footerSections = [
    {
      title: "Colecciones",
      links: [
        { href: "/colecciones", label: "Todos los productos" },
        { href: "/colecciones", label: "Nuevas llegadas"     },
        { href: "/colecciones", label: "Más vendidos"        },
        { href: "/colecciones", label: "Edición limitada"    },
      ],
    },
    {
      title: "Atención al Cliente",
      links: [
        { href: "/contact", label: "Contáctanos"   },
        { href: "/",        label: "Centro de ayuda" },
        { href: "/",        label: "Envíos"          },
        { href: "/",        label: "Devoluciones"    },
      ],
    },
    {
      title: "Nosotros",
      links: [
        { href: "/nosotros", label: "Nuestra historia" },
        { href: "/",         label: "Artesanos"         },
        { href: "/",         label: "Blog"              },
        { href: "/",         label: "Prensa"            },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: "/", label: "Política de privacidad"  },
        { href: "/", label: "Términos y condiciones"  },
        { href: "/", label: "Política de cookies"     },
      ],
    },
  ];

  return (
    <footer className="bg-[#0c2016] border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Newsletter */}
        <div className="py-12 border-b border-white/10">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-['Cormorant_Garamond'] font-light text-2xl tracking-widest text-white mb-3">
              Únete a la familia Indeleble
            </h3>
            <p className="font-['Cormorant_Garamond'] font-light tracking-wide text-white/55 mb-6">
              Suscríbete para recibir ofertas exclusivas, nuevas colecciones e inspiración.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex max-w-md mx-auto gap-2">
              <Input
                type="email"
                placeholder="Tu correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/[0.07] border-white/20 text-white placeholder:text-white/35 focus-visible:ring-white/30"
                required
              />
              <Button type="submit" className="bg-[#c9963e] hover:bg-[#b8852d] text-white border-none">
                <ArrowRight className="h-4 w-4" />
                <span className="sr-only">Suscribirse</span>
              </Button>
            </form>
          </div>
        </div>

        {/* Links grid */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">

            {/* Brand col */}
            <div className="lg:col-span-2">
              <Link href="/" aria-label="Indeleble Joyería" className="flex flex-row items-center gap-3 no-underline mb-4">
                <img src="/images/ala-plata.svg" alt="Indeleble" className="w-8 h-8 object-contain" />
                <div className="flex flex-col leading-none">
                  <span className="font-['Cormorant_Garamond'] font-light text-[1.1rem] tracking-[0.22em] text-white">
                    INDELEBLE
                  </span>
                  <span className="font-['Cormorant_Garamond'] font-light text-[0.4rem] tracking-[0.5em] text-white/50 uppercase mt-[2px]">
                    Joyería
                  </span>
                </div>
              </Link>

              <p className="font-['Cormorant_Garamond'] font-light tracking-wide text-white/55 mb-6 max-w-sm text-sm leading-relaxed">
                Piezas artesanales que perduran. Cada joya es creada con dedicación,
                para acompañarte en los momentos que nunca olvidarás.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-white/55">
                  <Phone className="h-4 w-4 text-[#c9963e] flex-shrink-0" />
                  {/* WhatsApp */}
                  <Link
                    href="https://wa.me/573176736437"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    +57 317 673 6437
                  </Link>
                </div>
                <div className="flex items-center gap-3 text-sm text-white/55">
                  <Mail className="h-4 w-4 text-[#c9963e] flex-shrink-0" />
                  <Link
                    href="mailto:luisafernandanunez16@gmail.com"
                    className="hover:text-white transition-colors lowercase"
                  >
                    luisafernandanunez16@gmail.com
                  </Link>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex gap-3 mt-6">
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  className="h-9 w-9 rounded-full bg-white/[0.07] hover:bg-[#c9963e] text-white/60 hover:text-white transition-colors"
                >
                  <Link
                    href="https://instagram.com/INDEBLEJOYERIA"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram @INDEBLEJOYERIA"
                  >
                    <Instagram className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <p className="text-white/30 text-xs tracking-widest mt-2 font-['Cormorant_Garamond']">
                @INDEBLEJOYERIA
              </p>
            </div>

            {/* Nav sections */}
            {footerSections.map((section) => (
              <div key={section.title}>
                <h4 className="font-['Cormorant_Garamond'] font-light text-xs tracking-[0.3em] text-white/40 uppercase mb-4">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="font-['Cormorant_Garamond'] font-light text-sm tracking-wide text-white/60 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-white/10" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-white/35 font-['Cormorant_Garamond'] tracking-wide">
            <span>© 2025 Indeleble Joyería™. Hecho con</span>
            <Heart className="h-3 w-3 text-[#c9963e] fill-current" />
            <span>en Colombia.</span>
          </div>

          <div className="flex items-center gap-6 text-xs">
            <Link href="/privacidad" className="font-['Cormorant_Garamond'] tracking-wide text-white/35 hover:text-white/70 transition-colors">
              Privacidad
            </Link>
            <Link href="/terminos" className="font-['Cormorant_Garamond'] tracking-wide text-white/35 hover:text-white/70 transition-colors">
              Términos
            </Link>
            <Link href="/cookies" className="font-['Cormorant_Garamond'] tracking-wide text-white/35 hover:text-white/70 transition-colors">
              Cookies
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}