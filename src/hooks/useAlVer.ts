import { useLayoutEffect, useRef } from 'react'

/**
 * Marca el elemento con «por-ver» antes de pintarlo y la quita la primera vez
 * que entra en pantalla, para que su animación ocurra donde alguien la ve.
 * Sin JavaScript (o al imprimir) el elemento se muestra en su estado final.
 */
export function useAlVer<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    el.classList.add('por-ver')
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return
        el.classList.remove('por-ver')
        el.classList.add('vista')
        observador.disconnect()
      },
      { threshold: 0, rootMargin: '0px 0px -15% 0px' },
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [])
  return ref
}
