import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { getPayload } from 'payload'
import { RichText } from '@payloadcms/richtext-lexical/react'
import config from '@/payload.config'
import { obtenerLocale, t } from '@/lib/locale'
import { Reveal } from '@/components/Reveal'
import type { Metadata } from 'next'

type Props = { params: Promise<{ slug: string }> }

const ETIQUETAS_CATEGORIA: Record<string, string> = {
  'product-design': 'Product Design',
  'design-system': 'Design System',
  'visual-design': 'Visual Design',
  'ux-research': 'UX Research',
}

/** Busca el proyecto por su dirección web. */
async function obtenerProyecto(slug: string, locale: 'es' | 'en') {
  const payload = await getPayload({ config })
  const resultado = await payload.find({
    collection: 'proyectos',
    where: { slug: { equals: slug }, publicado: { equals: true } },
    depth: 2,
    locale,
    limit: 1,
  })
  return resultado.docs[0] ?? null
}

/** Título y vista previa social propios de cada proyecto. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const locale = await obtenerLocale()
  const proyecto = await obtenerProyecto(slug, locale)

  if (!proyecto) return {}

  const portada = typeof proyecto.portada === 'object' ? proyecto.portada : null

  return {
    title: proyecto.titulo,
    description: proyecto.resumen ?? undefined,
    openGraph: {
      title: proyecto.titulo,
      description: proyecto.resumen ?? undefined,
      images: portada?.sizes?.og?.url ? [portada.sizes.og.url] : undefined,
    },
  }
}

export default async function ProyectoPage({ params }: Props) {
  const { slug } = await params
  const locale = await obtenerLocale()
  const proyecto = await obtenerProyecto(slug, locale)
  const textos = t(locale)

  if (!proyecto) notFound()

  const portada = typeof proyecto.portada === 'object' ? proyecto.portada : null

  return (
    <article className="pb-24">
      {/* ── Apertura ────────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-(--spacing-content) px-6 pt-36 lg:pt-44">
        <Link
          href="/proyectos"
          className="group text-muted-foreground hover:text-foreground mb-12 inline-flex items-center gap-2 text-sm transition-colors"
        >
          <ArrowLeft
            className="size-4 transition-transform group-hover:-translate-x-1"
            aria-hidden
          />
          {textos.volverProyectos}
        </Link>

        <Reveal>
          <div className="text-muted-foreground mb-6 flex items-center gap-3 text-sm">
            <span>{proyecto.anio}</span>
            <span className="bg-border h-px w-6" />
            <span>{ETIQUETAS_CATEGORIA[proyecto.categoria] ?? proyecto.categoria}</span>
          </div>

          <h1 className="display-lg max-w-4xl text-balance">{proyecto.titulo}</h1>

          {proyecto.resumen && (
            <p className="text-muted-foreground mt-8 max-w-2xl text-lg text-pretty">
              {proyecto.resumen}
            </p>
          )}

          {proyecto.enlaceExterno && (
            <a
              href={proyecto.enlaceExterno}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary mt-8 inline-flex items-center gap-2 text-sm font-medium hover:underline"
            >
              {textos.verEnlace}
              <ExternalLink className="size-4" aria-hidden />
            </a>
          )}
        </Reveal>
      </div>

      {/* ── Imagen de portada, a sangre ─────────────────────────────────── */}
      {portada?.url && (
        <Reveal retraso={150}>
          <div className="bg-secondary relative mt-16 aspect-[16/9] w-full overflow-hidden">
            <Image
              src={portada.sizes?.hero?.url ?? portada.url}
              alt={portada.alt || proyecto.titulo}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      )}

      {/* ── Métricas ────────────────────────────────────────────────────── */}
      {proyecto.metricas && proyecto.metricas.length > 0 && (
        <section className="border-border/60 border-b">
          <div className="mx-auto grid max-w-(--spacing-content) grid-cols-2 lg:grid-cols-4">
            {proyecto.metricas.map((metrica, i) => (
              <Reveal
                key={metrica.id ?? i}
                retraso={i * 100}
                className="border-border/60 border-r border-b px-6 py-8 last:border-r-0 lg:border-b-0"
              >
                <div className="display-md text-primary">{metrica.valor}</div>
                <div className="text-muted-foreground mt-3 text-sm leading-snug text-pretty">
                  {metrica.descripcion}
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ── Contenido del caso ──────────────────────────────────────────── */}
      {proyecto.contenido && (
        <div className="mx-auto max-w-(--spacing-content) px-6 py-20">
          <Reveal>
            <div className="prose-portafolio text-muted-foreground mx-auto max-w-2xl text-lg">
              <RichText data={proyecto.contenido} />
            </div>
          </Reveal>
        </div>
      )}

      {/* ── Galería ─────────────────────────────────────────────────────── */}
      {proyecto.galeria && proyecto.galeria.length > 0 && (
        <section className="mx-auto max-w-(--spacing-content) px-6">
          <Reveal>
            <h2 className="eyebrow mb-8">{textos.galeria}</h2>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            {proyecto.galeria.map((item, i) => {
              const img = typeof item.imagen === 'object' ? item.imagen : null
              if (!img?.url) return null

              return (
                <Reveal key={item.id ?? i} retraso={(i % 2) * 120}>
                  <figure className="space-y-3">
                    <div className="bg-secondary relative aspect-[4/3] overflow-hidden rounded-xl">
                      <Image
                        src={img.sizes?.card?.url ?? img.url}
                        alt={img.alt || ''}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    {img.caption && (
                      <figcaption className="text-muted-foreground text-sm">
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                </Reveal>
              )
            })}
          </div>
        </section>
      )}
    </article>
  )
}
