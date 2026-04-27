import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Bookmark,
  Check,
  Video,
  FileText,
  User,
  Calendar,
  MoreHorizontal,
} from 'lucide-react'
import { AppShell } from './layout/AppShell'
import { getFeedById } from '../data/feedModules'

export function FeedModuleDetailPage() {
  const { feedId } = useParams<{ feedId: string }>()
  const item = feedId ? getFeedById(feedId) : undefined

  if (!item) {
    return (
      <AppShell activeNav="feed">
        <div className="px-6 py-10">
          <p className="text-sm text-[#5b616d]">Content not found.</p>
          <Link to="/feed-modules" className="mt-2 inline-block text-sm font-semibold text-[#5548d8]">
            Back to Feed Modules
          </Link>
        </div>
      </AppShell>
    )
  }

  const isVideo = item.kind === 'video'
  const embed =
    isVideo && item.youtubeVideoId
      ? `https://www.youtube.com/embed/${item.youtubeVideoId}`
      : null

  return (
    <AppShell activeNav="feed">
      <div
        className="space-y-4 px-6 pb-10 pt-6"
        data-figma-nodes={isVideo ? '315:42996' : '315:42742'}
      >
        <Link
          to="/feed-modules"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5548d8] no-underline"
        >
          <ArrowLeft className="size-4" />
          Back to Feed Module
        </Link>

        <div className="rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-xl font-semibold text-[#0a0c11] sm:text-2xl">{item.title}</h1>
              <p className="mt-1 text-sm text-[#5b616d]">{item.description}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[rgba(0,0,0,0.1)] bg-white px-3 text-sm font-semibold text-[#0a0c11] shadow-sm"
              >
                <Bookmark className="size-4" />
                Bookmark
              </button>
              <button
                type="button"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[rgba(0,0,0,0.09)] bg-[#6f61ff] px-3 text-sm font-semibold text-white shadow-sm"
              >
                <Check className="size-4" />
                Mark as Complete
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.map((t) => (
              <span
                key={t}
                className="inline-flex rounded-md border border-[rgba(0,0,0,0.06)] bg-[#f2f2f4] px-2 py-0.5 text-xs font-medium text-[#0a0c11]"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[#5b616d]">
            {isVideo ? (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(111,97,255,0.2)] bg-[rgba(111,97,255,0.12)] px-2 py-0.5 text-xs font-semibold text-[#5548d8]">
                <Video className="size-3.5" />
                Video
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(248,60,233,0.2)] bg-[rgba(248,60,233,0.12)] px-2 py-0.5 text-xs font-semibold text-[#c21db8]">
                <FileText className="size-3.5" />
                Content
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <User className="size-4 text-[#5b616d]" />
              {item.creator}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="size-4 text-[#5b616d]" />
              {item.dateLabel}
            </span>
          </div>

          <div className="mt-6 h-px w-full bg-[rgba(0,0,0,0.08)]" />

          {isVideo && (
            <div className="mt-6" data-figma-nodes="315:42996">
              <div className="relative aspect-video overflow-hidden rounded-xl border border-[rgba(0,0,0,0.08)] bg-black/80">
                {embed ? (
                  <iframe
                    title={item.title}
                    src={embed}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <img
                      src={item.imageUrl}
                      alt=""
                      className="h-full w-full object-cover opacity-90"
                    />
                    <div className="absolute left-3 top-3 flex max-w-[70%] items-center gap-2 rounded-lg bg-black/50 px-2 py-1 text-left text-xs text-white backdrop-blur-sm">
                      <div className="size-8 overflow-hidden rounded-full bg-zinc-600" />
                      <span className="line-clamp-1">Youtube Title Paste Here</span>
                    </div>
                    <button
                      type="button"
                      className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-lg bg-white/20 text-white backdrop-blur-sm"
                      aria-label="More"
                    >
                      <MoreHorizontal className="size-5" />
                    </button>
                    <a
                      href={item.youtubeVideoId ? `https://www.youtube.com/watch?v=${item.youtubeVideoId}` : '#'}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="flex size-16 items-center justify-center rounded-full bg-red-600 text-white shadow-lg">
                        <span className="ml-1 border-y-[10px] border-l-[16px] border-y-transparent border-l-white" />
                      </span>
                    </a>
                  </>
                )}
              </div>
            </div>
          )}

          {!isVideo && item.article && (
            <div className="mt-6 space-y-6" data-figma-nodes="315:42742">
              <div className="overflow-hidden rounded-xl border border-[rgba(0,0,0,0.06)]">
                <img src={item.imageUrl} alt="" className="max-h-80 w-full object-cover" />
              </div>
              <h2 className="text-lg font-semibold text-[#0a0c11]">{item.article.overviewTitle}</h2>
              {item.article.sections.map((section) => (
                <section key={section.heading} className="space-y-2">
                  <h3 className="text-base font-semibold text-[#0a0c11]">{section.heading}</h3>
                  {section.body && <p className="text-sm leading-6 text-[#5b616d]">{section.body}</p>}
                  {section.list?.map((bl) => (
                    <ol key={bl.title} className="ml-4 list-decimal space-y-2 text-sm text-[#5b616d]">
                      {bl.items.map((li) => (
                        <li key={li} className="pl-1">
                          {li}
                        </li>
                      ))}
                    </ol>
                  ))}
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
