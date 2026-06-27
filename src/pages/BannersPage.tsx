import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import FileUploader, { type UploadedFile } from '@/components/common/FileUploader'
import OtherTabs from '@/components/layout/OtherTabs'
import { categoryApi } from '@/api/category.api'
import type { CategoryItem } from '@/types/catalog'

interface Countdown {
  days: string
  hours: string
  minutes: string
  seconds: string
}

const COUNTDOWN_FIELDS: { key: keyof Countdown; label: string; max: number }[] = [
  { key: 'days', label: 'Days', max: 99 },
  { key: 'hours', label: 'Hours', max: 23 },
  { key: 'minutes', label: 'Minutes', max: 59 },
  { key: 'seconds', label: 'Seconds', max: 59 },
]

function toUploaded(files: File[]): UploadedFile[] {
  return files.map((f, i) => ({
    id: `${f.name}-${i}-${Date.now()}`,
    name: f.name,
    url: URL.createObjectURL(f),
  }))
}

export default function BannersPage() {
  const [categories, setCategories] = useState<CategoryItem[]>([])

  // Main sliders column
  const [slides, setSlides] = useState<UploadedFile[]>([])
  const [subtitle, setSubtitle] = useState('')
  const [sliderTitle, setSliderTitle] = useState('')

  // Banner column
  const [bannerImage, setBannerImage] = useState<UploadedFile | null>(null)
  const [bannerCategoryId, setBannerCategoryId] = useState<number | null>(null)
  const [countdown, setCountdown] = useState<Countdown>({
    days: '05',
    hours: '23',
    minutes: '59',
    seconds: '35',
  })
  const [bannerTitle, setBannerTitle] = useState('')

  useEffect(() => {
    categoryApi
      .getCategories()
      .then((res) => setCategories(res.data.data ?? []))
      .catch(() => undefined)
  }, [])

  const setCountdownField = (key: keyof Countdown, value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 2)
    setCountdown((prev) => ({ ...prev, [key]: digits }))
  }

  // ⚠️ Эндпоинтов /Banner/* нет (§22) — Save показывает заглушку.
  const handleSaveSliders = () => {
    toast.info('Banner endpoints are not available yet (saved locally only)')
  }
  const handleSaveBanner = () => {
    toast.info('Banner endpoints are not available yet (saved locally only)')
  }

  return (
    <div className="space-y-6">
      <OtherTabs />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* ─── Main sliders ─── */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold">Main sliders</h2>

          <FileUploader
            files={slides}
            onFilesSelected={(files) =>
              setSlides((prev) => [...prev, ...toUploaded(files)])
            }
            onRemove={(id) =>
              setSlides((prev) => prev.filter((s) => s.id !== id))
            }
          />

          <div className="space-y-1.5">
            <Label htmlFor="subtitle">Subtitle</Label>
            <Input
              id="subtitle"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g. Big Sale"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sliderTitle">Title</Label>
            <Input
              id="sliderTitle"
              value={sliderTitle}
              onChange={(e) => setSliderTitle(e.target.value)}
              placeholder="e.g. Up to 50% off"
            />
          </div>

          <Button className="w-full" onClick={handleSaveSliders}>
            Save
          </Button>
        </div>

        {/* ─── Banner ─── */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold">Banner</h2>

          <FileUploader
            multiple={false}
            files={bannerImage ? [bannerImage] : []}
            onFilesSelected={(files) => {
              const [first] = toUploaded(files)
              if (first) setBannerImage(first)
            }}
            onRemove={() => setBannerImage(null)}
          />

          <div className="space-y-1.5">
            <Label>Categories</Label>
            <Select
              value={bannerCategoryId !== null ? String(bannerCategoryId) : ''}
              onValueChange={(v) => setBannerCategoryId(Number(v))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={String(c.id)}>
                    {c.categoryName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>Countdown timer</Label>
            <div className="grid grid-cols-4 gap-2">
              {COUNTDOWN_FIELDS.map(({ key, label }) => (
                <div key={key} className="space-y-1">
                  <Input
                    inputMode="numeric"
                    value={countdown[key]}
                    onChange={(e) => setCountdownField(key, e.target.value)}
                    className="text-center"
                    aria-label={label}
                  />
                  <span className="block text-center text-xs text-muted-foreground">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="bannerTitle">Title</Label>
            <Input
              id="bannerTitle"
              value={bannerTitle}
              onChange={(e) => setBannerTitle(e.target.value)}
              placeholder="e.g. New arrivals"
            />
          </div>

          <Button className="w-full" onClick={handleSaveBanner}>
            Save
          </Button>
        </div>
      </div>
    </div>
  )
}
