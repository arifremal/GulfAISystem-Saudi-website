import { useCallback, useEffect, useRef, useState, type FocusEvent, type TouchEvent } from 'react'

/**
 * Small, dependency-free carousel state.
 *
 * Autoplay is driven by a CSS animation on the active progress bar: the bar's
 * `animationend` calls `next()`. Pausing the animation therefore pauses the
 * timer, and `prefers-reduced-motion` (no animation) means no autoplay.
 */
export function useCarousel(count: number) {
  const [index, setIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [keyboardFocus, setKeyboardFocus] = useState(false)
  const [offscreen, setOffscreen] = useState(false)
  const hostRef = useRef<HTMLElement | null>(null)
  const touchStartX = useRef<number | null>(null)

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count])
  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count])

  useEffect(() => {
    const el = hostRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting), {
      threshold: 0.25,
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Pause while the pointer is over the slider, while keyboard focus is inside it
  // (mouse clicks do not count), while it is off-screen, or when the user pauses it.
  const paused = userPaused || hovered || keyboardFocus || offscreen

  const hostProps = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocusCapture: (event: FocusEvent) => {
      if ((event.target as HTMLElement).matches(':focus-visible')) setKeyboardFocus(true)
    },
    onBlurCapture: () => setKeyboardFocus(false),
  }

  const swipeProps = {
    onTouchStart: (event: TouchEvent) => {
      touchStartX.current = event.touches[0].clientX
    },
    onTouchEnd: (event: TouchEvent) => {
      if (touchStartX.current === null) return
      const dx = event.changedTouches[0].clientX - touchStartX.current
      touchStartX.current = null
      if (Math.abs(dx) < 40) return
      if (dx < 0) next()
      else prev()
    },
  }

  return {
    index,
    next,
    prev,
    go,
    paused,
    userPaused,
    togglePlay: () => setUserPaused((value) => !value),
    hostRef,
    hostProps,
    swipeProps,
  }
}
