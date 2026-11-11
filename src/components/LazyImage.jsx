import React, { useEffect, useRef, useState } from 'react'

/**
 * Loads an image only once it's about to enter the viewport.
 * Falls back to native `loading="lazy"` if IntersectionObserver
 * isn't available.
 */
export default function LazyImage({ src, alt, width = 400, height = 250 }) {
  const [inView, setInView] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true)
            observer.disconnect()
          }
        })
      },
      { rootMargin: '150px' } // start loading a bit before it's visible
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`lazy-image ${loaded ? 'loaded' : ''}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {inView ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
        />
      ) : (
        <div className="lazy-image-placeholder" />
      )}
    </div>
  )
}
