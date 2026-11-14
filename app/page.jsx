import Hero from "@/components/Hero";
import ServiciosDetalle from "@/components/ServiciosDetalle";
import Contacto from "@/components/Contacto";

export default function Home() {
  return (
    <main>
      <Hero />
      <ServiciosDetalle />
      <section aria-labelledby="outsourcing-inicio" className="bg-paper py-[clamp(4rem,8vw,8rem)]">
        <div className="editorial-wrap grid items-center gap-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-[7vw]">
          <div>
            <p className="editorial-label mb-5 text-action">Outsourcing</p>
            <h2 id="outsourcing-inicio" className="max-w-[17ch] font-editorial text-[clamp(3.1rem,6.15vw,6.15rem)] leading-[0.94] tracking-[-0.041em] text-ink italic">
              Tu departamento de comercio exterior
            </h2>
            <a href="/outsourcing" className="mt-6 inline-flex min-h-11 items-center gap-4 border-b border-ink/35 text-sm font-semibold text-ink transition-colors hover:border-action hover:text-action">
              Conocé cómo trabajamos <span aria-hidden="true">↗</span>
            </a>
          </div>
          <img src="/hero.jpg" alt="" loading="lazy" className="aspect-[16/9] w-full object-cover object-[67%_center] md:aspect-[4/3]" />
        </div>
      </section>
      <Contacto />
    </main>
  );
}
