// Utility functions to dynamically load images and videos from folders

export const loadImages = () => {
  // Load all images from public/images directory using Vite's glob
  const imageModules = import.meta.glob('/public/images/*.{jpg,jpeg,png,gif,webp}', {
    eager: true,
    query: '?url',
    import: 'default',
  })

  // Convert to array and sort by filename
  const images = Object.entries(imageModules)
    .map(([, url]) => {
      const urlStr = url as string
      return {
        url: urlStr,
        filename: urlStr.split('/').pop() || '',
      }
    })
    .sort((a, b) => a.filename.localeCompare(b.filename))
    .map((item) => item.url.replace('/public', ''))

  return images
}

export const loadVideos = () => {
  // Load all videos from public/videos directory using Vite's glob
  const videoModules = import.meta.glob('/public/videos/*.{mp4,webm,ogg}', {
    eager: true,
    query: '?url',
    import: 'default',
  })

  // Convert to array and sort by filename
  const videos = Object.entries(videoModules)
    .map(([, url], index) => ({
      id: index + 1,
      src: (url as string).replace('/public', ''),
      title: `مشروع مطبخ ${index + 1}`,
      description: 'عرض لمشروع مطبخ منفذ بدقة عالية',
    }))
    .sort((a, b) => a.src.localeCompare(b.src))

  return videos
}

export const getAllImagePaths = () => {
  const images = loadImages()
  return images
}