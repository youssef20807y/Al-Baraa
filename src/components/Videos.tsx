import { useState } from 'react'
import { siteData } from '@/data/siteData'
import Modal from './Modal'
import VideoPlayer from './VideoPlayer'
import Card from './Card'
import { Play } from 'lucide-react'
import { motion } from 'framer-motion'

const Videos = () => {
  const [selectedVideo, setSelectedVideo] = useState<(typeof siteData.videos)[0] | null>(null)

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
          {siteData.videos.map((video: { id: number; src: string; title: string; description: string }) => (
            <motion.div key={video.id} variants={itemVariants}>
              <Card className="overflow-hidden group cursor-pointer" onClick={() => setSelectedVideo(video)}>
                <div className="relative aspect-video bg-black">
                  <video
                    src={video.src}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-gold-400 group-hover:scale-110 transition-all">
                      <Play className="text-primary-900 mr-[-4px]" size={28} />
                    </div>
                  </div>
                </div>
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
