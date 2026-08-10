import { useRef, useState, useEffect } from 'react'
import { siteData } from '@/data/siteData'
import Modal from './Modal'
import VideoPlayer from './VideoPlayer'
import Card from './Card'
import { Play } from 'lucide-react'
import { motion } from 'framer-motion'

interface VideoItem {
  id: number
  src: string
  title: string
  description: string
}

// Component that captures the first frame of a video to use as a thumbnail
const VideoThumbnail = ({ video }: { video: VideoItem }) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [poster, setPoster] = useState('')

  useEffect(() => {
    const videoEl = videoRef.current
    if (!videoEl) return

    // Once metadata is loaded, seek to 0.1s to get a realistic frame (not black)
    const handleLoadedData = () => {
      try {
        videoEl.currentTime = 0.1
      } catch {
        // Ignore seeking errors
      }
    }

    // When seeking completes, capture the frame to a canvas and use as poster
    const handleSeeked = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = videoEl.videoWidth
        canvas.height = videoEl.videoHeight
        const ctx = canvas.getContext('2d')
        if (ctx && videoEl.videoWidth > 0 && videoEl.videoHeight > 0) {
          ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height)
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7)
          if (dataUrl && dataUrl.length > 1000) {
            setPoster(dataUrl)
          }
        }
      } catch {
        // If canvas capture fails, the native video frame will still be shown
      }
    }

    videoEl.addEventListener('loadeddata', handleLoadedData)
    videoEl.addEventListener('seeked', handleSeeked)

    return () => {
      videoEl.removeEventListener('loadeddata', handleLoadedData)
      videoEl.removeEventListener('seeked', handleSeeked)
    }
  }, [])

  return (
    <div className="relative aspect-video bg-black">
      {/* Show captured poster image once ready */}
      {poster ? (
        <img
          src={poster}
          alt={video.title}
          className="w-full h-full object-cover"
        />
      ) : (
        /* Native video frame with #t=0.1 to show first frame as thumbnail */
        <video
          ref={videoRef}
          src={`${video.src}#t=0.1`}
          className="w-full h-full object-cover"
          preload="metadata"
          playsInline
          muted
          loop
          aria-label={video.title}
          tabIndex={0}
        >
          <track kind="captions" src="" label={video.title} srcLang="ar" />
        </video>
      )}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-gold-400 group-hover:scale-110 transition-all">
          <Play className="text-primary-900 mr-[-4px]" size={28} aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

const Videos = () => {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  }

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">شاهد أعمالنا</h2>
          <p className="section-subtitle">
            فيديوهات تعرض مشاريعنا بالتفصيل
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {siteData.videos.map((video: VideoItem) => (
            <motion.div key={video.id} variants={itemVariants}>
              <Card className="overflow-hidden group cursor-pointer" onClick={() => setSelectedVideo(video)}>
                <VideoThumbnail video={video} />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-primary-900 mb-2">
                    {video.title}
                  </h3>
                  <p className="text-primary-600 text-sm">
                    {video.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Modal
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        className="bg-black"
      >
        {selectedVideo && (
          <div className="max-w-4xl max-h-[80vh] mx-auto">
            <VideoPlayer src={selectedVideo.src} />
          </div>
        )}
      </Modal>
    </section>
  )
}

export default Videos