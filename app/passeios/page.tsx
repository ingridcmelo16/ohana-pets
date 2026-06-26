import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Passeios de Cachorro no Rio de Janeiro",
  description:
    "Passeios de cachorro profissionais no Rio de Janeiro. Caminhadas diárias, supervisionadas, com muito carinho. Agende pelo WhatsApp!",
  alternates: { canonical: "https://ohanapets.com.br/passeios" },
};

const WA_LINK =
  "https://wa.me/5521999999999?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20um%20passeio%20para%20o%20meu%20pet.";

const PLANS = [
  {
    name: "Passeio Simples",
    duration: "30 min",
    price: "R$ 45",
    features: [
      "Caminhada supervisionada",
      "Foto ao final do passeio",
      "Relatório pelo WhatsApp",
      "Coleira e guia fornecidos",
    ],
    highlight: false,
  },
  {
    name: "Passeio Completo",
    duration: "60 min",
    price: "R$ 70",
    features: [
      "Caminhada supervisionada",
      "Fotos e vídeos durante o passeio",
      "Relatório completo pelo WhatsApp",
      "Coleira e guia fornecidos",
      "Socialização com outros pets",
    ],
    highlight: true,
  },
  {
    name: "Pacote Mensal",
    duration: "5x por semana",
    price: "A consultar",
    features: [
      "Passeios diários (dias úteis)",
      "Fotos e vídeos diários",
      "Acompanhamento de evolução",
      "Desconto especial",
      "Atendimento prioritário",
    ],
    highlight: false,
  },
];

const FAQ = [
  {
    q: "Quais raças vocês atendem?",
    a: "Atendemos todas as raças e portes! Temos experiência com cães pequenos, médios e grandes.",
  },
  {
    q: "Meu pet precisa ser castrado?",
    a: "Para passeios em grupo, pedimos que os pets sejam castrados ou tenham comportamento tranquilo com outros animais. Para passeios individuais, não há restrições.",
  },
  {
    q: "Onde os passeios acontecem?",
    a: "Fazemos os passeios em praças, parques e ruas próximas à residência do pet, no Rio de Janeiro.",
  },
  {
    q: "Como recebo as atualizações?",
    a: "Enviamos fotos e vídeos pelo WhatsApp durante o passeio. Você acompanha tudo em tempo real!",
  },
];

export default function PasseiosPage() {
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
              🦮 Passeios
            </span>
            <h1 className="mb-4">
              Passeios de cachorro{" "}
              <span style={{ color: "var(--orange)" }}>com amor</span>
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,.82)" }}>
              Seu pet merece sair, explorar e se divertir todos os dias.
              Fazemos isso com toda a segurança e carinho que ele merece.
            </p>
          </div>
        </div>
        <div className="wave-bottom">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block" }}>
            <path d="M0,40 C360,0 1080,80 1440,20 L1440,60 L0,60 Z" fill="var(--cream)" />
          </svg>
        </div>
      </section>

      {/* Planos */}
      <section className="section">
        <div className="mx-auto px-4" style={{ maxWidth: 1100 }}>
          <div className="text-center mb-14">
            <span className="section-tag">Valores</span>
            <h2>Escolha o plano ideal</h2>
            <p className="mt-3" style={{ color: "var(--text-muted)" }}>
              Todos os passeios incluem cobertura de seguro e monitoramento constante.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className="card p-8 flex flex-col"
                style={
                  p.highlight
                    ? { border: "2.5px solid var(--orange)", position: "relative" }
                    : {}
                }
              >
                {p.highlight && (
                  <div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 text-xs font-black uppercase tracking-widest rounded-full px-4 py-1.5"
                    style={{ background: "var(--orange)", color: "#fff" }}
                  >
                    Mais popular
                  </div>
                )}
                <div className="mb-1">
                  <p className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>
                    {p.duration}
                  </p>
                  <h3 className="font-black text-xl" style={{ color: "var(--teal)" }}>{p.name}</h3>
                </div>
                <p className="text-4xl font-black my-5" style={{ color: "var(--orange)" }}>
                  {p.price}
                </p>
                <ul className="space-y-2.5 flex-1 mb-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                      <span style={{ color: "var(--secondary, #16A34A)" }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${p.highlight ? "btn-orange" : "btn-outline-orange"} justify-center`}
                >
                  Agendar agora
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: "var(--cream-dark)" }}>
        <div className="mx-auto px-4" style={{ maxWidth: 760 }}>
          <div className="text-center mb-12">
            <span className="section-tag section-tag-teal">Dúvidas</span>
            <h2>Perguntas frequentes</h2>
          </div>
          <div className="flex flex-col gap-4">
            {FAQ.map((item) => (
              <div key={item.q} className="card p-6">
                <h3 className="font-black mb-2" style={{ color: "var(--teal)" }}>{item.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: "linear-gradient(135deg, var(--orange) 0%, #d98a00 100%)" }}>
        <div className="mx-auto px-4 text-center" style={{ maxWidth: 700 }}>
          <h2 className="mb-4" style={{ color: "#fff" }}>Agende o primeiro passeio!</h2>
          <p className="mb-8" style={{ color: "rgba(255,255,255,.88)" }}>
            Fale agora pelo WhatsApp e agende o passeio do seu pet. Respondemos rápido!
          </p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-teal">
            📱 Agendar pelo WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
