"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram as InstagramIcon, Heart } from "lucide-react";
import { instagramPosts } from "@/data/products";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function InstagramShowcase() {
  return (
    <section id="instagram" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="flex flex-col items-center text-center md:flex-row md:justify-between md:text-left">
          <div>
            <div className="mx-auto line-accent mb-6 md:mx-0" />
            <h2 className="section-title">@urbanvision</h2>
            <p className="section-subtitle">
              Siga nosso universo no Instagram
            </p>
          </div>
          <a
            href="#"
            className="mt-6 flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-brand-muted transition-colors hover:text-accent md:mt-0"
          >
            <InstagramIcon className="h-5 w-5" />
            Seguir
          </a>
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-6">
          {instagramPosts.map((post, i) => (
            <motion.a
              key={post.id}
              href="#"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative aspect-square overflow-hidden bg-brand-gray/10"
            >
              <Image
                src={post.image}
                alt="Instagram post"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 16vw"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-brand-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex items-center gap-2 text-brand-white">
                  <Heart className="h-5 w-5 fill-brand-white" />
                  <span className="text-sm font-medium">
                    {post.likes.toLocaleString("pt-BR")}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
