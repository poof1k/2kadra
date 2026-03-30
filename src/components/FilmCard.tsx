import { Link } from 'react-router-dom'

type FilmCardProps = {
  imageSrc: string
  title: string
  rating: string
  ratingStyle: 'gold' | 'muted'
  imageClassName?: string
  to?: string
}

export function FilmCard({
  imageSrc,
  title,
  rating,
  ratingStyle,
  imageClassName = 'object-cover',
  to,
}: FilmCardProps) {
  const inner = (
    <article className="relative w-full overflow-hidden rounded-[24px] shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition hover:opacity-[0.98] sm:rounded-[30px]">
      <div className="relative aspect-[867/488] w-full">
        <img
          alt=""
          src={imageSrc}
          className={`absolute inset-0 size-full max-w-none ${imageClassName}`}
          loading="lazy"
        />
        <div
          className={`absolute right-3 top-3 flex h-9 min-w-[3.5rem] items-center justify-center rounded-[11px] px-2 sm:right-4 sm:top-4 ${
            ratingStyle === 'gold'
              ? 'text-[#0f0f12]'
              : 'bg-[rgba(217,217,217,0.4)] text-[#eaeaea]'
          }`}
          style={
            ratingStyle === 'gold'
              ? {
                  backgroundImage:
                    'linear-gradient(106.44deg, rgb(242, 169, 0) 15.38%, rgb(255, 251, 212) 43.41%, rgb(242, 169, 0) 102.2%)',
                }
              : undefined
          }
        >
          <span className="font-['Montserrat',sans-serif] text-lg font-bold leading-none sm:text-2xl">
            {rating}
          </span>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#141418]/95 via-[#141418]/40 to-transparent px-4 pb-4 pt-16 sm:px-6 sm:pb-5">
          <h3 className="font-['Montserrat',sans-serif] text-lg font-bold text-[#eaeaea] sm:text-2xl">
            {title}
          </h3>
          <span className="shrink-0 font-['Montserrat',sans-serif] text-lg font-bold text-[#a1a1a6] sm:text-2xl">
            18+
          </span>
        </div>
      </div>
    </article>
  )

  if (to) {
    return (
      <Link to={to} className="block outline-none focus-visible:ring-2 focus-visible:ring-[#f2a900] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141418]">
        {inner}
      </Link>
    )
  }

  return inner
}
