import { useEffect } from 'react'

export function useRevealOnScroll() {
  useEffect(() => {
    const header = document.querySelector('header')
    const onScroll = () => header?.classList.toggle('sc', window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const targets = document.querySelectorAll<HTMLElement>('.pill, .card, .s4, .ab .c > div, .me .sub, .dp h2, .me h2')
    if (!('IntersectionObserver' in window)) return () => window.removeEventListener('scroll', onScroll)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('in')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12 })
    targets.forEach((target, index) => {
      target.classList.add('rv')
      target.style.transitionDelay = `${(index % 3) * 90}ms`
      observer.observe(target)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])
}
