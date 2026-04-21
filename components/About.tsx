"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate text card container
      gsap.fromTo(
        textRef.current,
        { y: 60, opacity: 0, filter: "blur(10px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      const textChildren = textRef.current?.children;
      if (textChildren) {
        // Staggered reveal of text elements inside card
        gsap.fromTo(
          Array.from(textChildren),
          {
            y: 30,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Image reveal from right with slide
      gsap.fromTo(
        imageRef.current,
        {
          x: 100,
          opacity: 0,
          scale: 0.9,
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Parallax on image during scroll
      const aboutImg = imageRef.current?.querySelector("img");
      if (aboutImg) {
        gsap.to(aboutImg, {
          y: -40,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 2,
          },
        });
      }

      // Decorative blob parallax
      gsap.to(decorRef.current, {
        y: -100,
        x: 50,
        scale: 1.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      // Animated stats counter - simple and reliable
      const statNumbers = statsRef.current?.querySelectorAll(".stat-number");
      if (statNumbers) {
        statNumbers.forEach((stat) => {
          const target = parseInt(stat.getAttribute("data-value") || "0", 10);
          const obj = { value: 0 };

          gsap.fromTo(
            stat,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: statsRef.current,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            }
          );

          gsap.to(obj, {
            value: target,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            onUpdate: () => {
              stat.textContent = Math.round(obj.value) + "%";
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="relative overflow-hidden px-6 py-24 sm:px-12 lg:px-20"
    >
      <div
        ref={decorRef}
        className="pointer-events-none absolute -left-20 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-rose/20 blur-3xl"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row">
        <div
          ref={textRef}
          className="flex-1 rounded-3xl bg-white/70 p-8 shadow-xl backdrop-blur-md sm:p-10"
        >
          <span className="inline-block text-sm font-semibold uppercase tracking-widest text-mint">
            Nossa História
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-dark sm:text-5xl">
            Feito à mão,
            <span className="block text-rose">com alma</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-dark/90">
            A Criativa Personalizados nasceu do amor pela papelaria e pela
            vontade de transformar o cotidiano em algo mágico. Cada agenda, caneca
            e mimo é produzido artesanalmente, com atenção aos detalhes que fazem a
            diferença.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-dark/80">
            Utilizamos materiais de alta qualidade e técnicas que unem tradição e
            modernidade. Nosso objetivo é simples: criar peças que aqueçam o
            coração e eternizem momentos especiais.
          </p>
          <div ref={statsRef} className="mt-8 flex gap-10">
            <div>
              <span
                className="stat-number block font-display text-4xl font-bold text-rose"
                data-value="100"
              >
                100%
              </span>
              <span className="text-sm text-dark/70">Satisfação</span>
            </div>
            <div>
              <span
                className="stat-number block font-display text-4xl font-bold text-mint"
                data-value="100"
              >
                100%
              </span>
              <span className="text-sm text-dark/70">Recomendam</span>
            </div>
          </div>
        </div>

        <div ref={imageRef} className="relative flex-1">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <img
              src="/images/1%C2%BA%20Logo%20Criativa.png"
              alt="Logo da Criativa Personalizados"
              className="w-full h-auto block"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-mint/30 blur-2xl" />
        </div>
      </div>
    </section>
  );
}
