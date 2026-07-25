import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { registerMedia, notifyPlaying, notifyStopped } from '../utils/mediaCoordinator'
import './VideoMessageSection.css'

// لإضافة الفيديوهات (3 فيديوهات):
// حطي ملفات الفيديو (mp4) في مجلد public/video وسميهم بالظبط:
// video1.mp4, video2.mp4, video3.mp4
// مفيش أي تعديل تاني مطلوب — الموقع هيعرضهم تلقائي.
// وبمجرد ما أي فيديو يتشغل، صوت الموسيقى وأي صوت تاني في الصفحة
// هيوقف تلقائي عشان صوت الفيديو يبقى واضح لوحده.

const videoCaptions = [
  'يوم خطوبتنا.. لحظة معنديش استعداد أنساها',
  'شوفيني بقلبي أقولهالك',
  'ذكرى تانية من أحلى ذكرياتنا',
]

function VideoCard({ id, caption }) {
  const [videoAvailable, setVideoAvailable] = useState(true)
  const videoRef = useRef(null)
  const mediaKey = `video-${id}`
  const videoSrc = `/video/video${id}.mp4`

  useEffect(() => {
    const unregister = registerMedia(mediaKey, {
      pause: () => videoRef.current?.pause(),
    })
    return unregister
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const onPlay = () => notifyPlaying(mediaKey)
    const onPause = () => notifyStopped(mediaKey)
    const onError = () => setVideoAvailable(false)
    video.addEventListener('play', onPlay)
    video.addEventListener('pause', onPause)
    video.addEventListener('ended', onPause)
    video.addEventListener('error', onError)
    return () => {
      video.removeEventListener('play', onPlay)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('ended', onPause)
      video.removeEventListener('error', onError)
    }
  }, [])

  return (
    <motion.div
      className="video-card"
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7 }}
    >
      {videoAvailable ? (
        <video
          ref={videoRef}
          className="video-player"
          src={videoSrc}
          controls
          playsInline
          preload="metadata"
          onError={() => setVideoAvailable(false)}
        />
      ) : (
        <div className="video-placeholder">
          <span className="video-placeholder-icon">▶</span>
          <p>لسه معملتش أبلود للفيديو ده — حطيه في public/video باسم video{id}.mp4</p>
        </div>
      )}
      <div className="video-caption">{caption}</div>
    </motion.div>
  )
}

export default function VideoMessageSection() {
  return (
    <section className="video-section" id="video">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-tag">رسائل فيديو</span>
        <h2 className="section-title">شوفيني بقلبي أقولهالك</h2>
        <p className="section-subtitle">حبيت تشوفي وشي وأنا بقولك كل ده ♥</p>
      </motion.div>

      <div className="video-grid">
        {videoCaptions.map((caption, i) => (
          <VideoCard key={i} id={i + 1} caption={caption} />
        ))}
      </div>
    </section>
  )
}
