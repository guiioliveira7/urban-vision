"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, product.sizes[0], 1);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
      className="group card-premium"
    >
      <Link href={`/produto/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-brand-gray/10">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          {product.featured && (
            <span className="absolute left-4 top-4 bg-accent px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-brand-black">
              Destaque
            </span>
          )}
          <motion.button
            onClick={handleQuickAdd}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center bg-brand-black text-brand-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:bg-brand-white dark:text-brand-black"
            aria-label="Adicionar ao carrinho"
          >
            <Plus className="h-5 w-5" />
          </motion.button>
        </div>

        <div className="p-5">
          <p className="text-[10px] uppercase tracking-[0.3em] text-brand-muted">
            {product.category}
          </p>
          <h3 className="mt-2 font-display text-lg uppercase tracking-wider">
            {product.name}
          </h3>
          <p className="mt-2 text-sm font-medium">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </motion.article>
  );
}
