import { Link } from 'react-router-dom'
import { Bookmark, Video, FileText, Calendar, User, Play } from 'lucide-react'
import type { FeedItem } from '../../data/feedModules'

type Props = { item: FeedItem }

export function FeedLearningCard({ item }: Props) {
  const isVideo = item.kind === 'video'
  const cardTags = item.tags.slice(0, 2)

  return (
    <Link
      to={`/feed-modules/${item.id}`}
      className="group flex w-full max-w-[264px] flex-col overflow-hidden rounded-[10px] border border-[rgba(0,0,0,0.12)] bg-white no-underline shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative h-44 w-full overflow-hidden">
        <img
          src={item.imageUrl}
          alt=""
          className="h-full w-full object-cover"
        />
        {isVideo && (
          <div className="absolute left-1/2 top-[68px] flex size-10 -translate-x-1/2 items-center justify-center rounded-full border border-[rgba(0,0,0,0.06)] bg-white/95 shadow-sm">
            <Play className="ml-0.5 size-5 text-[#0a0c11]" fill="currentColor" />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-3.5 px-3 pb-4 pt-0">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            {isVideo ? (
              <span className="inline-flex h-6 items-center gap-1.5 rounded-md border border-[rgba(111,97,255,0.2)] bg-[rgba(111,97,255,0.12)] px-1.5 text-xs font-semibold text-[#5548d8]">
                <Video className="size-3.5 shrink-0" strokeWidth={2} />
                Video
              </span>
            ) : (
              <span className="inline-flex h-6 items-center gap-1.5 rounded-md border border-[rgba(248,60,233,0.2)] bg-[rgba(248,60,233,0.12)] px-1.5 text-xs font-semibold text-[#c21db8]">
                <FileText className="size-3.5 shrink-0" strokeWidth={2} />
                Content
              </span>
            )}
            <button
              type="button"
              className="flex size-8 items-center justify-center rounded-md border border-[rgba(0,0,0,0.06)] bg-[#f9f9fa] text-[#5b616d] shadow-sm"
              aria-label="Bookmark"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
              }}
            >
              <Bookmark className="size-[18px]" strokeWidth={2} />
            </button>
          </div>
          <div>
            <p className="text-sm font-semibold leading-6 text-[#0a0c11]">{item.title}</p>
            <p className="mt-0.5 line-clamp-3 text-xs leading-4 text-[#5b616d]">{item.description}</p>
          </div>
          <div className="flex flex-wrap gap-1">
            {cardTags.map((t) => (
              <span
                key={t}
                className="inline-flex h-6 items-center rounded-md border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-1.5 text-xs font-semibold text-[#0a0c11] shadow-sm"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="h-px w-full bg-[rgba(0,0,0,0.08)]" />
        <div className="flex items-center justify-between text-[10px] text-[#5b616d] sm:text-xs">
          <span className="inline-flex items-center gap-1">
            <User className="size-3.5 shrink-0" strokeWidth={2} />
            {item.creator}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="size-3.5 shrink-0" strokeWidth={2} />
            {item.dateLabel}
          </span>
        </div>
      </div>
    </Link>
  )
}
