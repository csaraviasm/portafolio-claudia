'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Revela su contenido cuando entra en pantalla al hacer scroll.
 *
 * Envuelve cualquier bloque para que aparezca con un desplazamiento suave en
 * lugar de estar simplemente ahí. Se dispara una sola vez: el contenido no
 * vuelve a ocultarse al subir, que resulta molesto al releer.
 *
 * Uso:
 *   <Reveal>  ...  </Reveal>
 *   <Reveal retraso={150}>  ...  </Reveal>   // para escalonar varios bloques
 */
export function Reveal({
  children,
  retraso = 0,
  className,
}: {
  children: React.ReactNode
  /** Milisegundos de espera antes de aparecer. Útil para cascadas. */
  retraso?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const elemento = ref.current
    if (!elemento) return

    // Si el sistema pide menos movimiento, se muestra sin animar.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true)
          observador.disconnect()
        }
      },
      // Se dispara un poco antes de que el bloque toque el borde inferior,
      // para que la animación no empiece ya con el elemento a la vista.
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' },
    )

    observador.observe(elemento)
    return () => observador.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${retraso}ms` }}
      className={cn(
        'transition-all duration-700 ease-out',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  )
}
