"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 }
      )
        .fromTo(
          subtitleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          "-=0.8"
        )
        .fromTo(
          ctaRef.current,
          { y: 30, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          decorRef.current,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.2, ease: "elastic.out(1, 0.5)" },
          "-=0.8"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMagneticLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-20"
    >
      <div
        ref={decorRef}
        className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-rose/20 blur-3xl"
      />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-tiffany/20 blur-3xl" />

      <div className="relative z-10 max-w-4xl text-center">
        <h1
          ref={titleRef}
          className="font-display text-5xl font-bold leading-tight text-dark opacity-0 sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Criativa
          <span className="block text-rose">Personalizados</span>
        </h1>
        <p
          ref={subtitleRef}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-dark/70 opacity-0 sm:text-xl"
        >
          Agendas, canecas e mimos feitos à mão com carinho. Cada peça conta uma
          história única — a sua.
        </p>
        <a
          ref={ctaRef}
          href="#produtos"
          onMouseMove={handleMagneticMove}
          onMouseLeave={handleMagneticLeave}
          className="mt-10 inline-block rounded-full bg-rose px-10 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-lg transition-colors hover:bg-rose/90 opacity-0"
        >
          Explorar Coleção
        </a>
      </div>
    </section>
  );
}
