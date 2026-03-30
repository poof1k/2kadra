import { useCallback, useEffect, useId, useRef, useState, type TouchEvent } from 'react'
import { Link } from 'react-router-dom'
import type { VideoDto } from '../api/client'
import { siteAssets } from '../assets/siteAssets'

type HeroSectionProps = {
  videos: VideoDto[]
  status: 'loading' | 'ready' | 'error'
}

function truncateText(text: string, maxLen: number) {
  const t = text.trim()
  if (t.length <= maxLen) return t
  return `${t.slice(0, maxLen - 1).trimEnd()}…`
}

function HeroVideoCarousel({ videos }: { videos: VideoDto[] }) {
  const len = videos.length
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const [reduceMotion, setReduceMotion] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const touchStartX = useRef<number | null>(null)
  const labelId = useId()

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    const handler = () => setReduceMotion(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const goPrev = useCallback(() => {
    setIndex((i) => {
      const e = Math.min(i, len - 1)
      return (e - 1 + len) % len
    })
  }, [len])

  const goNext = useCallback(() => {
    setIndex((i) => {
      const e = Math.min(i, len - 1)
      return (e + 1) % len
    })
  }, [len])

  useEffect(() => {
    if (len <= 1 || paused || reduceMotion) return
    const t = window.setInterval(goNext, 8000)
    return () => window.clearInterval(t)
  }, [len, paused, reduceMotion, goNext])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!sectionRef.current?.contains(document.activeElement)) return
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        goNext()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goPrev, goNext])

  const effectiveIndex = Math.min(Math.max(0, index), len - 1)
  const current = videos[effectiveIndex]

  function onTouchStart(e: TouchEvent) {
    touchStartX.current = e.touches[0].clientX
  }

  function onTouchEnd(e: TouchEvent) {
    if (touchStartX.current === null || len <= 1) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(dx) < 48) return
    if (dx > 0) goPrev()
    else goNext()
  }

  return (
    <section
      ref={sectionRef}
      tabIndex={0}
      role="region"
      aria-roledescription="карусель"
      aria-labelledby={labelId}
      className="relative w-full overflow-hidden shadow-[0_4px_4px_rgba(0,0,0,0.25)] outline-none ring-[#f2a900] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141418]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false)
      }}
    >
      <div className="relative mx-auto max-w-[1920px]">
        <div
          className="relative aspect-[16/9] min-h-[240px] max-h-[85vh] w-full touch-pan-y sm:min-h-[320px] md:aspect-auto md:h-[min(744px,75vh)]"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {videos.map((v, i) => (
            <img
              key={v.id}
              src={v.poster_url}
              alt=""
              className={`absolute inset-0 size-full max-w-none object-cover transition-opacity duration-500 ease-out ${
                i === effectiveIndex ? 'z-[1] opacity-100' : 'z-0 opacity-0'
              }`}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          ))}
          <div
            className="absolute inset-0 z-[2]"
            style={{
              backgroundImage:
                'linear-gradient(176.41deg, rgba(6, 6, 6, 0) 49.87%, rgb(20, 20, 24) 92.93%)',
            }}
          />
          {len > 1 ? (
            <>
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-2 top-1/2 z-10 size-10 -translate-y-1/2 sm:left-4 md:left-8 lg:size-[50px]"
                aria-label="Предыдущее видео"
              >
                <img src={siteAssets.arrowLeft} alt="" className="size-full" />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="absolute right-2 top-1/2 z-10 size-10 -translate-y-1/2 sm:right-4 md:right-8 lg:size-[50px]"
                aria-label="Следующее видео"
              >
                <img src={siteAssets.arrowRight} alt="" className="size-full" />
              </button>
            </>
          ) : null}

          <div className="absolute bottom-8 left-0 right-0 z-10 px-4 sm:bottom-12 sm:px-8 lg:bottom-16 lg:px-16 xl:px-32">
            <p id={labelId} className="sr-only">
              Подборка видео на платформе, слайд {effectiveIndex + 1} из {len}
            </p>
            <h2 className="font-['Dela_Gothic_One',sans-serif] text-3xl text-[#eaeaea] sm:text-4xl lg:text-[48px]">
              {current.title}
            </h2>
            {current.description ? (
              <p className="mt-2 max-w-2xl font-['Montserrat',sans-serif] text-lg leading-snug text-[#a1a1a6] sm:mt-3 sm:text-2xl sm:leading-relaxed lg:line-clamp-3">
                {truncateText(current.description, 220)}
              </p>
            ) : (
              <p className="mt-2 max-w-xl font-['Montserrat',sans-serif] text-lg text-[#a1a1a6] sm:mt-3 sm:text-2xl">
                Смотрите на платформе «Два кадра»
              </p>
            )}
            <div className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <Link
                to={`/watch/${current.id}`}
                className="inline-flex h-12 min-w-[180px] items-center justify-center rounded-[25px] px-8 font-['Montserrat',sans-serif] text-lg font-semibold text-black sm:h-14 sm:text-xl"
                style={{
                  backgroundImage:
                    'linear-gradient(122.15deg, rgb(242, 169, 0) 89.1%, rgb(255, 251, 212) 6.94%, rgb(242, 169, 0) 103%)',
                }}
              >
                Смотреть
              </Link>
              {len > 1 ? (
                <div
                  className="flex flex-wrap items-center justify-center gap-2 sm:justify-end"
                  role="tablist"
                  aria-label="Выбор слайда"
                >
                  {videos.map((v, i) => (
                    <button
                      key={v.id}
                      type="button"
                      role="tab"
                      aria-selected={i === effectiveIndex}
                      aria-label={`${v.title}, слайд ${i + 1}`}
                      onClick={() => setIndex(i)}
                      className={`size-2.5 rounded-full transition sm:size-3 ${
                        i === effectiveIndex ? 'bg-[#f2a900]' : 'bg-[#a1a1a6]/50 hover:bg-[#a1a1a6]'
                      }`}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <div className="w-full leading-none">
        <img src={siteAssets.divider} alt="" className="block h-auto w-full" aria-hidden />
      </div>
    </section>
  )
}

function HeroFallback() {
  return (
    <section className="relative w-full overflow-hidden shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
      <div className="relative mx-auto max-w-[1920px]">
        <div className="relative aspect-[16/9] min-h-[240px] max-h-[85vh] w-full sm:min-h-[320px] md:aspect-auto md:h-[min(744px,75vh)]">
          <img
            src={siteAssets.hero}
            alt=""
            className="absolute inset-0 size-full max-w-none object-cover"
            loading="eager"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(176.41deg, rgba(6, 6, 6, 0) 49.87%, rgb(20, 20, 24) 92.93%)',
            }}
          />
          <div className="absolute bottom-8 left-0 right-0 z-10 px-4 sm:bottom-12 sm:px-8 lg:bottom-16 lg:px-16 xl:px-32">
            <h2 className="font-['Dela_Gothic_One',sans-serif] text-3xl text-[#eaeaea] sm:text-4xl lg:text-[48px]">
              Кина Кинана
            </h2>
            <p className="mt-2 max-w-xl font-['Montserrat',sans-serif] text-lg text-[#a1a1a6] sm:mt-3 sm:text-2xl">
              Тут про кино на 10 минут длительности
            </p>
            <div className="mt-6 flex justify-center sm:mt-8">
              <img src={siteAssets.swapDots} alt="" className="h-3 w-auto sm:h-[12px]" aria-hidden />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full leading-none">
        <img src={siteAssets.divider} alt="" className="block h-auto w-full" aria-hidden />
      </div>
    </section>
  )
}

export function HeroSection({ videos, status }: HeroSectionProps) {
  const showCarousel = status === 'ready' && videos.length > 0

  if (showCarousel) {
    return <HeroVideoCarousel videos={videos} />
  }

  return <HeroFallback />
}
