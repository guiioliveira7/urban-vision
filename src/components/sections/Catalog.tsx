"use client";

import { useState } from "react";
import { products, categories, type Category } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { cn } from "@/lib/utils";

export function Catalog() {
  const [activeCategory, setActiveCategory] = useState<Category | "todos">(
    "todos"
  );

  const filtered =
    activeCategory === "todos"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="coleção" className="section-padding bg-brand-white dark:bg-brand-black">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <div className="line-accent mb-6" />
          <h2 className="section-title">Coleção</h2>
          <p className="section-subtitle">
            Peças exclusivas — Edição limitada
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="mt-12">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-all duration-300",
                  activeCategory === cat.id
                    ? "bg-brand-black text-brand-white dark:bg-brand-white dark:text-brand-black"
                    : "border border-brand-black/10 text-brand-muted hover:border-brand-black hover:text-brand-black dark:border-brand-white/10 dark:hover:border-brand-white dark:hover:text-brand-white"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-brand-muted">
            Nenhum produto nesta categoria.
          </p>
        )}
      </div>
    </section>
  );
}
