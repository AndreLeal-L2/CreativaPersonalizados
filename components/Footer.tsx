"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle, Heart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="relative border-t border-dark/5 px-6 py-20 sm:px-12 lg:px-20"
    >
      <div
        ref={contentRef}
        className="mx-auto flex max-w-7xl flex-col items-center text-center opacity-0"
      >
        <h3 className="font-display text-3xl font-bold text-dark sm:text-4xl">
          Vamos criar algo
          <span className="text-rose"> juntos?</span>
        </h3>
        <p className="mt-4 max-w-lg text-dark/60">
          Entre em contato pelo WhatsApp e descubra como transformar suas ideias
          em peças únicas e personalizadas.
        </p>

        <a
          href="https://wa.me/5500000000000"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-tiffany px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-lg transition-transform hover:scale-105 hover:bg-tiffany/90"
        >
          <MessageCircle className="h-5 w-5" />
          Falar no WhatsApp
        </a>

        <div className="mt-16 flex w-full flex-col items-center justify-between gap-4 border-t border-dark/5 pt-8 sm:flex-row">
          <span className="text-sm text-dark/50">
            © 2024 Criativa Personalizados. Todos os direitos reservados.
          </span>
          <span className="flex items-center gap-1 text-sm text-dark/50">
            Feito com <Heart className="h-4 w-4 text-rose" /> em cada detalhe
          </span>
        </div>
      </div>
    </footer>
  );
}
