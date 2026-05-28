"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Check } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section
      id="newsletter"
      className="section-padding bg-brand-gray/5 dark:bg-brand-dark"
    >
      <div className="mx-auto max-w-3xl text-center">
        <AnimatedSection>
          <div className="mx-auto line-accent mb-6" />
          <h2 className="section-title">Newsletter</h2>
          <p className="section-subtitle mx-auto">
            Seja o primeiro a saber sobre lançamentos exclusivos
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="mt-10">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4 py-8"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent">
                  <Check className="h-8 w-8 text-brand-black" />
                </div>
                <p className="font-display text-xl uppercase tracking-wider">
                  Inscrição confirmada!
                </p>
                <p className="text-sm text-brand-muted">
                  Você receberá nossas novidades em breve.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 sm:flex-row"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                  className="flex-1 border border-brand-black/10 bg-transparent px-6 py-4 text-sm outline-none transition-colors focus:border-accent dark:border-brand-white/10"
                />
                <Button type="submit">Inscrever-se</Button>
              </motion.form>
            )}
          </AnimatePresence>
          <p className="mt-4 text-xs text-brand-muted">
            Ao se inscrever, você concorda em receber comunicações da Urban Vision.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
