import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Locale } from '@/lib/locale'

/**
 * Pie de página. Cierra con una llamada al contacto antes de los créditos.
 * El texto y los enlaces se editan en el panel.
 */
export async function Footer({ locale }: { locale: Locale }) {
  const payload = await getPayload({ config })

  const [ajustes, contacto] = await Promise.all([
    payload.findGlobal({ slug: 'ajustes', depth: 0, locale }),
    payload.findGlobal({ slug: 'contacto', depth: 0, locale }),
  ])

  return (
    <footer className="border-border/60 border-t">
      <div className="mx-auto max-w-(--spacing-content) px-6 py-16">
        <Link
          href="/contacto"
          className="group inline-flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-3xl"
        >
          {locale === 'es' ? 'Trabajemos juntos' : "Let's work together"}
          <ArrowUpRight
            className="text-primary size-7 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            aria-hidden
          />
        </Link>

        <div className="border-border/60 mt-12 flex flex-wrap items-center justify-between gap-4 border-t pt-8">
          <p className="text-muted-foreground text-sm">
            {ajustes?.textoPie || '© 2026 Claudia Saravia Matias'}
          </p>

          <div className="flex items-center gap-5">
            {(contacto?.redes ?? []).map((red, i) => {
              if (!red.url) return null
              return (
                <a
                  key={red.id ?? i}
                  href={red.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  {red.plataforma}
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
