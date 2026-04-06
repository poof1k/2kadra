type GenreRowProps = {
  imageSrc: string
  title: string
  totalLabel: string
  progressLabel: string
  active?: boolean
  onClick?: () => void
}

export function GenreRow({
  imageSrc,
  title,
  totalLabel,
  progressLabel,
  active = false,
  onClick,
}: GenreRowProps) {
  const content = (
    <article className="flex flex-col gap-6 border-b border-[#2a2a2e] py-10 last:border-b-0 lg:flex-row lg:items-center lg:gap-12 lg:py-12">
      <div
        className="relative mx-auto size-[min(100%,376px)] shrink-0 overflow-hidden rounded-[56px] shadow-[6px_6px_0_0_#f2a900] sm:mx-0"
        style={{ aspectRatio: '1' }}
      >
        <img
          src={imageSrc}
          alt=""
          className="absolute inset-0 size-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="min-w-0 flex-1 text-center lg:text-left">
        <h3 className="font-['Dela_Gothic_One',sans-serif] text-4xl text-[#eaeaea] sm:text-5xl">
          {title}
        </h3>
        <p className="mt-2 font-['Montserrat',sans-serif] text-2xl font-semibold text-[#a1a1a6] sm:text-3xl">
          {totalLabel}
        </p>
      </div>
      <p className="text-center font-['Montserrat',sans-serif] text-2xl font-semibold text-[#a1a1a6] sm:text-3xl lg:min-w-[12rem] lg:text-right">
        {progressLabel}
      </p>
    </article>
  )

  if (!onClick) return content

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-[24px] px-2 text-left transition ${
        active ? 'bg-[#1a1a1f] ring-1 ring-[#f2a900]/60' : 'hover:bg-[#16161b]'
      }`}
    >
      {content}
    </button>
  )
}
