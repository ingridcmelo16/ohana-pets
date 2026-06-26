import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section flex items-center justify-center min-h-[60vh]">
      <div className="text-center" style={{ maxWidth: 500 }}>
        <div className="text-8xl mb-6">🐾</div>
        <h1 className="mb-4" style={{ color: "var(--teal)" }}>404 — Página não encontrada</h1>
        <p className="mb-8 text-lg" style={{ color: "var(--text-muted)" }}>
          Opa! Parece que este caminho não existe. O pet deve ter passado por aqui e desorientado a rota. 🐶
        </p>
        <Link href="/" className="btn btn-orange">
          Voltar para o início
        </Link>
      </div>
    </section>
  );
}
