"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ImageWithSkeleton from "./ImageWithSkeleton";

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: number;
  name: string;
  category: string;
  imageSrc: string;
  aspectRatio: "1/1" | "4/5";
}

const products: Product[] = [
  {
    id: 1,
    name: "Alegria Decorativa",
    category: "Decoração",
    imageSrc: "/images/alegria-removebg-preview.png",
    aspectRatio: "1/1",
  },
  {
    id: 2,
    name: "Ansiedade Temática",
    category: "Decoração",
    imageSrc: "/images/ansiedade-removebg-preview.png",
    aspectRatio: "1/1",
  },
  {
    id: 3,
    name: "Buquê de Rosas Duplas",
    category: "Presentes",
    imageSrc: "/images/buqueRosasduplas-removebg-preview.png",
    aspectRatio: "1/1",
  },
  {
    id: 4,
    name: "Caixa Aniversário Especial",
    category: "Box",
    imageSrc: "/images/caixasAniversario-removebg-preview.png",
    aspectRatio: "1/1",
  },
  {
    id: 5,
    name: "Nojinho Personalizado",
    category: "Decoração",
    imageSrc: "/images/nojinho-removebg-preview.png",
    aspectRatio: "1/1",
  },
  {
    id: 6,
    name: "Duo Alegria & Nojinho",
    category: "Kits",
    imageSrc: "/images/nojinho_alegria-removebg-preview.png",
    aspectRatio: "1/1",
  },
  {
    id: 7,
    name: "Tédio Artesanal",
    category: "Decoração",
    imageSrc: "/images/tedio-removebg-preview.png",
    aspectRatio: "1/1",
  },
  {
    id: 8,
    name: "Tristeza Decorativa",
    category: "Decoração",
    imageSrc: "/images/tristeza-removebg-preview.png",
    aspectRatio: "1/1",
  },
  {
    id: 9,
    name: "Vergonha Temática",
    category: "Decoração",
    imageSrc: "/images/vergonha_-removebg-preview.png",
    aspectRatio: "1/1",
  },
];

export default function ProductGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title card reveal with clip-path
      gsap.fromTo(
        titleRef.current,
        { y: 60, opacity: 0, clipPath: "inset(0% 50% 0% 50%)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );

      const cards = gridRef.current?.querySelectorAll(".product-card");
      if (cards) {
        // 3D flip-in stagger animation
        gsap.fromTo(
          cards,
          {
            y: 120,
            opacity: 0,
            rotateX: 25,
            rotateY: -15,
            filter: "blur(8px)",
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            rotateY: 0,
            filter: "blur(0px)",
            duration: 1,
            stagger: {
              each: 0.12,
              from: "start",
            },
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Hover 3D tilt effect on each card
        cards.forEach((card) => {
          const el = card as HTMLElement;
          el.addEventListener("mousemove", (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            gsap.to(el, {
              rotateX,
              rotateY,
              scale: 1.03,
              duration: 0.4,
              ease: "power2.out",
            });
          });

          el.addEventListener("mouseleave", () => {
            gsap.to(el, {
              rotateX: 0,
              rotateY: 0,
              scale: 1,
              duration: 0.6,
              ease: "elastic.out(1, 0.5)",
            });
          });
        });

        // Parallax on card images during scroll
        cards.forEach((card) => {
          const img = card.querySelector("img");
          if (img) {
            gsap.to(img, {
              y: -20,
              scale: 1.08,
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
              },
            });
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="produtos"
      ref={sectionRef}
      className="relative px-4 py-16 sm:px-6 sm:py-24 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div
          ref={titleRef}
          className="mx-auto max-w-2xl rounded-2xl bg-white/70 p-6 shadow-xl backdrop-blur-md opacity-0 sm:rounded-3xl sm:p-8"
        >
          <h2 className="font-display text-center text-3xl font-bold text-dark sm:text-4xl md:text-5xl">
            Nossa <span className="text-rose">Coleção</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-dark/80 sm:mt-4 sm:text-base">
            Cada peça é pensada nos mínimos detalhes para tornar seus momentos
            ainda mais especiais.
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-5 px-2 sm:mt-16 sm:grid-cols-2 sm:gap-6 sm:px-0 lg:grid-cols-3 lg:gap-8"
          style={{ perspective: "1200px" }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card group cursor-pointer opacity-0"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow duration-300 hover:shadow-2xl">
                <div className="overflow-hidden">
                  <ImageWithSkeleton
                    src={product.imageSrc}
                    alt={`Foto do produto ${product.name} - ${product.category} da Criativa Personalizados`}
                    aspectRatio={product.aspectRatio}
                    className="bg-white"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-mint sm:text-xs">
                    {product.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-dark transition-colors group-hover:text-mint sm:text-xl">
                    {product.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
