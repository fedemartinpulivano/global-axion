export const metadata = {
  title: "Outsourcing de Comercio Exterior | Global Axion",
  description:
    "Tercerización integral del Departamento de Comercio Exterior con asesoramiento estratégico y gestión operativa.",
};

const TAREAS = [
  {
    titulo: "Planificación estratégica",
    descripcion: "Diagnóstico, definición de objetivos y desarrollo de un plan de trabajo alineado con las necesidades de la empresa.",
  },
  {
    titulo: "Búsqueda y desarrollo de proveedores internacionales",
    descripcion: "Identificación, evaluación, negociación y seguimiento de proveedores.",
  },
  {
    titulo: "Gestión de importaciones y exportaciones",
    descripcion: "Coordinación integral de las operaciones, desde la negociación comercial hasta la entrega de la mercadería.",
  },
  {
    titulo: "Análisis y optimización de costos",
    descripcion: "Evaluación de costos de importación, alternativas de abastecimiento, logística y rentabilidad.",
  },
  {
    titulo: "Coordinación logística y aduanera",
    descripcion: "Gestión con despachantes de aduana, transportistas, agentes de carga y demás operadores.",
  },
  {
    titulo: "Gestión bancaria y documental",
    descripcion: "Coordinación de pagos internacionales, documentación comercial y seguimiento de requisitos normativos.",
  },
  {
    titulo: "Desarrollo de nuevos negocios internacionales",
    descripcion: "Identificación de oportunidades de importación, mercados de exportación y potenciales socios comerciales.",
  },
  {
    titulo: "Control de gestión y seguimiento de resultados",
    descripcion: "Elaboración de informes, indicadores de desempeño y reuniones periódicas para evaluar el cumplimiento de los objetivos acordados.",
  },
];

export default function Outsourcing() {
  return (
    <main>
      <section aria-labelledby="outsourcing-titulo" className="relative isolate overflow-hidden bg-night pt-[clamp(8rem,15vw,12.5rem)] pb-[clamp(4rem,8vw,8rem)] text-white">
        <img
          src="/hero.jpg"
          alt=""
          fetchPriority="high"
          className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[65%_center] opacity-60 sm:w-[76%] sm:opacity-90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: "linear-gradient(90deg, var(--color-night) 4%, rgba(8,24,39,.96) 27%, rgba(8,24,39,.75) 55%, rgba(8,24,39,.17)), linear-gradient(180deg, rgba(8,24,39,.7), transparent 38%, rgba(8,24,39,.34))",
          }}
        />
        <div className="editorial-wrap">
          <div aria-hidden="true" className="mb-7 h-0.5 w-12 bg-orange" />
          <h1 id="outsourcing-titulo" className="font-display text-[clamp(2.75rem,7.2vw,7.125rem)] leading-[0.9] font-medium tracking-[-0.06em]">
            Outsourcing de{" "}
            <em className="block font-editorial text-[1.075em] leading-[0.95] font-normal tracking-[-0.045em] text-[#fff2e1]">
              Comercio Exterior
            </em>
          </h1>
          <p className="mt-7 max-w-[49ch] text-lg leading-relaxed text-white/90 sm:text-xl">
            Global Axion ofrece la tercerización integral del Departamento de Comercio
            Exterior, brindando asesoramiento estratégico y gestión operativa para
            desarrollar y optimizar los negocios internacionales de cada empresa.
          </p>
          <p className="mt-5 max-w-[55ch] leading-relaxed text-white/80">
            ¿Querés delegar tu departamento de Comercio Exterior con una empresa de más
            de 20 años de experiencia en el rubro?
          </p>
          <a href="/#contacto" className="button-primary mt-7 gap-4 focus-visible:outline-white">
            Contactanos <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="tareas-titulo" className="bg-canvas py-[clamp(4rem,8vw,8rem)]">
        <div className="editorial-wrap grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[7vw]">
          <h2 id="tareas-titulo" className="section-display max-w-[15ch] text-ink [--section-size:clamp(2.15rem,4.1vw,4.3rem)]">
            Principales tareas y responsabilidades
          </h2>
          <ul className="grid gap-x-8 border-t border-ink/25 sm:grid-cols-2">
            {TAREAS.map(({ titulo, descripcion }) => (
              <li key={titulo} className="border-b border-ink/25 py-5">
                <h3 className="font-display text-xl leading-[1.15] font-semibold text-ink">{titulo}</h3>
                <p className="mt-3 text-sm leading-relaxed text-body">{descripcion}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="propuesta-titulo" className="border-t border-ink/15 bg-canvas pb-[clamp(4rem,8vw,8rem)] pt-[clamp(3rem,6vw,6rem)]">
        <div className="editorial-wrap grid items-start gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[7vw]">
          <h2 id="propuesta-titulo" className="max-w-[15ch] font-display text-[clamp(2rem,4.4vw,4.2rem)] leading-[1.04] font-semibold tracking-[-0.045em] text-ink">
            Nuestra propuesta de valor
          </h2>
          <div className="max-w-[56ch] space-y-4 text-lg leading-relaxed text-body">
            <p>
              Global Axion funciona como el Departamento de Comercio Exterior de tu
              empresa, sin necesidad de incorporar una estructura interna especializada.
            </p>
            <p>
              Trabajamos junto a la dirección de cada organización, estableciendo un plan
              de acción con objetivos concretos, responsabilidades compartidas y seguimiento
              de resultados, para transformar el comercio exterior en una herramienta de
              competitividad y crecimiento.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
