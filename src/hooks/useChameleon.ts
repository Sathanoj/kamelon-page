import { useEffect } from 'react'

const IDLE_MS = 5000
const BASE_HUE = 180
const HOVER_DELTA = 35
const HOVERABLE = '.pcard, .how__step'

function readHue(): number {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--hue')
  return Number.parseFloat(value) || BASE_HUE
}

function writeHue(hue: number) {
  document.documentElement.style.setProperty('--hue', String(hue))
}

/**
 * Motor camaleão: liga `--hue` global ao scroll, gira a cor sozinha após
 * inatividade, e desloca o matiz local de cards no hover. Respeita
 * prefers-reduced-motion (incluindo mudanças em tempo de execução).
 */
export function useChameleon() {
  useEffect(() => {
    const root = document.documentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let idleTimer: number | undefined
    let raf = 0

    const stopIdle = () => {
      window.clearTimeout(idleTimer)
      cancelAnimationFrame(raf)
    }

    const startRotation = () => {
      stopIdle()
      if (reduceMotion.matches) return
      let hue = readHue()
      const tick = () => {
        hue = (hue + 0.2) % 360
        writeHue(hue)
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    const resetIdle = () => {
      stopIdle()
      idleTimer = window.setTimeout(startRotation, IDLE_MS)
    }

    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      writeHue(BASE_HUE + progress * 180)
      resetIdle()
    }

    const onActivity = () => {
      stopIdle()
      resetIdle()
    }

    const onPointerOver = (event: PointerEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>(HOVERABLE)
      if (card) card.style.setProperty('--card-delta', String(HOVER_DELTA))
    }

    const onPointerOut = (event: PointerEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>(HOVERABLE)
      if (!card) return
      const related = event.relatedTarget as HTMLElement | null
      if (related && card.contains(related)) return
      card.style.removeProperty('--card-delta')
    }

    const onMotionChange = () => {
      if (reduceMotion.matches) {
        stopIdle()
      } else if (document.visibilityState === 'visible') {
        resetIdle()
      }
    }

    onScroll()
    resetIdle()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointerover', onPointerOver, { passive: true })
    window.addEventListener('pointerout', onPointerOut, { passive: true })
    ;['pointerdown', 'keydown', 'pointermove'].forEach((ev) =>
      window.addEventListener(ev, onActivity),
    )
    reduceMotion.addEventListener('change', onMotionChange)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointerover', onPointerOver)
      window.removeEventListener('pointerout', onPointerOut)
      ;['pointerdown', 'keydown', 'pointermove'].forEach((ev) =>
        window.removeEventListener(ev, onActivity),
      )
      reduceMotion.removeEventListener('change', onMotionChange)
      stopIdle()
    }
  }, [])
}
