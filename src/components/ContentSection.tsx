import type { ReactNode } from 'react'

type ContentSectionProps = {
  title: ReactNode
  children: ReactNode
}

export function ContentSection({ title, children }: ContentSectionProps) {
  return (
    <section className="mx-auto w-full max-w-[1920px] px-4 py-10 sm:px-8 sm:py-12 lg:px-16 xl:px-32">
      <h2 className="font-['Dela_Gothic_One',sans-serif] text-3xl text-[#eaeaea] sm:text-[40px] lg:text-[48px]">
        {title}
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-2 lg:gap-8 xl:gap-10">
        {children}
      </div>
    </section>
  )
}
