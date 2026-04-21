"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle, Heart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const decorLeftRef = useRef<HTMLDivElement>(null);
  const decorRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Card reveal with scale and blur
      gsap.fromTo(
        cardRef.current,
        {
          y: 80,
          opacity: 0,
          scale: 0.92,
          filter: "blur(12px)",
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Bottom bar slide in
      gsap.fromTo(
        bottomRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Decorative blobs with parallax
      gsap.to(decorLeftRef.current, {
        y: -60,
        x: 30,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(decorRightRef.current, {
        y: 50,
        x: -20,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="relative overflow-hidden border-t border-dark/10 px-4 py-16 sm:px-6 sm:py-20 lg:px-20"
    >
      {/* Decorative elements */}
      <div
        ref={decorLeftRef}
        className="pointer-events-none absolute -left-16 top-10 h-48 w-48 rounded-full bg-rose/15 blur-[60px]"
      />
      <div
        ref={decorRightRef}
        className="pointer-events-none absolute -right-16 bottom-20 h-48 w-48 rounded-full bg-mint/15 blur-[60px]"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center text-center">
        <div
          ref={cardRef}
          className="w-full rounded-2xl bg-white/70 p-6 shadow-xl backdrop-blur-md opacity-0 sm:rounded-3xl sm:p-10 md:p-14"
        >
          <h3 className="font-display text-2xl font-bold text-dark sm:text-3xl md:text-4xl">
            Vamos criar algo
            <span className="text-rose"> juntos?</span>
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-sm text-dark/90 sm:mt-4 sm:text-base">
            Entre em contato pelo WhatsApp e descubra como transformar suas ideias
            em peças únicas e personalizadas.
          </p>

          <a
            href="https://wa.me/5500000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-dark px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-rose hover:shadow-xl sm:mt-8 sm:gap-3 sm:px-8 sm:py-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
            Falar no WhatsApp
          </a>
        </div>

        <div
          ref={bottomRef}
          className="mt-8 flex w-full flex-col items-center justify-between gap-3 border-t border-dark/10 pt-6 opacity-0 sm:mt-10 sm:flex-row sm:gap-4 sm:pt-8"
        >
          <span className="text-xs text-dark/80 sm:text-sm">
            © 2024 Criativa Personalizados. Todos os direitos reservados.
          </span>
          <span className="flex items-center gap-1 text-xs text-dark/80 sm:text-sm">
            Feito com <Heart className="h-3 w-3 text-rose sm:h-4 sm:w-4" /> em cada detalhe
          </span>
        </div>
      </div>
    </footer>
  );
}
