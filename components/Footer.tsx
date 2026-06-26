import Link from "next/link";

const WA_LINK =
  "https://wa.me/5521999999999?text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Ohana%20Pets.";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: "#0E1C1C", color: "#fff" }}>
      <div className="container mx-auto px-4 py-14" style={{ maxWidth: 1100 }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <p className="text-3xl font-black mb-1">
              <span style={{ color: "var(--teal-light, #E0F2F1)" }}>OHANA</span>{" "}
              <span style={{ color: "var(--orange)" }}>PETS</span> 🐾
            </p>
            <p className="text-sm leading-relaxed mt-3" style={{ color: "#9CA3AF" }}>
              Ohana significa família — e cada pet que cuidamos faz parte da nossa.
              Passeios, hospedagem e banho & tosa com muito amor no Rio de Janeiro.
            </p>
            <a
              href="https://www.instagram.com/ohanapetspasseio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-sm font-bold transition-colors"
              style={{ color: "var(--orange)" }}
            >
              📷 @ohanapetspasseio
            </a>
          </div>

          {/* Links */}
          <div>
            <p className="font-black text-xs uppercase tracking-widest mb-5" style={{ color: "var(--orange)" }}>
              Serviços
            </p>
            <ul className="space-y-3 text-sm" style={{ color: "#9CA3AF" }}>
              {[
                ["/passeios", "🦮 Passeios"],
                ["/hospedagem", "🏠 Hospedagem"],
                ["/banho-e-tosa", "🛁 Banho & Tosa"],
                ["/contato", "💬 Contato"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-black text-xs uppercase tracking-widest mb-5" style={{ color: "var(--orange)" }}>
              Fale conosco
            </p>
            <ul className="space-y-3 text-sm" style={{ color: "#9CA3AF" }}>
              <li>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  📱 (21) 99999-9999
                </a>
              </li>
              <li>
                <a href="mailto:contato@ohanapets.com.br" className="hover:text-white transition-colors">
                  ✉️ contato@ohanapets.com.br
                </a>
              </li>
              <li>📍 Rio de Janeiro, RJ</li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-xs gap-3"
          style={{ borderTop: "1px solid #1f2e2e", color: "#6B7280" }}
        >
          <p>© {year} Ohana Pets. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <Link href="/politica-de-privacidade" className="hover:text-white transition-colors">
              Política de Privacidade
            </Link>
            <Link href="/termos-de-uso" className="hover:text-white transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
