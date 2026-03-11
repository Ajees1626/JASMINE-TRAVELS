import { useEffect, useRef, useState } from 'react'

export default function ScrollReveal({ children, className = '', as: Tag = 'div', threshold = 0.1, rootMargin = '0px 0px -40px 0px' }) {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setRevealed(true)
      },
      { threshold, rootMargin }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return (
    <Tag ref={ref} className={`scroll-reveal ${revealed ? 'revealed' : ''} ${className}`.trim()}>
      {children}
    </Tag>
  )
}
