"use client";

import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function About() {
  return (
    <section id="sobre" className="section-padding bg-brand-gray/5 dark:bg-brand-dark">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <AnimatedSection>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"
              alt="Urban Vision Lifestyle"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute -bottom-6 -right-6 hidden h-48 w-48 overflow-hidden border-4 border-brand-white dark:border-brand-black lg:block">
              <Image
                src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&q=80"
                alt="Streetwear detail"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="line-accent mb-6" />
          <h2 className="section-title">Sobre a Marca</h2>
          <p className="section-subtitle">Nascida nas ruas, elevada ao luxo</p>

          <div className="mt-10 space-y-6 text-sm leading-relaxed text-brand-muted md:text-base">
            <p>
              Fundada em 2020 em São Paulo, a <strong className="text-brand-black dark:text-brand-white">Urban Vision</strong> nasceu da visão de unir a autenticidade do streetwear com o refinamento do luxo contemporâneo. O que começou em um pequeno ateliê na Vila Madalena transformou-se em referência nacional de moda urbana premium.
            </p>
            <p>
              Cada peça é desenvolvida com materiais selecionados — algodões premium, denim japonês e acabamentos de ateliê — sem abrir mão da estética crua e autêntica que define a cultura street.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-8 border-t border-brand-black/5 pt-12 dark:border-brand-white/5">
            {[
              { value: "50K+", label: "Clientes" },
              { value: "120+", label: "Peças" },
              { value: "15", label: "Países" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl text-accent md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-brand-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 border-l-2 border-accent pl-6">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">
              Nossa Missão
            </p>
            <p className="mt-3 text-sm leading-relaxed italic text-brand-muted md:text-base">
              &ldquo;Empoderar a nova geração através da moda — criando peças que contam histórias e definem identidades.&rdquo;
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
