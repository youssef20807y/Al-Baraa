import { useState } from 'react'
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react'
import Modal from './Modal'

interface LightboxProps {
  images: string[]
  initialIndex?: number
  isOpen: boolean
  onClose: () => void
}

const Lightbox = ({ images, initialIndex = 0, isOpen, onClose }: LightboxProps) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [zoom, setZoom] = useState(1)

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const toggleZoom = () => {
    setZoom(zoom === 1 ? 2 : 1)
  }

  if (!isOpen || images.length === 0) return null

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="bg-black">
      <div className="relative w-full h-[80vh] flex items-center justify-center">
        <img
          src={images[currentIndex]}
          alt={`Gallery image ${currentIndex + 1}`}
          className="max-w-full max-h-full object-contain transition-transform duration-300"
          style={{ transform: `scale(${zoom})` }}
        />
        
        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              aria-label="الصورة السابقة"
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            >
              <ChevronRight size={32} aria-hidden="true" />
            </button>
            <button
              onClick={goToNext}
              aria-label="الصورة التالية"
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            >
              <ChevronLeft size={32} aria-hidden="true" />
            </button>
          </>
        )}
        
        <button
          onClick={toggleZoom}
          aria-label={zoom === 1 ? 'تكبير الصورة' : 'تصغير الصورة'}
          className="absolute bottom-4 right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
        >
          {zoom === 1 ? <ZoomIn size={24} aria-hidden="true" /> : <ZoomOut size={24} aria-hidden="true" />}
        </button>
        
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`عرض الصورة ${index + 1}`}
                aria-current={index === currentIndex}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </Modal>
  )
}

export default Lightbox
