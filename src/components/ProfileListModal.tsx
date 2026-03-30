import { Link } from 'react-router-dom'
import type { UserBriefDto } from '../api/client'
import { siteAssets } from '../assets/siteAssets'

type ProfileListModalProps = {
  title: string
  open: boolean
  loading: boolean
  items: UserBriefDto[]
  onClose: () => void
}

export function ProfileListModal({ title, open, loading, items, onClose }: ProfileListModalProps) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-4 sm:items-center"
      role="presentation"
      onClick={onClose}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <div
        role="dialog"
        aria-labelledby="profile-list-title"
        className="max-h-[min(85vh,600px)] w-full max-w-md overflow-hidden rounded-2xl bg-[#0f0f12] shadow-xl ring-1 ring-[#2a2a2e] sm:max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#2a2a2e] px-4 py-3 sm:px-5">
          <h2 id="profile-list-title" className="font-['Dela_Gothic_One',sans-serif] text-xl text-[#eaeaea] sm:text-2xl">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3 py-1 font-['Montserrat',sans-serif] text-lg text-[#a1a1a6] hover:bg-[#2a2a2e] hover:text-[#eaeaea]"
          >
            Закрыть
          </button>
        </div>
        <ul className="max-h-[min(70vh,480px)] overflow-y-auto p-2 sm:p-3">
          {loading ? (
            <li className="px-3 py-6 text-center font-['Montserrat',sans-serif] text-[#a1a1a6]">Загрузка…</li>
          ) : items.length === 0 ? (
            <li className="px-3 py-6 text-center font-['Montserrat',sans-serif] text-[#a1a1a6]">Пока пусто</li>
          ) : (
            items.map((u) => (
              <li key={u.id} className="border-b border-[#2a2a2e] last:border-b-0">
                <Link
                  to={`/u/${u.id}`}
                  onClick={onClose}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-[#141418]"
                >
                  <img
                    src={u.avatar_url ?? siteAssets.accountAvatar}
                    alt=""
                    className="size-12 shrink-0 rounded-2xl border border-[#2a2a2e] object-cover sm:size-14"
                  />
                  <span className="min-w-0 truncate font-['Montserrat',sans-serif] text-lg font-medium text-[#eaeaea]">
                    {u.display_name?.trim() || `Пользователь #${u.id}`}
                  </span>
                </Link>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  )
}
