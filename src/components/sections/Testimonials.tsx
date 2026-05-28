"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";
import { testimonials } from "@/data/products";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function Testimonials() {
  return (
    <section id="depoimentos" className="section-padding bg-brand-black text-brand-white">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="text-center">
          <div className="mx-auto line-accent mb-6" />
          <h2 className="section-title text-brand-white">Depoimentos</h2>
          <p className="section-subtitle mx-auto">
            O que nossos clientes dizem
          </p>
        </AnimatedSection>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="border border-brand-white/10 p-8 transition-colors hover:border-accent/50"
            >
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-3.5 w-3.5 fill-accent text-accent"
                  />
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-brand-light/80">
                &ldquo;{t.comment}&rdquo;
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-brand-muted">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
