import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hospedagem para Pets no Rio de Janeiro",
  description:
    "Hospedagem pet familiar e segura no Rio de Janeiro. Seu cachorro fica num lar, não numa gaiola. Agende pelo WhatsApp!",
  alternates: { canonical: "https://ohanapets.com.br/hospedagem" },
};

const WA_LINK =
  "https://wa.me/5521999999999?text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20sobre%20a%20hospedagem.";

export default function HospedagemPage() {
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
              🏠 Hospedagem
            </span>
            <h1 className="mb-4">
              Um lar para o seu pet{" "}
              <span style={{ color: "var(--orange)" }}>enquanto você viaja</span>
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,.82)" }}>
              Nada de canis ou gaiolas. Aqui seu pet fica num ambiente familiar,
              confortável e cheio de amor — exatamente como em casa.
            </p>
          </div>
        </div>
        <div className="wave-bottom">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block" }}>
            <path d="M0,40 C360,0 1080,80 1440,20 L1440,60 L0,60 Z" fill="var(--cream)" />
          </svg>
        </div>
      </section>

      {/* Em breve badge + conteúdo */}
      <section className="section">
        <div className="mx-auto px-4" style={{ maxWidth: 800 }}>
          <div className="card p-12 text-center">
            <div className="text-6xl mb-6">🏠</div>
            <div
              className="inline-block text-xs font-black uppercase tracking-widest rounded-full px-4 py-1.5 mb-6"
              style={{ background: "var(--orange-light, #FDE68A)", color: "var(--orange-dark, #D98E00)" }}
            >
              Em breve
            </div>
            <h2 className="mb-4" style={{ color: "var(--teal)" }}>
              Hospedagem chegando em breve!
            </h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "var(--text-muted)" }}>
              Estamos preparando um espaço incrível para receber o seu pet com todo o
              conforto e carinho que ele merece. Entre na lista de espera e seja o
              primeiro a saber quando abrir!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              {[
                { icon: "🛋️", text: "Ambiente familiar" },
                { icon: "📸", text: "Fotos e vídeos diários" },
                { icon: "🦴", text: "Alimentação incluída" },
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
              📱 Entrar na lista de espera
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: "var(--cream-dark)" }}>
        <div className="mx-auto px-4 text-center" style={{ maxWidth: 700 }}>
          <h2 className="mb-4">Precisa de hospedagem urgente?</h2>
          <p className="mb-6" style={{ color: "var(--text-muted)" }}>
            Fale conosco pelo WhatsApp e encontramos a melhor solução para o seu pet.
          </p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-teal">
            📱 Falar com a Ohana Pets
          </a>
        </div>
      </section>
    </>
  );
}
