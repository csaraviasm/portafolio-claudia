import { Mail, Phone, MapPin, ArrowUpRight, Download } from 'lucide-react'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { obtenerLocale, t } from '@/lib/locale'
import { Reveal } from '@/components/Reveal'

/**
 * Página de contacto. Todos los datos se editan en el global "Contacto".
 */
export default async function ContactoPage() {
  const locale = await obtenerLocale()
  const payload = await getPayload({ config })
  const textos = t(locale)

  const [contacto, ajustes] = await Promise.all([
    payload.findGlobal({ slug: 'contacto', depth: 0, locale }),
    payload.findGlobal({ slug: 'ajustes', depth: 1, locale }),
  ])

  const cv = typeof ajustes?.cv === 'object' ? ajustes.cv : null

  return (
    <section className="mx-auto max-w-(--spacing-content) px-6 pt-36 pb-24 lg:pt-44">
      <Reveal>
        {contacto?.eyebrow && <span className="eyebrow mb-6 block">{contacto.eyebrow}</span>}
        <h1 className="display-lg max-w-4xl text-balance">{contacto?.titulo}</h1>
        {contacto?.subtitulo && (
          <p className="text-muted-foreground mt-6 max-w-xl text-lg text-pretty">
            {contacto.subtitulo}
          </p>
        )}
      </Reveal>

      {/* Correo destacado */}
      {contacto?.email && (
        <Reveal retraso={150}>
          <a
            href={`mailto:${contacto.email}`}
            className="group border-border hover:border-primary/50 mt-16 flex flex-wrap items-center justify-between gap-4 border-y py-10 transition-colors"
          >
            <span className="display-md group-hover:text-primary break-all transition-colors">
              {contacto.email}
            </span>
            <ArrowUpRight
              className="text-muted-foreground group-hover:text-primary size-8 shrink-0 transition-all group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden
            />
          </a>
        </Reveal>
      )}

      {/* Resto de datos */}
      <div className="mt-16 grid gap-px sm:grid-cols-2 lg:grid-cols-3">
        {contacto?.telefono && (
          <Reveal>
            <a
              href={`tel:${contacto.telefono.replace(/\s/g, '')}`}
              className="group border-border/60 flex h-full items-start gap-4 border-t py-6 transition-colors sm:pr-6"
            >
              <Phone className="text-accent mt-1 size-5 shrink-0" aria-hidden />
              <span>
                <span className="text-muted-foreground block text-xs tracking-wider uppercase">
                  {locale === 'es' ? 'Teléfono' : 'Phone'}
                </span>
                <span className="group-hover:text-primary mt-1 block font-medium transition-colors">
                  {contacto.telefono}
                </span>
              </span>
            </a>
          </Reveal>
        )}

        {contacto?.ubicacion && (
          <Reveal retraso={100}>
            <div className="border-border/60 flex h-full items-start gap-4 border-t py-6 sm:px-6">
              <MapPin className="text-accent mt-1 size-5 shrink-0" aria-hidden />
              <span>
                <span className="text-muted-foreground block text-xs tracking-wider uppercase">
                  {locale === 'es' ? 'Ubicación' : 'Location'}
                </span>
                <span className="mt-1 block font-medium">{contacto.ubicacion}</span>
              </span>
            </div>
          </Reveal>
        )}

        {(contacto?.redes ?? []).map((red, i) => {
          if (!red.url) return null
          return (
            <Reveal key={red.id ?? i} retraso={(i + 2) * 100}>
              <a
                href={red.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-border/60 flex h-full items-start gap-4 border-t py-6 sm:px-6"
              >
                <span className="text-accent mt-0.5 text-sm font-bold">
                  {(red.plataforma ?? '').slice(0, 2).toUpperCase()}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="text-muted-foreground block text-xs tracking-wider uppercase">
                    {red.plataforma}
                  </span>
                  <span className="group-hover:text-primary mt-1 block truncate font-medium transition-colors">
                    {red.etiqueta}
                  </span>
                </span>
                <ArrowUpRight
                  className="text-muted-foreground group-hover:text-primary size-4 shrink-0 transition-colors"
                  aria-hidden
                />
              </a>
            </Reveal>
          )
        })}
      </div>

      {cv?.url && (
        <Reveal retraso={200}>
          <div className="border-border bg-card mt-16 flex flex-col items-start gap-5 rounded-2xl border p-10">
            <h2 className="text-xl font-semibold text-balance">
              {locale === 'es'
                ? '¿Prefieres verlo todo en un documento?'
                : 'Prefer everything in one document?'}
            </h2>
            <a
              href={cv.url}
              download
              className="bg-foreground text-background hover:bg-foreground/90 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors"
            >
              <Download className="size-4" aria-hidden />
              {textos.descargarCV}
            </a>
          </div>
        </Reveal>
      )}
    </section>
  )
}
