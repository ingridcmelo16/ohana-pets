import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Banho e Tosa para Cachorros no Rio de Janeiro",
  description:
    "Banho e tosa profissional para cachorros no Rio de Janeiro. Parceria com especialistas. Preços acessíveis. Agende pelo WhatsApp!",
  alternates: { canonical: "https://ohanapets.com.br/banho-e-tosa" },
};

const WA_LINK =
  "https://wa.me/5521999999999?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20banho%20e%20tosa%20para%20o%20meu%20pet.";

export default function BanhoTosaPage() {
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
              🛁 Banho & Tosa
            </span>
            <h1 className="mb-4">
              Seu pet{" "}
              <span style={{ color: "var(--orange)" }}>lindo e perfumado</span>
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,.82)" }}>
              Em parceria com profissionais especializados, oferecemos serviços de
              banho e tosa com produtos de qualidade e muito cuidado.
            </p>
          </div>
        </div>
        <div className="wave-bottom">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block" }}>
            <path d="M0,40 C360,0 1080,80 1440,20 L1440,60 L0,60 Z" fill="var(--cream)" />
          </svg>
        </div>
      </section>

      {/* Em breve */}
      <section className="section">
        <div className="mx-auto px-4" style={{ maxWidth: 800 }}>
          <div className="card p-12 text-center">
            <div className="text-6xl mb-6">🛁</div>
            <div
              className="inline-block text-xs font-black uppercase tracking-widest rounded-full px-4 py-1.5 mb-6"
              style={{ background: "var(--orange-light, #FDE68A)", color: "var(--orange-dark, #D98E00)" }}
            >
              Em breve
            </div>
            <h2 className="mb-4" style={{ color: "var(--teal)" }}>
              Banho & Tosa chegando em breve!
            </h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "var(--text-muted)" }}>
              Estamos fechando parceria com os melhores profissionais do Rio de Janeiro
              para oferecer o melhor serviço de banho e tosa para o seu pet.
              Cadastre-se para ser avisado!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              {[
                { icon: "🌿", text: "Produtos naturais" },
                { icon: "✂️", text: "Tosa profissional" },
                { icon: "💆", text: "Massagem relaxante" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="rounded-2xl p-4 text-center"
                  style={{ background: "var(--teal-light)" }}
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <p className="text-sm font-bold" style={{ color: "var(--teal)" }}>{item.text}</p>
                </div>
              ))}
            </div>

            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-orange">
              📱 Quero ser avisado
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: "var(--cream-dark)" }}>
        <div className="mx-auto px-4 text-center" style={{ maxWidth: 700 }}>
          <h2 className="mb-4">Precisa indicar um tosador agora?</h2>
          <p className="mb-6" style={{ color: "var(--text-muted)" }}>
            Fale com a gente! Podemos indicar profissionais parceiros enquanto nosso serviço não está disponível.
          </p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-teal">
            📱 Falar com a Ohana Pets
          </a>
        </div>
      </section>
    </>
  );
}
