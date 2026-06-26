import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ohana Pets — Passeios, Hospedagem e Banho & Tosa no Rio de Janeiro",
  description:
    "Passeios de cachorro, hospedagem pet e banho & tosa com muito amor no Rio de Janeiro. Cada pet é família na Ohana Pets. Agende agora pelo WhatsApp!",
  alternates: { canonical: "https://ohanapets.com.br" },
};

const WA = "https://wa.me/5521999999999?text=Ol%C3%A1%21%20Quero%20saber%20mais%20sobre%20a%20Ohana%20Pets.";

/* ─ Testimonials ─────────────────────────────────────────── */
const REVIEWS = [
  { name: "Ana Paula M.", pet: "Luna 🐶", stars: 5, text: "A Ohana mudou a rotina da minha cachorra. Ela fica animadíssima quando percebe que é dia de passeio!" },
  { name: "Carlos E.", pet: "Thor 🐕", stars: 5, text: "Deixei o Thor na hospedagem e fiquei tranquilíssimo. Recebi fotos e vídeos o dia todo. Nota 10." },
  { name: "Mariana S.", pet: "Mel 🐩", stars: 5, text: "Profissionalismo e carinho em dose dupla. A Mel voltou do banho impecável e super feliz." },
  { name: "Pedro R.", pet: "Bob 🦮", stars: 5, text: "Serviço impecável, equipe atenciosa e o Bob adorou! Com certeza voltarei sempre." },
];

