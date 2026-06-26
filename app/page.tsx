import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ohana Pets — Passeios, Hospedagem e Banho & Tosa no Rio de Janeiro",
  description:
    "Passeios de cachorro, hospedagem pet e banho & tosa com muito amor no Rio de Janeiro. Agende agora pelo WhatsApp!",
  alternates: { canonical: "https://ohanapets.com.br" },
};

const WA_LINK =
  "https://wa.me/5521999999999?text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Ohana%20Pets.";

const SERVICES = [
  {
    emoji: "🦮",
    title: "Passeios",
    desc: "Caminhadas diárias supervisionadas para gastar energia, socializar e manter a saúde do seu pet.",
    href: "/passeios",
    cta: "Ver passeios",
  },
  {
    emoji: "🏠",
    title: "Hospedagem",
    desc: "Seu pet fica num ambiente familiar, seguro e cheio de carinho enquanto você viaja.",
    href: "/hospedagem",
    cta: "Ver hospedagem",
  },
  {
    emoji: "🛁",
    title: "Banho & Tosa",
    desc: "Parceria com profissionais especializados para deixar seu pet lindo e perfumado.",
    href: "/banho-e-tosa",
    cta: "Ver preços",
  },
];

const TESTIMONIALS = [
  {
    name: "Ana Paula",
    pet: "Tutora da Luna 🐶",
    text: "A Ohana Pets mudou a rotina da minha cachorra! Ela fica animadíssima quando percebe que é dia de passeio. Super recomendo!",
  },
  {
    name: "Carlos Eduardo",
    pet: "Tutor do Thor 🐕",
    text: "Deixei o Thor na hospedagem pela primeira vez e fiquei tranquilíssimo. Recebi fotos e vídeos durante todo o período. Ótimo serviço!",
  },
  {
    name: "Mariana Silva",
    pet: "Tutora da Mel 🐩",
    text: "Profissionalismo e carinho em dose dupla. A Mel voltou do banho impecável e super feliz. Já virou cliente fiel!",
  },
];

