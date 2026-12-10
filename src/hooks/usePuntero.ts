import type { PointerEvent } from 'react'

const movimientoReducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Luz que sigue al cursor: escribe la posición del puntero (en %) y una
 * inclinación suave en variables CSS del propio elemento, sin re-renderizar.
 */
export function usePuntero(inclinacion = 6) {
  const onPointerMove = (evento: PointerEvent<HTMLElement>) => {
    if (evento.pointerType !== 'mouse' || movimientoReducido()) return
    const el = evento.currentTarget
    const caja = el.getBoundingClientRect()
    const x = (evento.clientX - caja.left) / caja.width
    const y = (evento.clientY - caja.top) / caja.height
    el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
    el.style.setProperty('--rx', `${((0.5 - y) * inclinacion).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${((x - 0.5) * inclinacion).toFixed(2)}deg`)
  }
  const onPointerLeave = (evento: PointerEvent<HTMLElement>) => {
    const el = evento.currentTarget
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }
  return { onPointerMove, onPointerLeave }
}
