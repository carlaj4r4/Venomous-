"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/CartContext";

export default function CartPage() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">

        {/* ENCABEZADO */}
        <div className="mb-12">
          <p className="mb-3 text-xs tracking-[0.4em] text-gray-500">
            VENOMOUS / TU SELECCIÓN
          </p>

          <h1 className="text-4xl font-bold tracking-widest md:text-5xl">
            TU CARRITO
          </h1>

          <p className="mt-4 text-sm text-gray-400">
            {totalItems === 0
              ? "Todavía no agregaste productos."
              : `${totalItems} producto${totalItems !== 1 ? "s" : ""} en tu carrito.`}
          </p>
        </div>

        {/* CARRITO VACÍO */}
        {items.length === 0 ? (
          <section className="flex min-h-[350px] flex-col items-center justify-center border border-white/10 px-6 text-center">

            <h2 className="mb-4 text-2xl font-semibold tracking-widest">
              TU CARRITO ESTÁ VACÍO
            </h2>

            <p className="mb-8 max-w-md text-sm text-gray-400">
              Parece que todavía no encontraste algo que te guste.
              Explorá nuestra colección y descubrí tu próximo favorito.
            </p>

            <Link
              href="/productos"
              className="border border-white px-8 py-3 text-xs tracking-[0.25em] transition hover:bg-white hover:text-black"
            >
              EXPLORAR PRODUCTOS
            </Link>

          </section>
        ) : (

          /* CARRITO CON PRODUCTOS */
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_350px]">

            {/* LISTA DE PRODUCTOS */}
            <section>

              <div className="mb-6 flex items-center justify-between border-b border-white/20 pb-4">
                <h2 className="text-sm tracking-[0.25em]">
                  PRODUCTOS
                </h2>

                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs text-gray-500 transition hover:text-red-400"
                >
                  VACIAR CARRITO
                </button>
              </div>

              <div className="space-y-8">

                {items.map((item) => (
                  <article
                    key={item.id}
                    className="grid grid-cols-[100px_1fr] gap-5 border-b border-white/10 pb-8 sm:grid-cols-[130px_1fr]"
                  >

                    {/* IMAGEN */}
                    <div className="relative aspect-square overflow-hidden bg-neutral-900">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-width: 640px) 100px, 130px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs text-gray-600">
                          SIN IMAGEN
                        </div>
                      )}
                    </div>

                    {/* INFORMACIÓN DEL PRODUCTO */}
                    <div className="flex flex-col justify-between">

                      <div>
                        <h3 className="text-lg font-semibold tracking-wide">
                          {item.name}
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                          {formatPrice(item.price)}
                        </p>
                      </div>

                      {/* CANTIDAD Y SUBTOTAL */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

                        <div className="flex items-center border border-white/30">

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            disabled={item.quantity === 1}
                            aria-label="Disminuir cantidad"
                            className="px-4 py-2 text-lg transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            −
                          </button>

                          <span className="min-w-10 text-center text-sm">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label="Aumentar cantidad"
                            className="px-4 py-2 text-lg transition hover:bg-white hover:text-black"
                          >
                            +
                          </button>

                        </div>

                        <p className="text-sm font-semibold">
                          {formatPrice(item.price * item.quantity)}
                        </p>

                      </div>

                      {/* ELIMINAR PRODUCTO */}
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="mt-4 w-fit text-xs tracking-wider text-gray-500 transition hover:text-red-400"
                      >
                        ELIMINAR PRODUCTO
                      </button>

                    </div>

                  </article>
                ))}

              </div>

            </section>

            {/* RESUMEN DE COMPRA */}
            <aside className="h-fit border border-white/15 p-6">

              <h2 className="mb-8 text-sm tracking-[0.3em]">
                RESUMEN
              </h2>

              <div className="space-y-5 border-b border-white/10 pb-6">

                <div className="flex justify-between text-sm text-gray-400">
                  <span>Productos ({totalItems})</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>

                <div className="flex justify-between text-sm text-gray-400">
                  <span>Envío</span>
                  <span>A calcular</span>
                </div>

              </div>

              <div className="flex justify-between py-6">
                <span className="text-sm tracking-widest">
                  TOTAL
                </span>

                <span className="text-lg font-bold">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed bg-white/20 py-4 text-xs tracking-[0.25em] text-gray-400"
                title="El sistema de pagos todavía no está conectado"
              >
                FINALIZAR COMPRA
              </button>

              <p className="mt-4 text-center text-xs text-gray-500">
                Próximamente podrás completar tu compra.
              </p>

              <Link
                href="/productos"
                className="mt-6 block text-center text-xs tracking-widest text-gray-400 transition hover:text-white"
              >
                ← SEGUIR COMPRANDO
              </Link>

            </aside>

          </div>
        )}

      </div>
    </main>
  );
}