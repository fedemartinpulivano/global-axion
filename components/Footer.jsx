import { CONTACTO, waLink } from "@/lib/data";
import BrandLogo from "./BrandLogo";

export function WhatsAppFloat() {
  return (
    <a
      href={waLink("Hola, quiero hacer una consulta sobre comercio exterior.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid size-11 place-items-center border border-white/35 bg-night text-white transition-colors hover:bg-action focus-visible:outline-orange sm:right-6 sm:bottom-6"
    >
      <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/15 bg-night py-12 text-white/75 sm:py-16">
      <div className="editorial-wrap grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.7fr)_minmax(0,1fr)]">
        <div className="sm:col-span-2 lg:col-span-1">
          <BrandLogo tone="light" className="w-44" />
          <p className="mt-5 max-w-2xs text-sm leading-relaxed">
            Comercio exterior en outsourcing: importación y exportación con información
            y respaldo. Desde 2002.
          </p>
        </div>

        <nav aria-label="Navegación al pie">
          <p className="eyebrow text-white">Navegación</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href="/#servicios" className="underline-offset-4 hover:text-white hover:underline focus-visible:outline-orange">Servicios</a></li>
            <li><a href="/outsourcing" className="underline-offset-4 hover:text-white hover:underline focus-visible:outline-orange">Outsourcing</a></li>
            <li><a href="/#contacto" className="underline-offset-4 hover:text-white hover:underline focus-visible:outline-orange">Contacto</a></li>
          </ul>
        </nav>

        <div className="text-sm leading-relaxed">
          <p className="eyebrow text-white">Contacto</p>
          <p className="mt-4">
            Desde Argentina{" "}
            <a href={CONTACTO.telArgentinaHref} className="text-white underline-offset-4 hover:underline focus-visible:outline-orange">{CONTACTO.telArgentina}</a>
          </p>
          <p className="mt-2">
            Desde el exterior{" "}
            <a href={CONTACTO.telExteriorHref} className="text-white underline-offset-4 hover:underline focus-visible:outline-orange">{CONTACTO.telExterior}</a>
          </p>
          <p className="mt-2">
            <a href={`mailto:${CONTACTO.email}`} className="text-white underline-offset-4 hover:underline focus-visible:outline-orange">{CONTACTO.email}</a>
          </p>
        </div>
      </div>

      <div className="editorial-wrap mt-10">
        <p className="border-t border-white/20 pt-5 pr-12 text-xs text-white/65">
          © {new Date().getFullYear()} Global Axion. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
