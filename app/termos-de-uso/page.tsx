import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de Uso da Ohana Pets — responsabilidades e condições dos serviços.",
};

export default function TermosPage() {
  return (
    <section className="section">
      <div className="mx-auto px-4" style={{ maxWidth: 760 }}>
        <h1 className="mb-2" style={{ color: "var(--teal)" }}>Termos de Uso</h1>
        <p className="mb-10 text-sm" style={{ color: "var(--text-muted)" }}>
          Última atualização: junho de 2025
        </p>

        {[
          {
            title: "1. Aceitação dos termos",
            text: "Ao contratar qualquer serviço da Ohana Pets, o tutor declara ter lido, compreendido e aceito estes Termos de Uso na íntegra.",
          },
          {
            title: "2. Serviços oferecidos",
            text: "A Ohana Pets oferece serviços de passeios, hospedagem e banho & tosa para cães. Os serviços são prestados de acordo com a disponibilidade e sujeitos a confirmação prévia.",
          },
          {
            title: "3. Responsabilidade do tutor",
            text: "O tutor declara que: (a) o animal está com vacinas em dia e é saudável no momento do serviço; (b) informou sobre condições de saúde, comportamento e necessidades especiais do animal; (c) o animal não apresenta histórico de agressividade não declarado.",
          },
          {
            title: "4. Responsabilidade da Ohana Pets",
            text: "A Ohana Pets se compromete a: (a) tratar todos os animais com carinho e respeito; (b) agir com diligência em caso de emergências de saúde; (c) comunicar imediatamente o tutor em caso de incidentes. Em casos de emergência médica, o animal será encaminhado ao veterinário mais próximo, com custos arcados pelo tutor.",
          },
          {
            title: "5. Cancelamentos",
            text: "Cancelamentos devem ser informados com pelo menos 24 horas de antecedência. Cancelamentos com menos de 24 horas poderão ser cobrados parcialmente, a critério da Ohana Pets.",
          },
          {
            title: "6. Imagens",
            text: "A Ohana Pets pode publicar fotos e vídeos dos pets nas redes sociais, salvo se o tutor solicitar expressamente o contrário por escrito (via WhatsApp ou e-mail).",
          },
          {
            title: "7. Alterações",
            text: "Estes termos podem ser atualizados a qualquer momento. Continuando a usar os serviços após atualização, o tutor aceita os novos termos.",
          },
          {
            title: "8. Foro",
            text: "Fica eleito o foro da Comarca do Rio de Janeiro, RJ, para dirimir quaisquer controvérsias oriundas deste instrumento.",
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
