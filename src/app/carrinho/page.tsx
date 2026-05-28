"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, totalItems, clearCart } =
    useCart();

  const shipping = subtotal > 299 ? 0 : 29.9;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen pt-28">
      <div className="section-padding mx-auto max-w-5xl">
        <Link
          href="/#coleção"
          className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brand-muted transition-colors hover:text-brand-black dark:hover:text-brand-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Continuar comprando
        </Link>

        <h1 className="font-display text-4xl uppercase tracking-wider md:text-5xl">
          Carrinho
        </h1>
        <p className="mt-2 text-sm text-brand-muted">
          {totalItems} {totalItems === 1 ? "item" : "itens"}
        </p>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-20 flex flex-col items-center text-center"
          >
            <ShoppingBag className="h-16 w-16 text-brand-muted/30" />
            <p className="mt-6 font-display text-xl uppercase tracking-wider">
              Seu carrinho está vazio
            </p>
            <p className="mt-2 text-sm text-brand-muted">
              Explore nossa coleção e encontre peças exclusivas.
            </p>
            <div className="mt-8">
              <Button href="/#coleção">Ver Coleção</Button>
            </div>
          </motion.div>
        ) : (
          <div className="mt-12 grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    key={`${item.product.id}-${item.size}`}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    className="mb-6 flex gap-6 border-b border-brand-black/5 pb-6 dark:border-brand-white/5"
                  >
                    <Link
                      href={`/produto/${item.product.id}`}
                      className="relative h-32 w-24 shrink-0 overflow-hidden bg-brand-gray/10 md:h-40 md:w-32"
                    >
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <Link
                          href={`/produto/${item.product.id}`}
                          className="font-display text-lg uppercase tracking-wider hover:text-accent"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-1 text-xs text-brand-muted">
                          Tamanho: {item.size}
                        </p>
                        <p className="mt-2 font-medium">
                          {formatPrice(item.product.price)}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            className="flex h-8 w-8 items-center justify-center border border-brand-black/10 dark:border-brand-white/10"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            className="flex h-8 w-8 items-center justify-center border border-brand-black/10 dark:border-brand-white/10"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          onClick={() =>
                            removeItem(item.product.id, item.size)
                          }
                          className="text-brand-muted transition-colors hover:text-red-500"
                          aria-label="Remover"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <p className="hidden font-medium md:block">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>

              <button
                onClick={clearCart}
                className="mt-4 text-xs uppercase tracking-[0.2em] text-brand-muted transition-colors hover:text-red-500"
              >
                Limpar carrinho
              </button>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 border border-brand-black/5 p-8 dark:border-brand-white/5">
                <h2 className="font-display text-lg uppercase tracking-wider">
                  Resumo
                </h2>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Frete</span>
                    <span>
                      {shipping === 0 ? (
                        <span className="text-accent">Grátis</span>
                      ) : (
                        formatPrice(shipping)
                      )}
                    </span>
                  </div>
                  {subtotal < 299 && subtotal > 0 && (
                    <p className="text-xs text-brand-muted">
                      Frete grátis em compras acima de R$ 299
                    </p>
                  )}
                  <div className="border-t border-brand-black/5 pt-4 dark:border-brand-white/5">
                    <div className="flex justify-between font-medium">
                      <span>Total</span>
                      <span className="font-display text-xl">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Button className="w-full">Finalizar Compra</Button>
                </div>
                <p className="mt-4 text-center text-[10px] text-brand-muted">
                  Pagamento seguro • Entrega em todo o Brasil
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
