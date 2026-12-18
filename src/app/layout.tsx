import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartContext";
import "./globals.css";


export const metadata: Metadata = {
  title: "VENOMOUS | Indumentaria y accesorios de cuero",
  description:
    "Descubrí VENOMOUS, nuestra tienda de indumentaria y accesorios de cuero.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}