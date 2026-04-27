import { useId, useState } from 'react'
import {
  X,
  ChevronDown,
  Video,
  FileText,
  Plus,
  Upload,
  Trash2,
} from 'lucide-react'

type Section = { id: string; title: string; content: string }

type Props = {
  open: boolean
  onClose: () => void
  /** 331:43482 — start with one section (Add Section state). Default false = 331:42407 */
  initialWithSection?: boolean
}

export function FeedModuleCreateModal({ open, onClose, initialWithSection = false }: Props) {
  const idBase = useId()
  const [type, setType] = useState<'video' | 'content'>('video')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tagInput, setTagInput] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [videoUrl, setVideoUrl] = useState('')
  const [thumbUrl, setThumbUrl] = useState('')
  const [sections, setSections] = useState<Section[]>(() =>
    initialWithSection
      ? [{ id: 's1', title: '', content: '' }]
      : [],
  )

  if (!open) return null

  function addTag() {
    const t = tagInput.trim()
    if (!t || tags.includes(t)) return
    setTags((s) => [...s, t])
    setTagInput('')
  }

  function addSection() {
    setSections((s) => [...s, { id: `s-${Date.now()}`, title: '', content: '' }])
  }

  function removeSection(id: string) {
    setSections((s) => s.filter((x) => x.id !== id))
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${idBase}-title`}
      data-figma-nodes="331:42914,331:43508"
    >
      <div className="my-auto w-full max-w-[min(100%,739px)] rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white shadow-xl">
        <div className="relative border-b border-[rgba(0,0,0,0.06)] px-5 pb-6 pt-8">
          <h2 id={`${idBase}-title`} className="pr-10 text-lg font-bold text-[#5b616d]">
            Create New Content
          </h2>
          <p className="mt-1 text-sm text-[#5b616d]">Add a new learning material to the feed module</p>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] text-[#5b616d] shadow-sm"
            aria-label="Close"
          >
            <X className="size-[18px]" />
          </button>
        </div>

        <div className="max-h-[min(70vh,760px)] space-y-4 overflow-y-auto px-5 py-4">
          <div>
            <label className="mb-1 flex gap-0.5 text-sm font-semibold text-[#5b616d]">
              Type <span className="text-[#df2917]">*</span>
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-2.5 top-1/2 z-10 -translate-y-1/2 text-[#0a0c11]">
                {type === 'video' ? <Video className="size-[18px]" /> : <FileText className="size-[18px]" />}
              </span>
              <select
                className="w-full appearance-none rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] py-2.5 pl-10 pr-9 text-sm text-[#0a0c11]"
                value={type}
                onChange={(e) => setType(e.target.value as 'video' | 'content')}
              >
                <option value="video">Video</option>
                <option value="content">Content</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-[18px] -translate-y-1/2 text-[#5b616d]" />
            </div>
          </div>

          <div>
            <label className="mb-1 flex gap-0.5 text-sm font-semibold text-[#5b616d]">
              Title <span className="text-[#df2917]">*</span>
            </label>
            <input
              className="w-full rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-2.5 py-2.5 text-sm text-[#0a0c11] placeholder:text-[#8c929c]"
              placeholder="Enter title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1 flex gap-0.5 text-sm font-semibold text-[#5b616d]">
              Description <span className="text-[#df2917]">*</span>
            </label>
            <input
              className="w-full rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-2.5 py-2.5 text-sm text-[#0a0c11] placeholder:text-[#8c929c]"
              placeholder="Enter description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1 flex gap-0.5 text-sm font-semibold text-[#5b616d]">
              Tags <span className="text-[#df2917]">*</span>
            </label>
            <div className="flex gap-2">
              <input
                className="min-w-0 flex-1 rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-2.5 py-2.5 text-sm text-[#0a0c11] placeholder:text-[#8c929c]"
                placeholder="Enter and click add"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              />
              <button
                type="button"
                onClick={addTag}
                className="shrink-0 rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-3 text-xs font-semibold text-[#0a0c11]"
              >
                Add
              </button>
            </div>
            {tags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center rounded-md border border-[rgba(0,0,0,0.06)] bg-white px-2 py-0.5 text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="mb-1 text-sm font-semibold text-[#5b616d]">Video URL</label>
            <input
              className="w-full rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-2.5 py-2.5 text-sm text-[#0a0c11] placeholder:text-[#8c929c]"
              placeholder="Paste a video URL"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1 text-sm font-semibold text-[#5b616d]">Thumbnail URL</label>
            <input
              className="w-full rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-2.5 py-2.5 text-sm text-[#0a0c11] placeholder:text-[#8c929c]"
              placeholder="Paste a thumbnail image URL"
              value={thumbUrl}
              onChange={(e) => setThumbUrl(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1 text-sm font-semibold text-[#5b616d]">Thumbnail</label>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-2.5 py-1.5 text-xs font-semibold text-[#0a0c11]"
            >
              <Upload className="size-4" />
              Upload File
            </button>
          </div>

          <div className="h-px w-full bg-[rgba(0,0,0,0.08)]" />
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#0a0c11]">Content Section</span>
            <button
              type="button"
              onClick={addSection}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#5548d8]"
            >
              <Plus className="size-4" />
              Add Section
            </button>
          </div>

          {sections.map((sec, i) => (
            <div
              key={sec.id}
              className="space-y-3 rounded-xl border border-[rgba(0,0,0,0.1)] bg-[#fafafa] p-3"
            >
              <p className="text-xs font-semibold text-[#5b616d]">Section {i + 1}</p>
              <div>
                <label className="mb-1 block text-sm font-medium text-[#5b616d]">Section Title</label>
                <input
                  className="w-full rounded-lg border border-[rgba(0,0,0,0.06)] bg-white px-2.5 py-2 text-sm"
                  placeholder="Add Section Title"
                  value={sec.title}
                  onChange={(e) => {
                    const v = e.target.value
                    setSections((list) => list.map((s) => (s.id === sec.id ? { ...s, title: v } : s)))
                  }}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-[#5b616d]">Section content</label>
                <textarea
                  className="min-h-[100px] w-full rounded-lg border border-[rgba(0,0,0,0.06)] bg-white px-2.5 py-2 text-sm"
                  placeholder="Add Section Content"
                  value={sec.content}
                  onChange={(e) => {
                    const v = e.target.value
                    setSections((list) => list.map((s) => (s.id === sec.id ? { ...s, content: v } : s)))
                  }}
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => removeSection(sec.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#df2917]"
                >
                  <Trash2 className="size-3.5" />
                  Delete Section
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 border-t border-[rgba(0,0,0,0.06)] p-5">
          <button
            type="button"
            onClick={onClose}
            className="h-10 flex-1 rounded-lg border border-[rgba(0,0,0,0.08)] bg-[#f2f2f4] text-sm font-semibold text-[#0a0c11]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-10 flex-1 rounded-lg border border-[rgba(0,0,0,0.09)] bg-[#6f61ff] text-sm font-semibold text-white shadow-sm"
          >
            Create Content
          </button>
        </div>
      </div>
    </div>
  )
}
