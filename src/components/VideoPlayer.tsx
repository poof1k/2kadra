type VideoPlayerProps = {
  src: string
  poster?: string
  title?: string
  className?: string
}

export function VideoPlayer({ src, poster, title, className = '' }: VideoPlayerProps) {
  return (
    <div className={className}>
      {title ? (
        <p className="mb-3 font-['Montserrat',sans-serif] text-sm text-[#a1a1a6] sm:text-base">
          {title}
        </p>
      ) : null}
      <video
        className="aspect-video w-full rounded-[24px] bg-black object-contain shadow-[0_8px_32px_rgba(0,0,0,0.45)] sm:rounded-[30px]"
        controls
        playsInline
        preload="metadata"
        poster={poster}
      >
        <source src={src} />
        Ваш браузер не поддерживает воспроизведение видео.
      </video>
    </div>
  )
}
