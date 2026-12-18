"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "./CartContext";
import Image from "next/image";
export default function Navbar() {
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="relative z-50 w-full border-b border-white/15 bg-black">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* LOGO */}

<Link
  href="/"
  onClick={closeMenu}
  className="flex items-center"
>
  <Image
    src="/images/logo-venomous.png"
    alt="VENOMOUS"
    width={160}
    height={60}
    priority
    className="h-auto w-32 object-contain sm:w-40"
  />
</Link>

        {/* MENÚ DESKTOP */}

        <div className="hidden items-center gap-10 text-sm md:flex">

          <Link href="/" className="transition hover:text-gray-400">
            Inicio
          </Link>

          <Link href="/productos" className="transition hover:text-gray-400">
            Productos
          </Link>

          <Link href="/login" className="transition hover:text-gray-400">
            Mi cuenta
          </Link>

        </div>

        {/* ACCIONES */}

        <div className="flex items-center gap-3">

          <Link
            href="/carrito"
            onClick={closeMenu}
            className="border border-white/60 px-3 py-2 text-xs transition hover:bg-white hover:text-black sm:px-5 sm:text-sm"
            aria-label={`Carrito con ${count} productos`}
          >
            Carrito ({count})
          </Link>

          {/* BOTÓN HAMBURGUESA */}

          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-white/30 md:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >

            <span
              className={`h-0.5 w-5 bg-white transition-all duration-300 ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />

            <span
              className={`h-0.5 w-5 bg-white transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />

            <span
              className={`h-0.5 w-5 bg-white transition-all duration-300 ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />

          </button>

        </div>

      </nav>

      {/* MENÚ MÓVIL */}

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`absolute left-0 top-full w-full border-b border-white/20 bg-black px-6 shadow-xl transition-all duration-300 md:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >

        <div className="flex flex-col gap-7 py-8 text-center text-sm tracking-[0.2em]">

          <Link href="/" onClick={closeMenu} className="hover:text-gray-400">
            INICIO
          </Link>

          <Link href="/productos" onClick={closeMenu} className="hover:text-gray-400">
            PRODUCTOS
          </Link>

          <Link href="/login" onClick={closeMenu} className="hover:text-gray-400">
            MI CUENTA
          </Link>

          <Link href="/carrito" onClick={closeMenu} className="hover:text-gray-400">
            CARRITO ({count})
          </Link>

        </div>

      </div>

    </header>
  );
}
