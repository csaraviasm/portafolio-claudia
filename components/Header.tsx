import { getPayload } from 'payload'
import config from '@/payload.config'
import { NavFlotante } from '@/components/NavFlotante'
import { t, type Locale } from '@/lib/locale'

/**
 * Cabecera del sitio.
 *
 * Lee el menú, el nombre y el CV del global "Ajustes" del panel, y delega la
 * presentación en NavFlotante. Para añadir o quitar un enlace de navegación no
 * hay que tocar código.
 */
export async function Header({ locale }: { locale: Locale }) {
  const payload = await getPayload({ config })
  const ajustes = await payload.findGlobal({ slug: 'ajustes', depth: 1, locale })

  const cv = typeof ajustes?.cv === 'object' ? ajustes.cv : null

  return (
    <NavFlotante
      enlaces={ajustes?.navegacion ?? []}
      nombreSitio={ajustes?.nombreSitio || 'Claudia'}
      cvUrl={cv?.url}
      textoCV={t(locale).descargarCV}
      locale={locale}
    />
  )
}
