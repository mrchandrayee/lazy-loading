import React from 'react'
import LazyImage from './LazyImage.jsx'

// picsum.photos gives a different placeholder photo per seed
const images = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  src: `https://picsum.photos/seed/lazydemo${i}/600/375`,
  alt: `Random placeholder photo ${i + 1}`,
}))

export default function LazyImageGallery() {
  return (
    <div className="gallery">
      {images.map((img) => (
        <figure key={img.id} className="gallery-item">
          <LazyImage src={img.src} alt={img.alt} width={600} height={375} />
          <figcaption>Photo {img.id + 1}</figcaption>
        </figure>
      ))}
    </div>
  )
}
