import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Política de Privacidade da Ohana Pets — como coletamos e usamos seus dados.",
};

export default function PoliticaPage() {
  return (
    <section className="section">
      <div className="mx-auto px-4" style={{ maxWidth: 760 }}>
        <h1 className="mb-2" style={{ color: "var(--teal)" }}>Política de Privacidade</h1>
        <p className="mb-10 text-sm" style={{ color: "var(--text-muted)" }}>
          Última atualização: junho de 2025
        </p>

        {[
          {
            title: "1. Quem somos",
            text: "Ohana Pets é uma empresa de passeios, hospedagem e banho & tosa para pets, localizada no Rio de Janeiro, RJ.",
          },
          {
            title: "2. Quais dados coletamos",
            text: "Coletamos nome, telefone (WhatsApp) e, quando fornecido, e-mail — apenas para prestação dos serviços contratados. Não coletamos dados de pagamento diretamente; quando aplicável, utilizamos plataformas terceiras.",
          },
          {
            title: "3. Como usamos seus dados",
            text: "Seus dados são usados exclusivamente para: (a) entrar em contato sobre agendamentos e serviços, (b) enviar relatórios fotográficos do seu pet, (c) responder dúvidas. Nunca vendemos ou compartilhamos seus dados com terceiros para fins comerciais.",
          },
          {
            title: "4. Base legal (LGPD)",
            text: "O tratamento dos dados é baseado no consentimento do titular (Art. 7º, I da Lei nº 13.709/2018 — LGPD) e na execução de contrato (Art. 7º, V).",
          },
          {
            title: "5. Cookies e analytics",
            text: "Este site pode utilizar ferramentas de analytics (como Google Analytics) para medir audiência de forma agregada e anônima. Nenhum dado pessoal identificável é compartilhado com essas ferramentas.",
          },
          {
            title: "6. Seus direitos",
            text: "Você tem o direito de solicitar: acesso, correção, exclusão, portabilidade ou oposição ao tratamento dos seus dados. Para exercer qualquer direito, entre em contato pelo e-mail: contato@ohanapets.com.br.",
          },
          {
            title: "7. Contato",
            text: "Dúvidas sobre esta política? Fale conosco: contato@ohanapets.com.br ou pelo WhatsApp (21) 99999-9999.",
          },
        ].map((s) => (
          <div key={s.title} className="mb-8">
            <h2 className="text-xl font-black mb-3" style={{ color: "var(--teal)" }}>{s.title}</h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
