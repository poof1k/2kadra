import { siteAssets } from '../assets/siteAssets'

type FilterFieldProps = {
  label: string
  value: string
  muted?: boolean
}

export function FilterField({ label, value, muted }: FilterFieldProps) {
  return (
    <div className="w-full max-w-[396px]">
      <p className="mb-3 font-['Montserrat',sans-serif] text-xl font-medium text-[#eaeaea] sm:text-2xl">
        {label}
      </p>
      <button
        type="button"
        className="flex h-16 w-full items-center justify-between rounded-[31px] bg-[#2a2a2e] px-4 text-left sm:h-20 sm:px-6"
      >
        <span
          className={`truncate font-['Montserrat',sans-serif] text-xl font-medium sm:text-2xl ${
            muted ? 'text-[#a1a1a6]' : 'text-[#eaeaea]'
          }`}
        >
          {value}
        </span>
        <span className="inline-flex size-10 shrink-0 rotate-90 items-center justify-center sm:size-[54px]">
          <img src={siteAssets.arrowRight} alt="" className="size-full" aria-hidden />
        </span>
      </button>
    </div>
  )
}
