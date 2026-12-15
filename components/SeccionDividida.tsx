import { Reveal } from '@/components/Reveal'

/**
 * Sección de dos columnas: el título se queda fijo a la izquierda mientras el
 * contenido de la derecha pasa por delante al hacer scroll.
 *
 * Da a cada bloque un ancla visual estable y permite que las secciones largas
 * no pierdan contexto. En móvil las dos columnas se apilan y el título deja de
 * estar fijo, porque no hay espacio lateral que aprovechar.
 */
export function SeccionDividida({
  eyebrow,
  titulo,
  children,
}: {
  eyebrow?: string
  titulo: string
  children: React.ReactNode
}) {
  return (
    <section className="mx-auto max-w-(--spacing-content) px-6 py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            {eyebrow && <span className="eyebrow mb-4 block">{eyebrow}</span>}
            <h2 className="display-md text-balance">{titulo}</h2>
          </Reveal>
        </div>

        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
