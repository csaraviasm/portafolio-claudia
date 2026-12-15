import Image from 'next/image'
import { getPayload } from 'payload'
import { RichText } from '@payloadcms/richtext-lexical/react'
import config from '@/payload.config'
import { obtenerLocale } from '@/lib/locale'
import { Reveal } from '@/components/Reveal'
import { SeccionDividida } from '@/components/SeccionDividida'

const ETIQUETAS_CATEGORIA_SKILL: Record<string, { es: string; en: string }> = {
  herramientas: { es: 'Herramientas', en: 'Tools' },
  ux: { es: 'Product & UX Design', en: 'Product & UX Design' },
  competencias: { es: 'Competencias', en: 'Competencies' },
}

/**
 * Sobre mí: biografía, cifras de impacto, trayectoria, skills y formación.
 */
export default async function SobreMiPage() {
  const locale = await obtenerLocale()
  const payload = await getPayload({ config })

  const [sobreMi, experiencia, formacion, skills] = await Promise.all([
    payload.findGlobal({ slug: 'sobre-mi', depth: 1, locale }),
    payload.find({ collection: 'experiencia', sort: 'orden', locale, limit: 50 }),
    payload.find({ collection: 'formacion', sort: 'orden', locale, limit: 50 }),
    payload.find({ collection: 'skills', sort: 'orden', locale, limit: 100 }),
  ])

  const foto = typeof sobreMi?.foto === 'object' ? sobreMi.foto : null

  const skillsPorCategoria = skills.docs.reduce<Record<string, typeof skills.docs>>(
    (acc, skill) => {
      const cat = skill.categoria ?? 'herramientas'
      acc[cat] = acc[cat] ? [...acc[cat], skill] : [skill]
      return acc
    },
    {},
  )

  return (
    <>
      {/* ── Apertura ────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-(--spacing-content) px-6 pt-36 pb-16 lg:pt-44">
        <Reveal>
          {sobreMi?.eyebrow && <span className="eyebrow mb-6 block">{sobreMi.eyebrow}</span>}
          <h1 className="display-lg max-w-4xl text-balance">{sobreMi?.titulo}</h1>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_minmax(0,24rem)] lg:gap-20">
          {sobreMi?.biografia && (
            <Reveal retraso={150}>
              <div className="prose-portafolio text-muted-foreground max-w-2xl text-lg">
                <RichText data={sobreMi.biografia} />
              </div>
            </Reveal>
          )}

          {foto?.url && (
            <Reveal retraso={250}>
              <div className="bg-secondary relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src={foto.sizes?.card?.url ?? foto.url}
                  alt={foto.alt || ''}
                  fill
                  sizes="(max-width: 1024px) 100vw, 24rem"
                  className="object-cover"
                />
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── Cifras de impacto ───────────────────────────────────────────── */}
      {sobreMi?.estadisticas && sobreMi.estadisticas.length > 0 && (
        <section className="border-border/60 border-y">
          <div className="mx-auto grid max-w-(--spacing-content) grid-cols-2 lg:grid-cols-4">
            {sobreMi.estadisticas.map((stat, i) => (
              <Reveal
                key={stat.id ?? i}
                retraso={i * 100}
                className="border-border/60 border-r border-b p-7 last:border-r-0 lg:border-b-0"
              >
                <div className="display-md text-primary">{stat.valor}</div>
                <div className="text-muted-foreground mt-3 text-sm leading-snug text-pretty">
                  {stat.etiqueta}
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ── Trayectoria ─────────────────────────────────────────────────── */}
      {experiencia.docs.length > 0 && (
        <SeccionDividida
          eyebrow={locale === 'es' ? 'Trayectoria' : 'Career'}
          titulo={locale === 'es' ? 'Dónde he trabajado' : 'Where I have worked'}
        >
          <div className="space-y-px">
            {experiencia.docs.map((puesto, i) => (
              <Reveal key={puesto.id} retraso={i * 100}>
                <div className="border-border/60 border-t py-8 first:border-t-0 first:pt-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-xl font-semibold">{puesto.rol}</h3>
                    <span className="text-muted-foreground text-sm">{puesto.fechaTexto}</span>
                  </div>

                  <p className="text-primary mt-1 text-sm font-medium">
                    {puesto.empresa}
                    {puesto.ubicacion && (
                      <span className="text-muted-foreground"> · {puesto.ubicacion}</span>
                    )}
                  </p>

                  <p className="text-muted-foreground mt-4 leading-relaxed">
                    {puesto.descripcion}
                  </p>

                  {puesto.logros && puesto.logros.length > 0 && (
                    <ul className="text-muted-foreground mt-4 space-y-2 text-sm">
                      {puesto.logros.map((logro, j) => (
                        <li key={logro.id ?? j} className="flex gap-3">
                          <span className="bg-accent mt-2 block size-1 shrink-0 rounded-full" />
                          {logro.texto}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </SeccionDividida>
      )}

      {/* ── Skills ──────────────────────────────────────────────────────── */}
      {skills.docs.length > 0 && (
        <SeccionDividida
          eyebrow="Skills"
          titulo={locale === 'es' ? 'Cómo trabajo' : 'How I work'}
        >
          <div className="space-y-10">
            {Object.entries(skillsPorCategoria).map(([categoria, lista], i) => (
              <Reveal key={categoria} retraso={i * 100}>
                <h3 className="text-muted-foreground mb-4 text-xs font-semibold tracking-[0.2em] uppercase">
                  {ETIQUETAS_CATEGORIA_SKILL[categoria]?.[locale] ?? categoria}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {lista.map((skill) => (
                    <span key={skill.id} className="chip">
                      <span className="text-foreground font-medium">{skill.nombre}</span>
                      {skill.nivel && (
                        <span className="text-muted-foreground ml-2 text-xs">{skill.nivel}</span>
                      )}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </SeccionDividida>
      )}

      {/* ── Formación ───────────────────────────────────────────────────── */}
      {formacion.docs.length > 0 && (
        <SeccionDividida
          eyebrow={locale === 'es' ? 'Formación' : 'Education'}
          titulo={locale === 'es' ? 'Dónde aprendí' : 'Where I learned'}
        >
          <div className="grid gap-px sm:grid-cols-2">
            {formacion.docs.map((item, i) => (
              <Reveal key={item.id} retraso={i * 80}>
                <div className="border-border/60 h-full border-t py-6 sm:px-6 sm:first:pl-0">
                  <h3 className="font-semibold">{item.titulo}</h3>
                  <p className="text-muted-foreground mt-1 text-sm">
                    {item.institucion}
                    {item.ubicacion && ` · ${item.ubicacion}`}
                  </p>
                  <span className="text-accent mt-3 inline-block text-sm font-medium">
                    {item.anio}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </SeccionDividida>
      )}
    </>
  )
}
