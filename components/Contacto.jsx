"use client";
import { useState } from "react";
import { CONTACTO, SERVICIOS, waLink } from "@/lib/data";

const canales = [
  { titulo: "Desde Argentina", texto: CONTACTO.telArgentina, href: CONTACTO.telArgentinaHref },
  { titulo: "Desde el exterior", texto: CONTACTO.telExterior, href: CONTACTO.telExteriorHref },
  { titulo: "Email", texto: CONTACTO.email, href: `mailto:${CONTACTO.email}` },
];

const fieldClass =
  "block min-h-12 w-full min-w-0 border-b border-ink/30 bg-transparent py-2 pr-2 text-base text-ink transition-colors focus:border-blue focus:outline-none";

const labelClass = "block text-sm font-semibold text-ink";

export default function Contacto() {
  const [form, setForm] = useState({ nombre: "", empresa: "", servicio: "", mensaje: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const cuerpo = () =>
    [
      `Hola, soy ${form.nombre || "—"}${form.empresa ? ` de ${form.empresa}` : ""}.`,
      form.servicio ? `Quiero consultar por: ${form.servicio}.` : "",
      form.mensaje,
    ]
      .filter(Boolean)
      .join("\n");

  const enviarWhatsApp = () => window.open(waLink(cuerpo()), "_blank", "noopener,noreferrer");
  const enviarEmail = () => {
    const subject = encodeURIComponent(
      form.servicio ? `Consulta: ${form.servicio}` : "Consulta comercio exterior"
    );
    window.location.href = `mailto:${CONTACTO.email}?subject=${subject}&body=${encodeURIComponent(cuerpo())}`;
  };

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="border-t border-ink/15 bg-canvas py-[clamp(3.75rem,8vw,8rem)]">
      <div className="editorial-wrap grid gap-12 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1fr)] lg:gap-[9vw]">
        <div>
          <div className="mb-6 h-0.5 w-10 bg-orange" aria-hidden="true" />
          <h2 id="contacto-titulo" className="section-display text-ink">
            Contactanos
          </h2>
          <p className="mt-5 max-w-[35ch] text-lg leading-relaxed text-body">
            Contanos qué necesitás y te respondemos con los próximos pasos.
          </p>

          <dl className="mt-8 max-w-lg border-t border-ink/20">
            {canales.map(({ titulo, texto, href }) => (
              <div key={titulo} className="grid items-baseline gap-x-4 gap-y-1 border-b border-ink/20 py-3 sm:grid-cols-[minmax(8rem,0.8fr)_minmax(0,1.2fr)]">
                <dt className="text-sm text-body">{titulo}</dt>
                <dd>
                  <a href={href} className="font-display text-lg font-semibold text-ink break-words underline-offset-4 hover:underline">
                    {texto}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form
          aria-label="Consulta de comercio exterior"
          className="grid min-w-0 content-start gap-y-6 border-t border-ink/20 pt-6 sm:grid-cols-2 sm:gap-x-6 lg:border-t-0 lg:pt-1"
          onSubmit={(event) => {
            event.preventDefault();
            enviarWhatsApp();
          }}
        >
          <label className={labelClass}>
            Tu nombre
            <input className={fieldClass} value={form.nombre} onChange={set("nombre")} autoComplete="name" />
          </label>
          <label className={labelClass}>
            Empresa <span className="font-normal text-body">(opcional)</span>
            <input className={fieldClass} value={form.empresa} onChange={set("empresa")} autoComplete="organization" />
          </label>
          <label className={`${labelClass} min-w-0 sm:col-span-2`}>
            Servicio
            <select className={`${fieldClass} font-normal`} value={form.servicio} onChange={set("servicio")}>
              <option value="">Elegí un servicio</option>
              <optgroup label="Importación">
                {SERVICIOS.map((servicio) => (
                  <option key={servicio.id} value={servicio.titulo}>{servicio.titulo}</option>
                ))}
              </optgroup>
              <option value="Exportación">Exportación</option>
              <option value="Outsourcing de Comercio Exterior">Outsourcing de Comercio Exterior</option>
              <option value="Consulta general">Consulta general</option>
            </select>
          </label>
          <label className={`${labelClass} min-w-0 sm:col-span-2`}>
            Tu consulta
            <textarea className={`${fieldClass} min-h-20 resize-y`} value={form.mensaje} onChange={set("mensaje")} />
          </label>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-2 sm:col-span-2">
            <button type="submit" className="button-primary gap-4">
              Enviar por WhatsApp <span aria-hidden="true">↗</span>
            </button>
            <button type="button" onClick={enviarEmail} className="min-h-11 cursor-pointer text-left text-sm font-semibold text-ink underline decoration-ink/40 underline-offset-[6px] hover:decoration-ink">
              Enviar por email
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
