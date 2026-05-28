import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-xs uppercase tracking-[0.4em] text-accent">404</p>
      <h1 className="mt-4 font-display text-5xl uppercase tracking-wider">
        Página não encontrada
      </h1>
      <p className="mt-4 text-brand-muted">
        A peça que você procura não está mais disponível.
      </p>
      <div className="mt-8">
        <Button href="/">Voltar ao início</Button>
      </div>
    </div>
  );
}
