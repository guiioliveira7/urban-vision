"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Minus, Plus, Check } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice, cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "./ProductCard";
import { getRelatedProducts } from "@/data/products";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const related = getRelatedProducts(product.id, product.category);
  const avgRating =
    product.reviews.reduce((s, r) => s + r.rating, 0) /
    (product.reviews.length || 1);

  const handleAddToCart = () => {
    addItem(product, selectedSize, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-28">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Gallery */}
          <div>
            <motion.div
              layoutId={`product-image-${product.id}`}
              className="relative aspect-[3/4] overflow-hidden bg-brand-gray/10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={product.images[selectedImage]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "relative aspect-square overflow-hidden border-2 transition-colors",
                    selectedImage === i
                      ? "border-accent"
                      : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="100px"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">
              {product.category}
            </p>
            <h1 className="mt-4 font-display text-4xl uppercase tracking-wider md:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-4 w-4",
                      i < Math.round(avgRating)
                        ? "fill-accent text-accent"
                        : "text-brand-muted/30"
                    )}
                  />
                ))}
              </div>
              <span className="text-sm text-brand-muted">
                ({product.reviews.length} avaliações)
              </span>
            </div>

            <p className="mt-6 font-display text-3xl">{formatPrice(product.price)}</p>
            <p className="mt-6 text-sm leading-relaxed text-brand-muted">
              {product.description}
            </p>

            {/* Size */}
            <div className="mt-10">
              <p className="text-xs uppercase tracking-[0.2em]">Tamanho</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "min-w-[3rem] border px-4 py-3 text-sm transition-all",
                      selectedSize === size
                        ? "border-brand-black bg-brand-black text-brand-white dark:border-brand-white dark:bg-brand-white dark:text-brand-black"
                        : "border-brand-black/10 hover:border-brand-black dark:border-brand-white/10 dark:hover:border-brand-white"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.2em]">Quantidade</p>
              <div className="mt-4 flex items-center gap-4">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-12 w-12 items-center justify-center border border-brand-black/10 transition-colors hover:border-brand-black dark:border-brand-white/10"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-12 w-12 items-center justify-center border border-brand-black/10 transition-colors hover:border-brand-black dark:border-brand-white/10"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button onClick={handleAddToCart} className="flex-1">
                {added ? (
                  <span className="flex items-center gap-2">
                    <Check className="h-4 w-4" /> Adicionado!
                  </span>
                ) : (
                  "Adicionar ao Carrinho"
                )}
              </Button>
              <Button href="/carrinho" variant="outline" className="flex-1">
                Ver Carrinho
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Reviews */}
        <div className="mt-24 border-t border-brand-black/5 pt-16 dark:border-brand-white/5">
          <h2 className="font-display text-2xl uppercase tracking-wider">
            Avaliações
          </h2>
          <div className="mt-8 space-y-6">
            {product.reviews.map((review) => (
              <div
                key={review.id}
                className="border-b border-brand-black/5 pb-6 dark:border-brand-white/5"
              >
                <div className="flex items-center justify-between">
                  <p className="font-medium">{review.author}</p>
                  <p className="text-xs text-brand-muted">{review.date}</p>
                </div>
                <div className="mt-2 flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-accent text-accent"
                    />
                  ))}
                </div>
                <p className="mt-3 text-sm text-brand-muted">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-24">
            <h2 className="font-display text-2xl uppercase tracking-wider">
              Produtos Relacionados
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
