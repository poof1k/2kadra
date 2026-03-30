import { useEffect, useState } from 'react'
import type { VideoDto } from '../api/client'
import { fetchVideos } from '../api/client'
import { siteAssets } from '../assets/siteAssets'
import { ContentSection } from '../components/ContentSection'
import { FilmCard } from '../components/FilmCard'
import { HeroSection } from '../components/HeroSection'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { VideoCatalogSection } from '../components/VideoCatalogSection'

export function HomePage() {
  const [videos, setVideos] = useState<VideoDto[]>([])
  const [videosStatus, setVideosStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    fetchVideos()
      .then((list) => {
        setVideos(list)
        setVideosStatus('ready')
      })
      .catch(() => setVideosStatus('error'))
  }, [])

  return (
    <div className="flex min-h-dvh flex-col bg-[#141418] font-['Montserrat',sans-serif] text-[#eaeaea] antialiased">
      <SiteHeader />
      <HeroSection videos={videos} status={videosStatus} />
      <main className="flex-1">
        <VideoCatalogSection videos={videos} status={videosStatus} />
        <ContentSection title="Новинки недели">
          <FilmCard
            imageSrc={siteAssets.cardNew}
            title="Лежунька"
            rating="8.8"
            ratingStyle="gold"
          />
          <FilmCard
            imageSrc={siteAssets.cardClip}
            title="Компутер"
            rating="5.8"
            ratingStyle="muted"
          />
        </ContentSection>
        <ContentSection title="Клипы">
          <FilmCard
            imageSrc={siteAssets.cardClip}
            title="Глазик"
            rating="9.2"
            ratingStyle="gold"
            to="/film/glazik"
          />
          <FilmCard
            imageSrc={siteAssets.cardShow}
            title="Рисуночки"
            rating="6.8"
            ratingStyle="muted"
            to="/film/risunochnki"
          />
        </ContentSection>
        <ContentSection title="Шоу">
          <FilmCard
            imageSrc={siteAssets.cardShow}
            title="Лампа"
            rating="8.3"
            ratingStyle="gold"
          />
          <FilmCard
            imageSrc={siteAssets.cardClip}
            title="Ручка"
            rating="5.8"
            ratingStyle="muted"
          />
        </ContentSection>
      </main>
      <SiteFooter />
    </div>
  )
}
