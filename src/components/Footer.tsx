export default function Footer() {
  return (
    <footer className="border-t border-white/15 px-6 py-10 text-center">

      <p className="text-sm text-gray-500">
        Una identidad propia.
      </p>

      <a
        href="https://www.instagram.com/venomous.ind/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visitar Instagram de VENOMOUS"
        className="mt-5 inline-flex items-center gap-3 text-xs tracking-[0.2em] text-gray-400 transition duration-300 hover:text-white"
      >
        <span aria-hidden="true">◎</span>
        SEGUINOS EN INSTAGRAM
      </a>

  <span className="mt-1 text-[10px] text-gray-500">
    @VENOMOUS.IND ("Click sobre Seguirnos en Instagram para visitar nuestro perfil")
</span>
      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="text-xs text-gray-600">
          © 2026 VENOMOUS. Todos los derechos reservados.
        </p>
      </div>

    </footer>
  );
}