const WHY = [
  { icon: "💚", title: "Amor de verdade", desc: "Cada pet é tratado como membro da família. Sem exceções." },
  { icon: "📸", title: "Relatórios diários", desc: "Fotos e vídeos enviados pelo WhatsApp para você ficar tranquilo." },
  { icon: "🏥", title: "Segurança primeiro", desc: "Profissionais preparados e experiência com raças de todos os portes." },
  { icon: "🗓️", title: "Flexibilidade", desc: "Atendimento de segunda a domingo, adaptado à sua rotina." },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        style={{ background: "linear-gradient(135deg, #0E5957 0%, #177B78 60%, #1a9490 100%)" }}
        className="relative overflow-hidden"
      >
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10 pointer-events-none"
          style={{ background: "var(--orange)" }}
        />
        <div
          className="absolute -bottom-12 -left-12 w-64 h-64 rounded-full opacity-10 pointer-events-none"
          style={{ background: "var(--orange)" }}
        />

        <div className="mx-auto px-4 py-20 md:py-28" style={{ maxWidth: 1100 }}>
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-white text-center md:text-left">
              <span
                className="inline-block text-xs font-black uppercase tracking-widest rounded-full px-4 py-1.5 mb-6"
                style={{ background: "rgba(245,161,0,.2)", color: "var(--orange)" }}
              >
                🐾 Rio de Janeiro
              </span>
              <h1 className="mb-5" style={{ color: "#fff" }}>
                Seu pet merece{" "}
                <span style={{ color: "var(--orange)" }}>o melhor</span>{" "}
                cuidado
              </h1>
              <p className="text-lg leading-relaxed mb-8" style={{ color: "rgba(255,255,255,.82)" }}>
                Passeios, hospedagem e banho & tosa com muito amor no Rio de Janeiro.
                Na Ohana Pets, cada animal é família.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-orange">
                  📱 Agendar pelo WhatsApp
                </a>
                <Link href="/passeios" className="btn btn-outline-white">
                  Conhecer serviços
                </Link>
              </div>

              <div className="flex items-center gap-6 mt-10 justify-center md:justify-start">
                {[["200+", "pets atendidos"], ["5 ★", "avaliação média"], ["3 anos", "de experiência"]].map(
                  ([num, label], i, arr) => (
                    <div key={label} className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-3xl font-black" style={{ color: "var(--orange)" }}>{num}</p>
                        <p className="text-xs opacity-70">{label}</p>
                      </div>
                      {i < arr.length - 1 && (
                        <div className="w-px h-10 opacity-20" style={{ background: "#fff" }} />
                      )}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Mascot — troque pela logo PNG */}
            <div
              className="flex-shrink-0 w-64 h-64 md:w-80 md:h-80 rounded-full flex items-center justify-center text-9xl"
              style={{
                background: "rgba(255,255,255,.08)",
                backdropFilter: "blur(8px)",
                border: "2px solid rgba(255,255,255,.15)",
              }}
            >
              🐾
            </div>
          </div>
        </div>

        <div className="wave-bottom">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block" }}>
            <path d="M0,40 C360,0 1080,80 1440,20 L1440,60 L0,60 Z" fill="var(--cream)" />
          </svg>
        </div>
      </section>

      {/* ── SERVIÇOS ─────────────────────────────────────────── */}
      <section className="section">
        <div className="mx-auto px-4" style={{ maxWidth: 1100 }}>
          <div className="text-center mb-14">
            <span className="section-tag">Nossos serviços</span>
            <h2>
              O que fazemos com{" "}
              <span style={{ color: "var(--orange)" }}>amor</span>
            </h2>
            <p className="mt-3" style={{ color: "var(--text-muted)", maxWidth: 520, margin: "1rem auto 0" }}>
              Tudo que seu pet precisa, com profissionalismo e muito carinho.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <div key={s.title} className="card p-8 flex flex-col">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5"
                  style={{ background: "var(--teal-light)" }}
                >
                  {s.emoji}
                </div>
                <h3 className="text-xl font-black mb-3" style={{ color: "var(--teal)" }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-muted)" }}>
                  {s.desc}
                </p>
                <Link href={s.href} className="btn btn-outline-orange mt-6 self-start text-sm">
                  {s.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── POR QUE OHANA ────────────────────────────────────── */}
      <section className="section" style={{ background: "var(--cream-dark)" }}>
        <div className="mx-auto px-4" style={{ maxWidth: 1100 }}>
          <div className="text-center mb-14">
            <span className="section-tag section-tag-teal">Por que nos escolher</span>
            <h2>
              Cuidado que vai{" "}
              <span style={{ color: "var(--teal)" }}>além do óbvio</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY.map((w) => (
              <div key={w.title} className="card p-7 text-center">
                <div className="text-4xl mb-4">{w.icon}</div>
                <h3 className="font-black mb-2" style={{ color: "var(--teal)" }}>
                  {w.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DEPOIMENTOS ──────────────────────────────────────── */}
      <section className="section">
        <div className="mx-auto px-4" style={{ maxWidth: 1100 }}>
          <div className="text-center mb-14">
            <span className="section-tag">Depoimentos</span>
            <h2>
              O que nossos clientes{" "}
              <span style={{ color: "var(--orange)" }}>dizem</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="card p-7 flex flex-col gap-4">
                <div className="flex gap-0.5 text-lg" style={{ color: "var(--orange)" }}>
                  {"★★★★★"}
                </div>
                <p className="text-sm leading-relaxed italic flex-1" style={{ color: "var(--text-muted)" }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div>
                  <p className="font-black" style={{ color: "var(--text)" }}>{t.name}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{t.pet}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "linear-gradient(135deg, var(--orange) 0%, #d98a00 100%)" }}
      >
        <div className="mx-auto px-4 text-center" style={{ maxWidth: 700 }}>
          <h2 className="mb-4" style={{ color: "#fff" }}>
            Pronto para cuidar do seu pet?
          </h2>
          <p className="mb-8 text-lg" style={{ color: "rgba(255,255,255,.88)" }}>
            Entre em contato agora pelo WhatsApp e agende o serviço ideal para o seu melhor amigo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-teal">
              📱 Falar pelo WhatsApp
            </a>
            <Link href="/contato" className="btn btn-outline-white">
              Ver formas de contato
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
