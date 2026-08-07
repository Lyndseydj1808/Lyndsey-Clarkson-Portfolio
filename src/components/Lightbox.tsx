import { useEffect } from 'react'
import type { Project } from '../types.ts'
import './Lightbox.css'

type LightboxProps = {
  image: Project['images'][number] | null
  onClose: () => void
}

// Shows one enlarged image over the page. Renders nothing if no image is passed in.
// Closes on backdrop click, the close button, or the Escape key.
function Lightbox({ image, onClose }: LightboxProps) {
  useEffect(() => {
    if (!image) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [image, onClose])

  if (!image) return null

  return (
    <div className="lightbox" onClick={onClose}>
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close">
        ×
      </button>
      {/* Stop the click here so tapping the image itself doesn't also trigger the backdrop's onClose. */}
      <figure onClick={(event) => event.stopPropagation()}>
        <img src={image.src} alt={image.caption} />
        <figcaption>{image.caption}</figcaption>
      </figure>
    </div>
  )
}

export default Lightbox