export default function HomePage() {
  return (
    <>
      {/* ═══════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════ */}
      <section
        style={{
          background: "#0a1f1e",
          position: "relative",
          overflow: "hidden",
          minHeight: "92vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Dot grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(circle, rgba(23,123,120,.25) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            opacity: 0.6,
          }}
        />

        {/* Glow blobs */}
        <div style={{ position:"absolute", top:"-10%", left:"5%", width:600, height:600, borderRadius:"9999px", background:"radial-gradient(circle, rgba(245,161,0,.12) 0%, transparent 65%)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:"-15%", right:"0%", width:700, height:700, borderRadius:"9999px", background:"radial-gradient(circle, rgba(23,123,120,.25) 0%, transparent 65%)", pointerEvents:"none" }} />

        <div className="container" style={{ position:"relative", zIndex:1, paddingTop:"6rem", paddingBottom:"6rem" }}>
          {/* Badge */}
          <div style={{ marginBottom:"2rem" }}>
            <span className="pill pill-dark" style={{ fontSize:".7rem" }}>
              🐾 Rio de Janeiro · Desde 2022
            </span>
          </div>

          {/* Headline */}
          <h1 style={{ color:"#fff", maxWidth:820, marginBottom:"1.5rem" }}>
            Seu pet merece{" "}
            <span className="text-gradient-orange">o melhor</span>
            <br />
            cuidado do mundo
          </h1>

          <p style={{ color:"rgba(255,255,255,.55)", fontSize:"clamp(1rem, 2vw, 1.25rem)", maxWidth:520, lineHeight:1.7, marginBottom:"2.5rem", fontWeight:600 }}>
            Passeios, hospedagem e banho & tosa com muito amor.
            Na Ohana Pets, cada animal é família — sem exceções.
          </p>

          {/* CTAs */}
          <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap", marginBottom:"4rem" }}>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-orange" style={{ fontSize:"1rem", padding:".9rem 2.2rem" }}>
              📱 Agendar agora
            </a>
            <Link href="/passeios" className="btn btn-ghost-white" style={{ fontSize:"1rem", padding:".9rem 2.2rem" }}>
              Ver serviços →
            </Link>
          </div>

          {/* Stats row */}
          <div style={{ display:"flex", gap:"3rem", flexWrap:"wrap" }}>
            {[
              ["200+", "pets atendidos"],
              ["5.0 ★", "avaliação média"],
              ["100%", "clientes satisfeitos"],
            ].map(([num, label]) => (
              <div key={label}>
                <p style={{ fontSize:"clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight:900, letterSpacing:"-.04em", color:"var(--orange)", lineHeight:1 }}>{num}</p>
                <p style={{ fontSize:".8rem", color:"rgba(255,255,255,.4)", fontWeight:700, marginTop:".25rem", textTransform:"uppercase", letterSpacing:".06em" }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          BENTO GRID — Serviços
      ═══════════════════════════════════════════ */}
      <section className="section" style={{ background:"var(--cream)" }}>
        <div className="container">
          {/* Header */}
          <div style={{ marginBottom:"3.5rem" }}>
            <span className="pill pill-orange" style={{ marginBottom:"1rem" }}>Nossos serviços</span>
            <h2 style={{ maxWidth:560 }}>
              Tudo que seu pet precisa,{" "}
              <span className="text-gradient-teal">em um só lugar</span>
            </h2>
          </div>

          {/* Grid */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(12, 1fr)", gridTemplateRows:"auto", gap:"1.25rem" }}>

            {/* Card grande — Passeios */}
            <div
              className="card"
              style={{ gridColumn:"span 7", padding:"2.5rem", background:"var(--teal-dim)", border:"1px solid rgba(255,255,255,.08)", minHeight:320, display:"flex", flexDirection:"column", justifyContent:"space-between", position:"relative", overflow:"hidden" }}
            >
              <div style={{ position:"absolute", top:-60, right:-60, width:240, height:240, borderRadius:"9999px", background:"radial-gradient(circle, rgba(245,161,0,.15) 0%, transparent 70%)", pointerEvents:"none" }} />
              <div>
                <span style={{ fontSize:"3rem", marginBottom:"1.25rem", display:"block" }}>🦮</span>
                <h3 style={{ color:"#fff", fontSize:"1.6rem", marginBottom:".75rem" }}>Passeios diários</h3>
                <p style={{ color:"rgba(255,255,255,.55)", fontSize:".95rem", lineHeight:1.7, maxWidth:360 }}>
                  Caminhadas supervisionadas, energia gasta, socialização garantida.
                  Relatório fotográfico no WhatsApp após cada saída.
                </p>
              </div>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:"2rem" }}>
                <p style={{ color:"var(--orange)", fontWeight:900, fontSize:"1.4rem" }}>A partir de R$ 45</p>
                <Link href="/passeios" className="btn btn-orange" style={{ fontSize:".85rem", padding:".6rem 1.4rem" }}>
                  Ver planos →
                </Link>
              </div>
            </div>

            {/* Card — Hospedagem */}
            <div
              className="card"
              style={{ gridColumn:"span 5", padding:"2.5rem", background:"var(--white)", minHeight:320, display:"flex", flexDirection:"column", justifyContent:"space-between", position:"relative" }}
            >
              <div>
                <span style={{ fontSize:"3rem", marginBottom:"1.25rem", display:"block" }}>🏠</span>
                <h3 style={{ color:"var(--teal)", fontSize:"1.4rem", marginBottom:".75rem" }}>Hospedagem</h3>
                <p style={{ color:"var(--text-2)", fontSize:".92rem", lineHeight:1.7 }}>
                  Nada de canis. Seu pet fica num lar de verdade, com conforto e muito amor, enquanto você viaja.
                </p>
              </div>
              <div style={{ marginTop:"2rem" }}>
                <span className="pill pill-orange" style={{ marginBottom:"1rem" }}>Em breve</span>
                <div>
                  <Link href="/hospedagem" className="btn btn-outline" style={{ fontSize:".85rem", padding:".6rem 1.4rem" }}>
                    Lista de espera →
                  </Link>
                </div>
              </div>
            </div>

            {/* Card — Banho & Tosa */}
            <div
              className="card"
              style={{ gridColumn:"span 4", padding:"2.5rem", background:"var(--white)", minHeight:220, display:"flex", flexDirection:"column", justifyContent:"space-between" }}
            >
              <div>
                <span style={{ fontSize:"2.5rem", marginBottom:"1rem", display:"block" }}>🛁</span>
                <h3 style={{ color:"var(--teal)", fontSize:"1.2rem", marginBottom:".6rem" }}>Banho & Tosa</h3>
                <p style={{ color:"var(--text-2)", fontSize:".88rem", lineHeight:1.65 }}>
                  Parceria com profissionais especializados para deixar seu pet lindo.
                </p>
              </div>
              <span className="pill pill-orange" style={{ marginTop:"1.5rem", alignSelf:"flex-start" }}>Em breve</span>
            </div>

            {/* Card — Instagram */}
            <div
              style={{ gridColumn:"span 4", padding:"2.5rem", background:"linear-gradient(135deg, #177B78 0%, #1fada9 100%)", borderRadius:20, minHeight:220, display:"flex", flexDirection:"column", justifyContent:"space-between" }}
            >
              <div>
                <span style={{ fontSize:"2.5rem", marginBottom:"1rem", display:"block" }}>📷</span>
                <h3 style={{ color:"#fff", fontSize:"1.2rem", marginBottom:".6rem" }}>No Instagram</h3>
                <p style={{ color:"rgba(255,255,255,.65)", fontSize:".88rem", lineHeight:1.65 }}>
                  Veja fotos e vídeos dos pets que cuidamos todo dia.
                </p>
              </div>
              <a
                href="https://www.instagram.com/ohanapetspasseio"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-white"
                style={{ alignSelf:"flex-start", fontSize:".82rem", padding:".55rem 1.2rem", marginTop:"1.5rem" }}
              >
                @ohanapetspasseio →
              </a>
            </div>

            {/* Card — WhatsApp CTA */}
            <div
              style={{ gridColumn:"span 4", padding:"2.5rem", background:"linear-gradient(135deg, var(--orange) 0%, #e89300 100%)", borderRadius:20, minHeight:220, display:"flex", flexDirection:"column", justifyContent:"space-between" }}
            >
              <div>
                <span style={{ fontSize:"2.5rem", marginBottom:"1rem", display:"block" }}>📱</span>
                <h3 style={{ color:"#fff", fontSize:"1.2rem", marginBottom:".6rem" }}>Agende agora</h3>
                <p style={{ color:"rgba(255,255,255,.75)", fontSize:".88rem", lineHeight:1.65 }}>
                  Resposta em minutos pelo WhatsApp. Simples e sem complicação.
                </p>
              </div>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ background:"#fff", color:"var(--orange-dim)", fontWeight:900, alignSelf:"flex-start", fontSize:".82rem", padding:".55rem 1.2rem", marginTop:"1.5rem", borderRadius:9999 }}
              >
                Falar no WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          POR QUE OHANA — strip de diferenciais
      ═══════════════════════════════════════════ */}
      <section style={{ background:"var(--teal-dim)", padding:"5rem 0", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle, rgba(255,255,255,.06) 1px, transparent 1px)", backgroundSize:"24px 24px" }} />
        <div className="container" style={{ position:"relative", zIndex:1 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"5rem", alignItems:"center" }}>
            <div>
              <span className="pill pill-dark" style={{ marginBottom:"1.25rem" }}>Por que nos escolher</span>
              <h2 style={{ color:"#fff", marginBottom:"1.25rem" }}>
                Cuidado que vai{" "}
                <span className="text-gradient-orange">além do óbvio</span>
              </h2>
              <p style={{ color:"rgba(255,255,255,.5)", fontSize:"1.05rem", lineHeight:1.75, fontWeight:600 }}>
                Não somos um app. Somos pessoas que amam animais e tratam cada pet como se fosse da família.
              </p>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-orange" style={{ marginTop:"2rem" }}>
                Conhecer a Ohana →
              </a>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:"1.25rem" }}>
              {[
                { icon:"💚", title:"Amor de verdade", desc:"Cada animal é tratado com carinho individualizado. Sem fórmulas prontas." },
                { icon:"📸", title:"Relatórios diários", desc:"Fotos e vídeos enviados pelo WhatsApp para você ficar tranquilo o tempo todo." },
                { icon:"🏥", title:"Segurança sempre", desc:"Profissionais experientes com raças de todos os portes e temperamentos." },
                { icon:"🗓️", title:"Segunda a domingo", desc:"Atendimento todos os dias, adaptado à rotina de quem não para." },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{ display:"flex", gap:"1rem", alignItems:"flex-start", padding:"1.25rem 1.5rem", background:"rgba(255,255,255,.06)", borderRadius:14, border:"1px solid rgba(255,255,255,.08)" }}
                >
                  <span style={{ fontSize:"1.5rem", flexShrink:0 }}>{item.icon}</span>
                  <div>
                    <p style={{ color:"#fff", fontWeight:800, fontSize:".95rem", marginBottom:".25rem" }}>{item.title}</p>
                    <p style={{ color:"rgba(255,255,255,.45)", fontSize:".85rem", lineHeight:1.6 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          DEPOIMENTOS
      ═══════════════════════════════════════════ */}
      <section className="section" style={{ background:"var(--cream-2)" }}>
        <div className="container">
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:"3rem", gap:"2rem", flexWrap:"wrap" }}>
            <div>
              <span className="pill pill-teal" style={{ marginBottom:"1rem" }}>Depoimentos</span>
              <h2>
                O que as famílias{" "}
                <span className="text-gradient-orange">dizem</span>
              </h2>
            </div>
            <a
              href="https://www.instagram.com/ohanapetspasseio"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{ flexShrink:0 }}
            >
              Ver no Instagram →
            </a>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(260px, 1fr))", gap:"1.25rem" }}>
            {REVIEWS.map((r) => (
              <div
                key={r.name}
                className="card"
                style={{ padding:"1.75rem" }}
              >
                <div style={{ display:"flex", gap:".2rem", marginBottom:"1rem", color:"var(--orange)", fontSize:"1rem" }}>
                  {"★".repeat(r.stars)}
                </div>
                <p style={{ color:"var(--text-2)", fontSize:".9rem", lineHeight:1.75, fontStyle:"italic", marginBottom:"1.25rem" }}>
                  &ldquo;{r.text}&rdquo;
                </p>
                <div style={{ borderTop:"1px solid var(--border)", paddingTop:"1rem" }}>
                  <p style={{ fontWeight:800, fontSize:".88rem", color:"var(--text)" }}>{r.name}</p>
                  <p style={{ fontSize:".78rem", color:"var(--text-3)", marginTop:".1rem" }}>Tutora da {r.pet}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CTA FINAL
      ═══════════════════════════════════════════ */}
      <section
        style={{ background:"#0a1f1e", padding:"7rem 0", position:"relative", overflow:"hidden" }}
      >
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle, rgba(245,161,0,.06) 1px, transparent 1px)", backgroundSize:"28px 28px" }} />
        <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:600, height:400, borderRadius:"9999px", background:"radial-gradient(circle, rgba(23,123,120,.3) 0%, transparent 65%)", pointerEvents:"none" }} />

        <div className="container" style={{ position:"relative", zIndex:1, textAlign:"center" }}>
          <span className="pill pill-dark" style={{ marginBottom:"1.5rem" }}>Pronto para começar?</span>
          <h2 style={{ color:"#fff", maxWidth:640, margin:"0 auto 1.25rem" }}>
            Seu pet merece a{" "}
            <span className="text-gradient-orange">Ohana</span>
          </h2>
          <p style={{ color:"rgba(255,255,255,.45)", fontSize:"1.1rem", maxWidth:480, margin:"0 auto 2.5rem", lineHeight:1.7, fontWeight:600 }}>
            Agende pelo WhatsApp em segundos. Respondemos rápido e sem burocracia.
          </p>
          <div style={{ display:"flex", gap:"1rem", justifyContent:"center", flexWrap:"wrap" }}>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-orange" style={{ fontSize:"1.05rem", padding:"1rem 2.5rem" }}>
              📱 Agendar pelo WhatsApp
            </a>
            <Link href="/contato" className="btn btn-ghost-white" style={{ fontSize:"1.05rem", padding:"1rem 2.5rem" }}>
              Ver todas as opções
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
