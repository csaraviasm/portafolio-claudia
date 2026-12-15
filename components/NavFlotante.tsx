'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LangToggle } from '@/components/LangToggle'
import type { Locale } from '@/lib/locale'

type Enlace = { etiqueta?: string | null; ruta?: string | null; id?: string | null }

/**
 * Barra de navegación flotante.
 *
 * Arranca extendida en la parte superior y se contrae al bajar: los enlaces se
 * esconden y queda solo el logo, el selector de idioma y un botón de menú.
 * Devuelve espacio a la página sin que la navegación deje de estar a mano.
 *
 * En móvil está siempre contraída y el menú se abre a pantalla completa.
 */
export function NavFlotante({
  enlaces,
  nombreSitio,
  cvUrl,
  textoCV,
  locale,
}: {
  enlaces: Enlace[]
  nombreSitio: string
  cvUrl?: string | null
  textoCV: string
  locale: Locale
}) {
  const [contraida, setContraida] = useState(false)
  const [abierta, setAbierta] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const alScrollear = () => setContraida(window.scrollY > 80)
    alScrollear()
    window.addEventListener('scroll', alScrollear, { passive: true })
    return () => window.removeEventListener('scroll', alScrollear)
  }, [])

  // Cierra el menú al cambiar de página.
  useEffect(() => setAbierta(false), [pathname])

  // Evita que la página de atrás haga scroll con el menú abierto.
  useEffect(() => {
    document.body.style.overflow = abierta ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [abierta])

  const esActivo = (ruta: string) =>
    ruta === '/' ? pathname === '/' : pathname.startsWith(ruta)

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav
          className={cn(
            'pointer-events-auto flex items-center gap-2 rounded-full border px-2 py-2',
            'border-border/80 bg-card/80 shadow-lg backdrop-blur-xl',
            'transition-all duration-500 ease-out',
          )}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold tracking-tight"
          >
            {nombreSitio}
            <span className="text-accent">.</span>
          </Link>

          {/* Enlaces: se ocultan al contraerse o en móvil */}
          <div
            className={cn(
              'hidden items-center overflow-hidden transition-all duration-500 ease-out md:flex',
              contraida ? 'max-w-0 opacity-0' : 'max-w-xl opacity-100',
            )}
          >
            {enlaces.map((enlace) => {
              if (!enlace.ruta || !enlace.etiqueta) return null
              return (
                <Link
                  key={enlace.id ?? enlace.ruta}
                  href={enlace.ruta}
                  className={cn(
                    'rounded-full px-4 py-1.5 text-sm whitespace-nowrap transition-colors',
                    esActivo(enlace.ruta)
                      ? 'text-foreground bg-secondary'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {enlace.etiqueta}
                </Link>
              )
            })}
          </div>

          <LangToggle activo={locale} />

          {/* Botón de menú: visible al contraerse o en móvil */}
          <button
            type="button"
            onClick={() => setAbierta((v) => !v)}
            aria-expanded={abierta}
            aria-label={abierta ? 'Cerrar menú' : 'Abrir menú'}
            className={cn(
              'border-border text-foreground hover:bg-secondary flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all duration-500',
              contraida ? 'md:flex' : 'md:hidden',
            )}
          >
            {abierta ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </nav>
      </header>

      {/* Menú a pantalla completa */}
      <div
        className={cn(
          'bg-background/98 fixed inset-0 z-40 backdrop-blur-xl transition-all duration-400',
          abierta ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <div className="flex h-full flex-col items-center justify-center gap-2 px-6">
          {enlaces.map((enlace, i) => {
            if (!enlace.ruta || !enlace.etiqueta) return null
            return (
              <Link
                key={enlace.id ?? enlace.ruta}
                href={enlace.ruta}
                style={{ transitionDelay: abierta ? `${i * 60 + 80}ms` : '0ms' }}
                className={cn(
                  'display-md transition-all duration-500',
                  esActivo(enlace.ruta) ? 'text-primary' : 'text-foreground hover:text-primary',
                  abierta ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
                )}
              >
                {enlace.etiqueta}
              </Link>
            )
          })}

          {cvUrl && (
            <a
              href={cvUrl}
              download
              style={{ transitionDelay: abierta ? '320ms' : '0ms' }}
              className={cn(
                'border-border text-muted-foreground hover:text-foreground mt-8 inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm transition-all duration-500',
                abierta ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
              )}
            >
              <Download className="size-4" aria-hidden />
              {textoCV}
            </a>
          )}
        </div>
      </div>
    </>
  )
}
