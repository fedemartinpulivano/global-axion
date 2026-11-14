// Contenido siempre visible (sin gating por JS). Animación de entrada opcional
// vía CSS, con fallback a opacidad 1 — nunca deja secciones en blanco.
export default function Reveal({ children, className = "", delay = 0 }) {
  return (
    <div
      className={`reveal ${className}`}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
