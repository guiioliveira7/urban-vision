import Link from "next/link";
import { Instagram, Twitter, Youtube, Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { href: "/#coleção", label: "Coleção" },
  { href: "/#sobre", label: "Sobre a Marca" },
  { href: "/carrinho", label: "Carrinho" },
  { href: "/#newsletter", label: "Newsletter" },
];

const socialLinks = [
  { href: "#", icon: Instagram, label: "Instagram" },
  { href: "#", icon: Twitter, label: "Twitter" },
  { href: "#", icon: Youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="border-t border-brand-black/5 bg-brand-dark text-brand-white dark:border-brand-white/5">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-display text-2xl font-light uppercase tracking-[0.3em]">
              Urban<span className="text-accent">.</span>Vision
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-brand-muted">
              Streetwear premium para quem vê além do comum. Design, qualidade e
              atitude em cada peça.
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-brand-white/10 transition-all hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-accent">
              Links Rápidos
            </h4>
            <ul className="mt-6 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-muted transition-colors hover:text-brand-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-accent">
              Contato
            </h4>
            <ul className="mt-6 space-y-4 text-sm text-brand-muted">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                contato@urbanvision.com.br
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                +55 (11) 99999-0000
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                Rua Augusta, 1200 — São Paulo, SP
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-accent">
              Horário
            </h4>
            <ul className="mt-6 space-y-2 text-sm text-brand-muted">
              <li>Seg — Sex: 10h às 20h</li>
              <li>Sábado: 10h às 18h</li>
              <li>Domingo: Fechado</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-brand-white/5 pt-8 md:flex-row">
          <p className="text-xs text-brand-muted">
            © {new Date().getFullYear()} Urban Vision. Todos os direitos
            reservados.
          </p>
          <p className="text-xs text-brand-muted">
            Desenvolvido com excelência — Portfólio Web Premium
          </p>
        </div>
      </div>
    </footer>
  );
}
