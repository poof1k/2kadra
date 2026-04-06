import { Link } from 'react-router-dom'
import type { VideoDto } from '../api/client'

type VideoCatalogCardProps = {
  video: VideoDto
}

export function VideoCatalogCard({ video }: VideoCatalogCardProps) {
  return (
    <Link
      to={`/watch/${video.id}`}
      className="group block overflow-hidden rounded-[24px] bg-[#0f0f12] shadow-[0_4px_4px_rgba(0,0,0,0.25)] ring-1 ring-[#2a2a2e] transition hover:ring-[#f2a900]/50 sm:rounded-[30px]"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#2a2a2e]">
        <img
          src={video.poster_url}
          alt=""
          className="size-full object-cover transition group-hover:scale-[1.02]"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141418] to-transparent px-4 pb-4 pt-12">
          <h3 className="font-['Montserrat',sans-serif] text-lg font-bold text-[#eaeaea] sm:text-xl">
            {video.title}
          </h3>
          <p className="mt-1 text-sm text-[#a1a1a6] sm:text-base">
            {video.genre ? video.genre : 'Без жанра'}
            {video.year_created ? ` • ${video.year_created}` : ''}
          </p>
        </div>
      </div>
    </Link>
  )
}
