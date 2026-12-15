import { getPayload } from 'payload'
import config from '@/payload.config'
import { ProjectCard } from '@/components/ProjectCard'
import { Reveal } from '@/components/Reveal'
import { obtenerLocale, t } from '@/lib/locale'

/**
 * Grilla de proyectos. Solo lista los marcados como publicados en el panel.
 */
export default async function ProyectosPage() {
  const locale = await obtenerLocale()
  const payload = await getPayload({ config })
  const textos = t(locale)

  const proyectos = await payload.find({
    collection: 'proyectos',
    where: { publicado: { equals: true } },
    sort: 'orden',
    depth: 1,
    locale,
    limit: 50,
  })

  return (
    <section className="mx-auto max-w-(--spacing-content) px-6 pt-36 pb-24 lg:pt-44">
      <Reveal>
        <span className="eyebrow mb-6 block">
          {locale === 'es' ? 'Proyectos' : 'Projects'}
        </span>
        <h1 className="display-lg max-w-3xl text-balance">
          {locale === 'es' ? 'Trabajo seleccionado' : 'Selected work'}
        </h1>
        <p className="text-muted-foreground mt-6 max-w-xl text-lg text-pretty">
          {locale === 'es'
            ? 'Casos reales de producto digital, de cero a uno y en optimización continua.'
            : 'Real digital product cases, from zero to one and in continuous optimization.'}
        </p>
      </Reveal>

      {proyectos.docs.length === 0 ? (
        <p className="text-muted-foreground mt-16">{textos.sinProyectos}</p>
      ) : (
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {proyectos.docs.map((proyecto, i) => (
            <Reveal key={proyecto.id} retraso={(i % 3) * 120}>
              <ProjectCard proyecto={proyecto} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
