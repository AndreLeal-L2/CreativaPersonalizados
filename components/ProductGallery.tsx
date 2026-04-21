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
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      const cards = gridRef.current?.querySelectorAll(".product-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="produtos"
      ref={sectionRef}
      className="relative px-6 py-24 sm:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          ref={titleRef}
          className="font-display text-center text-4xl font-bold text-dark opacity-0 sm:text-5xl md:text-6xl"
        >
          Nossa <span className="text-tiffany">Coleção</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-dark/60">
          Cada peça é pensada nos mínimos detalhes para tornar seus momentos
          ainda mais especiais.
        </p>

        <div
          ref={gridRef}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card group cursor-pointer opacity-0"
            >
              <div className="overflow-hidden rounded-2xl bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
                <ImageWithSkeleton
                  src={product.imageSrc}
                  alt={`Foto do produto ${product.name} - ${product.category} da Criativa Personalizados`}
                  aspectRatio={product.aspectRatio}
                />
                <div className="p-5">
                  <span className="text-xs font-medium uppercase tracking-wider text-tiffany">
                    {product.category}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-semibold text-dark transition-colors group-hover:text-rose">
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
