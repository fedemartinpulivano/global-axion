import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer, { WhatsAppFloat } from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://globalaxion.vercel.app"),
  title: "Global Axion — Su negocio en el mundo",
  description:
    "Empresa argentina creada en 2002, dedicada al servicio del comercio internacional en sus distintas etapas. Gestionamos el departamento de comercio exterior de su empresa en forma outsourcing.",
  // La imagen sale de app/opengraph-image.jpg; título y descripción se toman de cada página.
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Global Axion",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@1&family=Inter:wght@400..700&family=Sofia+Sans:wght@400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
