import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowDown, Mail, Linkedin } from 'lucide-react'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { obtenerLocale } from '@/lib/locale'
import { Reveal } from '@/components/Reveal'
import { ProjectCard } from '@/components/ProjectCard'
import { cn } from '@/lib/utils'

/**
 * Página de inicio.
 *
 * Tres tiempos: el nombre a gran escala, la propuesta en una frase, y una
 * muestra del trabajo destacado. Todo el texto viene del panel.
 */
export default async function Home() {
  const locale = await obtenerLocale()
  const payload = await getPayload({ config })

  const [inicio, contacto, ajustes, destacados] = await Promise.all([
    payload.findGlobal({ slug: 'inicio', depth: 1, locale }),
    payload.findGlobal({ slug: 'contacto', depth: 0, locale }),
    payload.findGlobal({ slug: 'ajustes', depth: 1, locale }),
    payload.find({
      collection: 'proyectos',
      where: { publicado: { equals: true }, destacado: { equals: true } },
      sort: 'orden',
      depth: 1,
      locale,
      limit: 3,
    }),
  ])

  const imagen = typeof inicio?.imagen === 'object' ? inicio.imagen : null
  const nombre = ajustes?.nombreSitio || 'Claudia'

  return (
    <>
      {/* ── Primer tiempo: el nombre ocupando la pantalla ───────────────── */}
      <section className="relative flex min-h-dvh flex-col justify-center overflow-hidden px-6 pt-32 pb-16">
        {/* Imagen de fondo, muy atenuada para no competir con el texto */}
        {imagen?.url && (
          <div className="pointer-events-none absolute inset-0 -z-10">
            <Image
              src={imagen.url}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-20"
            />
            <div className="from-background via-background/70 to-background absolute inset-0 bg-gradient-to-b" />
          </div>
        )}

        <div className="mx-auto w-full max-w-(--spacing-content)">
          <Reveal>
            {inicio?.eyebrow && (
              <span className="eyebrow mb-6 block text-center">{inicio.eyebrow}</span>
            )}
          </Reveal>

          <Reveal retraso={100}>
            <h1 className="display-xl text-center">{nombre}</h1>
          </Reveal>

          <Reveal retraso={250}>
            <p className="mx-auto mt-10 max-w-3xl text-center text-xl leading-snug font-semibold text-balance sm:text-2xl lg:text-3xl">
              {inicio?.titulo}
            </p>
          </Reveal>

          {inicio?.subtitulo && (
            <Reveal retraso={350}>
              <p className="text-muted-foreground mx-auto mt-5 max-w-xl text-center text-base text-pretty">
                {inicio.subtitulo}
              </p>
            </Reveal>
          )}

          <Reveal retraso={450}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              {(inicio?.botones ?? []).map((boton, i) => {
                if (!boton.enlace || !boton.texto) return null
                const esPrimario = boton.estilo !== 'secundario'

                return (
                  <Link
                    key={boton.id ?? i}
                    href={boton.enlace}
                    className={cn(
                      'group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all',
                      esPrimario
                        ? 'bg-foreground text-background hover:bg-foreground/90'
                        : 'border-border text-foreground hover:bg-secondary border',
                    )}
                  >
                    {boton.texto}
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                )
              })}
            </div>
          </Reveal>

          {/* Enlaces de contacto */}
          <Reveal retraso={550}>
            <div className="mt-14 flex items-center justify-center gap-3">
              {contacto?.email && (
                <a
                  href={`mailto:${contacto.email}`}
                  aria-label="Email"
                  className="border-border text-muted-foreground hover:border-primary hover:text-primary inline-flex size-11 items-center justify-center rounded-full border transition-colors"
                >
                  <Mail className="size-4" aria-hidden />
                </a>
              )}

              {(contacto?.redes ?? []).map((red, i) => {
                if (!red.url) return null
                return (
                  <a
                    key={red.id ?? i}
                    href={red.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={red.plataforma ?? 'Enlace'}
                    className="border-border text-muted-foreground hover:border-primary hover:text-primary inline-flex size-11 items-center justify-center rounded-full border text-xs font-semibold transition-colors"
                  >
                    {red.plataforma === 'linkedin' ? (
                      <Linkedin className="size-4" aria-hidden />
                    ) : (
                      (red.plataforma ?? '').slice(0, 2).toUpperCase()
                    )}
                  </a>
                )
              })}
            </div>
          </Reveal>
        </div>

        {/* Indicador de scroll */}
        <div className="absolute inset-x-0 bottom-8 flex justify-center">
          <ArrowDown className="text-muted-foreground size-5 animate-bounce" aria-hidden />
        </div>
      </section>

      {/* ── Segundo tiempo: trabajo destacado ───────────────────────────── */}
      {destacados.docs.length > 0 && (
        <section className="mx-auto max-w-(--spacing-content) px-6 py-28">
          <Reveal>
            <span className="eyebrow">
              {locale === 'es' ? 'Trabajo seleccionado' : 'Selected work'}
            </span>
            <h2 className="display-lg mt-4 max-w-2xl text-balance">
              {locale === 'es' ? 'Casos que cuentan una decisión' : 'Cases that tell a decision'}
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destacados.docs.map((proyecto, i) => (
              <Reveal key={proyecto.id} retraso={i * 120}>
                <ProjectCard proyecto={proyecto} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <Link
              href="/proyectos"
              className="group text-muted-foreground hover:text-foreground mt-12 inline-flex items-center gap-2 text-sm transition-colors"
            >
              {locale === 'es' ? 'Ver todos los proyectos' : 'View all projects'}
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </Reveal>
        </section>
      )}
    </>
  )
}
