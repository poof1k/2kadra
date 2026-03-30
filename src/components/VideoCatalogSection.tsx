import { Link } from 'react-router-dom'
import type { VideoDto } from '../api/client'
import { VideoCatalogCard } from './VideoCatalogCard'

type VideoCatalogSectionProps = {
  videos: VideoDto[]
  status: 'loading' | 'ready' | 'error'
}

export function VideoCatalogSection({ videos, status }: VideoCatalogSectionProps) {
  if (status === 'loading') {
    return null
  }

  if (status === 'error') {
    return null
  }

  if (videos.length === 0) {
    return (
      <section className="mx-auto w-full max-w-[1920px] px-4 py-10 sm:px-8 sm:py-12 lg:px-16 xl:px-32">
        <h2 className="font-['Dela_Gothic_One',sans-serif] text-3xl text-[#eaeaea] sm:text-[40px] lg:text-[48px]">
          Видео на платформе
        </h2>
        <p className="mt-4 text-lg text-[#a1a1a6]">
          Пока нет загруженных роликов.{' '}
          <Link to="/upload" className="text-[#eaeaea] underline underline-offset-2">
            Загрузите первое видео
          </Link>
          .
        </p>
      </section>
    )
  }

  return (
    <section className="mx-auto w-full max-w-[1920px] px-4 py-10 sm:px-8 sm:py-12 lg:px-16 xl:px-32">
      <h2 className="font-['Dela_Gothic_One',sans-serif] text-3xl text-[#eaeaea] sm:text-[40px] lg:text-[48px]">
        Видео на платформе
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8 xl:grid-cols-3 xl:gap-10">
        {videos.map((v) => (
          <VideoCatalogCard key={v.id} video={v} />
        ))}
      </div>
    </section>
  )
}
