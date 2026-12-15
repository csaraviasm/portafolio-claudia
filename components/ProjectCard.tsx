import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

/**
 * Forma mínima de un proyecto que necesita la tarjeta.
 *
 * No se importa de `payload-types` a propósito: ese archivo se genera al
 * construir y no existe en una instalación limpia, lo que haría fallar el
 * primer build.
 */
type ProyectoTarjeta = {
  id: string | number
  slug: string
  titulo: string
  anio: string
  categoria: string
  resumen?: string | null
  portada?:
    | { url?: string | null; alt?: string | null; sizes?: { card?: { url?: string | null } } }
    | string
    | number
    | null
}

const ETIQUETAS_CATEGORIA: Record<string, string> = {
  'product-design': 'Product Design',
  'design-system': 'Design System',
  'visual-design': 'Visual Design',
  'ux-research': 'UX Research',
}

/**
 * Tarjeta de proyecto. La imagen se revela al pasar el cursor y la tarjeta
 * entera enlaza a la página de detalle.
 */
export function ProjectCard({ proyecto }: { proyecto: ProyectoTarjeta }) {
  const portada = typeof proyecto.portada === 'object' ? proyecto.portada : null
  const miniatura = portada?.sizes?.card?.url ?? portada?.url

  return (
    <Link
      href={`/proyectos/${proyecto.slug}`}
      className="group border-border bg-card hover:border-primary/40 flex h-full flex-col overflow-hidden rounded-2xl border transition-colors"
    >
      <div className="bg-secondary relative aspect-[4/3] overflow-hidden">
        {miniatura && (
          <Image
            src={miniatura}
            alt={portada?.alt || proyecto.titulo}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="text-muted-foreground flex items-center gap-2 text-xs">
          <span>{proyecto.anio}</span>
          <span className="bg-border h-px w-4" />
          <span>{ETIQUETAS_CATEGORIA[proyecto.categoria] ?? proyecto.categoria}</span>
        </div>

        <h3 className="text-lg leading-snug font-semibold text-balance">{proyecto.titulo}</h3>

        {proyecto.resumen && (
          <p className="text-muted-foreground line-clamp-2 text-sm">{proyecto.resumen}</p>
        )}

        <ArrowUpRight className="text-primary mt-auto size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
      </div>
    </Link>
  )
}
