const WA_LINK =
  "https://wa.me/5521999999999?text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Ohana%20Pets.";

export default function WhatsAppButton() {
  return (
    <>
      <style>{`
        .wa-btn { transition: transform .2s, box-shadow .2s; }
        .wa-btn:hover { transform: scale(1.12); box-shadow: 0 10px 36px rgba(37,211,102,.6) !important; }
      `}</style>
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco pelo WhatsApp"
        className="wa-btn"
        style={{
          position: "fixed",
          bottom: "1.5rem",
          right: "1.5rem",
          zIndex: 50,
          width: 60,
          height: 60,
          borderRadius: "9999px",
          background: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 20px rgba(37,211,102,.45)",
        }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M16 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.35.616 4.557 1.692 6.472L2.667 29.333l7.07-1.657A13.27 13.27 0 0016 29.333c7.364 0 13.333-5.97 13.333-13.333C29.333 8.636 23.364 2.667 16 2.667z"
            fill="white"
          />
          <path
            d="M22.133 19.067c-.32-.16-1.893-.933-2.187-1.04-.293-.107-.507-.16-.72.16-.213.32-.827 1.04-.987 1.253-.16.213-.373.24-.693.08-.32-.16-1.36-.5-2.587-1.6-.96-.853-1.6-1.906-1.787-2.226-.187-.32-.02-.493.14-.653.144-.144.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.987-2.373-.26-.627-.52-.54-.72-.547h-.613c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667 0 1.573 1.147 3.093 1.307 3.306.16.213 2.253 3.44 5.46 4.827.76.327 1.353.52 1.817.667.764.24 1.46.206 2.007.126.613-.09 1.893-.774 2.16-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373z"
            fill="#25D366"
          />
        </svg>
      </a>
    </>
  );
}
