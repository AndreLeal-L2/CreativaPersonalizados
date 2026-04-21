"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const decorTopRef = useRef<HTMLDivElement>(null);
  const decorBottomRef = useRef<HTMLDivElement>(null);
  const decorMidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation - dramatic stagger with clip-path reveal
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        cardRef.current,
        { y: 100, opacity: 0, rotateX: 15 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1.4 }
      )
        .fromTo(
          titleRef.current,
          { y: 80, opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
          { y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.2 },
          "-=1.0"
        )
        .fromTo(
          subtitleRef.current,
          { y: 50, opacity: 0, filter: "blur(10px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 1 },
          "-=0.7"
        )
        .fromTo(
          ctaRef.current,
          { y: 40, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" },
          "-=0.5"
        )
        .fromTo(
          [decorTopRef.current, decorBottomRef.current, decorMidRef.current],
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: "elastic.out(1, 0.4)",
            stagger: 0.2,
          },
          "-=1.2"
        );

      // Parallax scroll on decorative elements with scrub
      gsap.to(decorTopRef.current, {
        y: -150,
        x: 80,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(decorBottomRef.current, {
        y: 120,
        x: -60,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(decorMidRef.current, {
        y: -80,
        scale: 1.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 2,
        },
      });

      // Card subtle parallax
      gsap.to(cardRef.current, {
        y: -40,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, {
      x: x * 0.35,
      y: y * 0.35,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMagneticLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.4)",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-20"
    >
      {/* Animated decorative blobs */}
      <div
        ref={decorTopRef}
        className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-rose/25 blur-[60px] sm:h-[28rem] sm:w-[28rem] sm:blur-[100px]"
      />
      <div
        ref={decorBottomRef}
        className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-mint/25 blur-[60px] sm:h-[28rem] sm:w-[28rem] sm:blur-[100px]"
      />
      <div
        ref={decorMidRef}
        className="pointer-events-none absolute right-1/4 top-1/3 h-24 w-24 rounded-full bg-tiffany/20 blur-[40px] sm:h-40 sm:w-40 sm:blur-[60px]"
      />

      <div
        ref={cardRef}
        className="relative z-10 mx-4 max-w-4xl rounded-2xl bg-white/70 p-6 shadow-2xl backdrop-blur-xl opacity-0 sm:mx-0 sm:rounded-3xl sm:p-10 md:p-14"
        style={{ perspective: "1000px" }}
      >
        <h1
          ref={titleRef}
          className="font-display text-4xl font-bold leading-tight text-dark opacity-0 sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Criativa
          <span className="block text-rose">Personalizados</span>
        </h1>
        <p
          ref={subtitleRef}
          className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-dark/90 opacity-0 sm:mt-6 sm:text-lg md:text-xl"
        >
          Agendas, canecas e mimos feitos à mão com carinho. Cada peça conta uma
          história única — a sua.
        </p>
        <a
          ref={ctaRef}
          href="#produtos"
          onMouseMove={handleMagneticMove}
          onMouseLeave={handleMagneticLeave}
          className="mt-8 inline-block rounded-full bg-rose px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-xl transition-colors hover:bg-dark opacity-0 sm:mt-10 sm:px-10 sm:py-4 sm:tracking-widest"
        >
          Explorar Coleção
        </a>
      </div>
    </section>
  );
}
