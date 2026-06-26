import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato — Fale com a Ohana Pets",
  description:
    "Entre em contato com a Ohana Pets pelo WhatsApp, Instagram ou e-mail. Respondemos rapidinho!",
  alternates: { canonical: "https://ohanapets.com.br/contato" },
};

const WA_LINK =
  "https://wa.me/5521999999999?text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Ohana%20Pets.";

const CHANNELS = [
  {
    icon: "📱",
    title: "WhatsApp",
    desc: "Forma mais rápida de falar com a gente. Respondemos em minutos!",
    action: { label: "Abrir WhatsApp", href: WA_LINK, external: true },
    color: "#25D366",
  },
  {
    icon: "📷",
    title: "Instagram",
    desc: "Nos acompanhe e veja fotos e vídeos dos pets que cuidamos todo dia.",
    action: { label: "@ohanapetspasseio", href: "https://www.instagram.com/ohanapetspasseio", external: true },
    color: "#E1306C",
  },
  {
    icon: "✉️",
    title: "E-mail",
    desc: "Para assuntos formais ou orçamentos detalhados.",
    action: { label: "contato@ohanapets.com.br", href: "mailto:contato@ohanapets.com.br", external: false },
    color: "var(--teal)",
  },
];

export default function ContatoPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0E5957 0%, #177B78 100%)" }}
      >
        <div className="mx-auto px-4 py-20" style={{ maxWidth: 1100 }}>
          <div className="text-center text-white">
            <span
              className="inline-block text-xs font-black uppercase tracking-widest rounded-full px-4 py-1.5 mb-6"
              style={{ background: "rgba(245,161,0,.2)", color: "var(--orange)" }}
            >
              💬 Contato
            </span>
            <h1 className="mb-4">
              Fale com a{" "}
              <span style={{ color: "var(--orange)" }}>Ohana Pets</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: "rgba(255,255,255,.82)" }}>
              Estamos aqui para tirar todas as suas dúvidas e agendar o cuidado perfeito para o seu pet.
            </p>
          </div>
        </div>
        <div className="wave-bottom">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block" }}>
            <path d="M0,40 C360,0 1080,80 1440,20 L1440,60 L0,60 Z" fill="var(--cream)" />
          </svg>
        </div>
      </section>

      {/* Canais */}
      <section className="section">
        <div className="mx-auto px-4" style={{ maxWidth: 900 }}>
          <div className="text-center mb-14">
            <span className="section-tag">Canais de atendimento</span>
            <h2>Como prefere falar?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CHANNELS.map((c) => (
              <div key={c.title} className="card p-8 text-center flex flex-col items-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-5"
                  style={{ background: `${c.color}18` }}
                >
                  {c.icon}
                </div>
                <h3 className="font-black text-lg mb-2" style={{ color: "var(--teal)" }}>{c.title}</h3>
                <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: "var(--text-muted)" }}>
                  {c.desc}
                </p>
                <a
                  href={c.action.href}
                  target={c.action.external ? "_blank" : undefined}
                  rel={c.action.external ? "noopener noreferrer" : undefined}
                  className="btn btn-outline-orange text-sm"
                >
                  {c.action.label}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Horários */}
      <section className="section" style={{ background: "var(--cream-dark)" }}>
        <div className="mx-auto px-4" style={{ maxWidth: 700 }}>
          <div className="text-center mb-10">
            <span className="section-tag section-tag-teal">Horários</span>
            <h2>Quando atendemos</h2>
          </div>
          <div className="card overflow-hidden">
            {[
              ["Segunda a Sexta", "07h às 19h"],
              ["Sábado", "08h às 17h"],
              ["Domingo", "09h às 14h"],
            ].map(([day, hours], i, arr) => (
              <div
                key={day}
                className="flex items-center justify-between px-8 py-5"
                style={{
                  borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none",
                }}
              >
                <p className="font-bold" style={{ color: "var(--text)" }}>{day}</p>
                <p className="font-black" style={{ color: "var(--orange)" }}>{hours}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm mt-4" style={{ color: "var(--text-muted)" }}>
            📍 Atendemos no Rio de Janeiro e região
          </p>
        </div>
      </section>

      {/* CTA WhatsApp */}
      <section className="section" style={{ background: "linear-gradient(135deg, var(--orange) 0%, #d98a00 100%)" }}>
        <div className="mx-auto px-4 text-center" style={{ maxWidth: 700 }}>
          <h2 className="mb-4" style={{ color: "#fff" }}>Prefere falar agora?</h2>
          <p className="mb-8" style={{ color: "rgba(255,255,255,.88)" }}>
            Clique abaixo e abra o WhatsApp direto com a Ohana Pets. Respondemos rápido!
          </p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-teal text-lg">
            📱 Abrir WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
