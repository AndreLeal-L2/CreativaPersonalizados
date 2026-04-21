"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        imageRef.current,
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="relative overflow-hidden px-6 py-24 sm:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute -left-20 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-rose/10 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row">
        <div ref={textRef} className="flex-1 opacity-0">
          <span className="text-sm font-semibold uppercase tracking-widest text-tiffany">
            Nossa História
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-dark sm:text-5xl">
            Feito à mão,
            <span className="block text-rose">com alma</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-dark/70">
            A Criativa Personalizados nasceu do amor pela papelaria e pela vontade
            de transformar o cotidiano em algo mágico. Cada agenda, caneca e mimo
            é produzido artesanalmente, com atenção aos detalhes que fazem a
            diferença.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-dark/70">
            Utilizamos materiais de alta qualidade e técnicas que unem tradição e
            modernidade. Nosso objetivo é simples: criar peças que aqueçam o
            coração e eternizem momentos especiais.
          </p>
          <div className="mt-8 flex gap-8">
            <div>
              <span className="block font-display text-4xl font-bold text-rose">
                500+
              </span>
              <span className="text-sm text-dark/60">Peças entregues</span>
            </div>
            <div>
              <span className="block font-display text-4xl font-bold text-tiffany">
                100%
              </span>
              <span className="text-sm text-dark/60">Artesanal</span>
            </div>
          </div>
        </div>

        <div
          ref={imageRef}
          className="relative flex-1 opacity-0"
        >
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <img
              src="/images/sobre.jpg"
              alt="Processo artesanal de produção na Criativa Personalizados"
              className="h-auto w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-tiffany/20 blur-2xl" />
        </div>
      </div>
    </section>
  );
}
