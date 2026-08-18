import { cn } from '@/lib/utils'
import type { CaseStudy } from '@/lib/content/case-studies'

interface Props {
  visual: CaseStudy['visual']
  accent: string
  title: string
  /** overrides the archetype's default caption — see CaseStudy.visualCaption */
  caption?: string
  className?: string
}

/**
 * Bespoke, on-brand mockups that stand in for screenshots.
 * Pure CSS/SVG — one archetype per product type, all sharing a visual language.
 */
export function CaseVisual({ visual, accent, title, caption, className }: Props) {
  return (
    <div
      className={cn(
        'relative w-full h-full min-h-[240px] overflow-hidden rounded-xl border border-border bg-surface bg-grid',
        className
      )}
    >
      {/* accent glow */}
      <div
        className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full blur-3xl opacity-25"
        style={{ background: accent }}
      />
      <div className="relative z-10 flex h-full w-full items-center justify-center p-6">
        {visual === 'app' && <AppMock accent={accent} />}
        {visual === 'directory' && <DirectoryMock accent={accent} />}
        {visual === 'dashboard' && <DashboardMock accent={accent} />}
        {visual === 'chat' && <ChatMock accent={accent} />}
        {visual === 'desktop' && <DesktopMock accent={accent} />}
        {visual === 'brand' && <BrandMock accent={accent} title={title} />}
        {visual === 'book' && <BookMock accent={accent} caption={caption} />}
      </div>
    </div>
  )
}

function AppMock({ accent }: { accent: string }) {
  return (
    <div className="relative w-[180px] rounded-[26px] border border-border bg-bg p-3 shadow-2xl">
      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border" />
      {/* streak ring */}
      <div className="mb-4 flex items-center justify-center">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full"
             style={{ boxShadow: `inset 0 0 0 3px ${accent}` }}>
          <span className="font-display text-lg" style={{ color: accent }}>21</span>
        </div>
      </div>
      <p className="mb-1 text-center font-heading text-[10px] italic text-muted">Morning adhkar</p>
      {/* arabic lines */}
      <div className="space-y-2 rounded-lg bg-surface p-3">
        <div className="ml-auto h-2 w-10/12 rounded-full bg-text/25" />
        <div className="ml-auto h-2 w-8/12 rounded-full bg-text/15" />
        <div className="h-1.5 w-9/12 rounded-full" style={{ background: `${accent}66` }} />
        <div className="h-1.5 w-6/12 rounded-full bg-text/10" />
      </div>
      {/* audio bar */}
      <div className="mt-3 flex items-center gap-2 rounded-lg bg-surface p-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-full" style={{ background: accent }}>
          <div className="ml-0.5 h-0 w-0 border-y-4 border-l-[6px] border-y-transparent border-l-bg" />
        </div>
        <div className="h-1 flex-1 rounded-full bg-border">
          <div className="h-full w-1/3 rounded-full" style={{ background: accent }} />
        </div>
      </div>
    </div>
  )
}

function DirectoryMock({ accent }: { accent: string }) {
  const roles = [
    { r: 'ADMIN', c: accent },
    { r: 'COORD', c: '#3DD68C' },
    { r: 'VIEWER', c: '#6A6E61' },
    { r: 'COORD', c: '#3DD68C' },
  ]
  return (
    <div className="relative w-[186px] rounded-[26px] border border-border bg-bg p-3 shadow-2xl">
      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border" />
      {/* header */}
      <div className="mb-2 flex items-center justify-between">
        <span className="font-label text-[8px] tracking-widest text-faint">MEMBERS</span>
        <span className="font-display text-[10px]" style={{ color: accent }}>128</span>
      </div>
      {/* search */}
      <div className="mb-3 flex items-center gap-2 rounded-lg bg-surface px-2 py-1.5">
        <span className="h-2 w-2 rounded-full border" style={{ borderColor: accent }} />
        <span className="h-1.5 w-16 rounded-full bg-text/10" />
      </div>
      {/* rows */}
      <div className="space-y-1.5">
        {roles.map((role, i) => (
          <div key={i} className="flex items-center gap-2 rounded-lg bg-surface px-2 py-1.5">
            <span className="h-5 w-5 shrink-0 rounded-full" style={{ background: `${role.c}33`, border: `1px solid ${role.c}66` }} />
            <div className="flex-1">
              <div className="mb-1 h-1.5 rounded-full bg-text/20" style={{ width: `${52 - i * 6}px` }} />
              <div className="h-1 w-10 rounded-full bg-text/10" />
            </div>
            <span className="rounded-full px-1.5 py-0.5 font-label text-[6px] tracking-wide" style={{ color: role.c, background: `${role.c}1f` }}>
              {role.r}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DashboardMock({ accent }: { accent: string }) {
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-border bg-bg shadow-2xl">
      {/* window bar */}
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="ml-3 font-label text-[8px] tracking-widest text-faint">JOS · WINGS</span>
      </div>
      <div className="flex">
        {/* sidebar */}
        <div className="w-16 space-y-1.5 border-r border-border p-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-sm" style={{ background: i === 0 ? accent : '#33362f' }} />
              <span className="h-1.5 flex-1 rounded-full" style={{ background: i === 0 ? `${accent}88` : '#22251f' }} />
            </div>
          ))}
        </div>
        {/* content */}
        <div className="flex-1 p-3">
          <div className="mb-3 grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-md border border-border bg-surface p-2">
                <div className="mb-1.5 h-1 w-6 rounded-full" style={{ background: `${accent}99` }} />
                <div className="font-display text-sm text-text">{[128, 42, 9][i - 1]}</div>
              </div>
            ))}
          </div>
          <div className="space-y-1.5">
            {[10, 8, 11, 7].map((w, i) => (
              <div key={i} className="flex items-center gap-2 rounded-md border border-border bg-surface px-2 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-jade" />
                <span className="h-1.5 rounded-full bg-text/15" style={{ width: `${w * 8}px` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* AI command bar */}
      <div className="m-3 mt-0 flex items-center gap-2 rounded-full border px-3 py-2"
           style={{ borderColor: `${accent}66` }}>
        <span className="font-display text-sm" style={{ color: accent }}>✦</span>
        <span className="h-1.5 w-2/3 rounded-full bg-text/15" />
      </div>
    </div>
  )
}

function ChatMock({ accent }: { accent: string }) {
  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-border bg-bg p-3 shadow-2xl">
      <div className="mb-3 flex items-center gap-2 border-b border-border pb-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-full" style={{ background: accent }}>
          <span className="font-display text-[9px] text-bg">AI</span>
        </div>
        <div>
          <div className="h-1.5 w-16 rounded-full bg-text/25" />
          <div className="mt-1 h-1 w-10 rounded-full bg-jade/60" />
        </div>
      </div>
      <div className="space-y-2">
        {/* incoming question */}
        <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-surface px-3 py-2">
          <div className="mb-1 h-1.5 w-24 rounded-full bg-text/20" />
          <div className="h-1.5 w-16 rounded-full bg-text/15" />
        </div>
        {/* grounded answer */}
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm px-3 py-2" style={{ background: `${accent}1f`, border: `1px solid ${accent}55` }}>
          <div className="mb-1 h-1.5 w-28 rounded-full" style={{ background: `${accent}cc` }} />
          <div className="mb-1 h-1.5 w-20 rounded-full bg-text/25" />
          <div className="h-1.5 w-24 rounded-full bg-text/20" />
        </div>
        <div className="ml-auto flex items-center gap-1">
          <span className="h-1 w-1 rounded-full bg-jade" />
          <span className="font-label text-[7px] tracking-widest text-faint">GROUNDED · NO GUESS</span>
        </div>
      </div>
    </div>
  )
}

function DesktopMock({ accent }: { accent: string }) {
  return (
    <div className="w-full max-w-[360px] rounded-lg border border-border bg-bg shadow-2xl">
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <span className="font-label text-[8px] tracking-widest text-faint">SLJI INVENTORY</span>
        <div className="flex gap-1">
          <span className="h-2 w-2 rounded-sm bg-border" />
          <span className="h-2 w-2 rounded-sm bg-border" />
          <span className="h-2 w-2 rounded-sm" style={{ background: accent }} />
        </div>
      </div>
      {/* toolbar */}
      <div className="flex gap-1.5 border-b border-border p-2">
        {['Loans', 'Returns', 'Donors', 'Reports'].map((t, i) => (
          <span key={t} className="rounded px-2 py-1 font-label text-[7px] tracking-wide"
                style={{ background: i === 0 ? accent : 'transparent', color: i === 0 ? '#0A0B0A' : '#6A6E61', border: i === 0 ? 'none' : '1px solid #242821' }}>
            {t}
          </span>
        ))}
      </div>
      {/* table */}
      <div className="p-2">
        <div className="mb-1 grid grid-cols-[1fr_1fr_auto] gap-2 border-b border-border px-2 pb-1">
          <span className="h-1 w-8 rounded-full bg-faint" />
          <span className="h-1 w-10 rounded-full bg-faint" />
          <span className="h-1 w-6 rounded-full bg-faint" />
        </div>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2 px-2 py-1.5">
            <span className="h-1.5 rounded-full bg-text/15" style={{ width: `${60 - i * 6}px` }} />
            <span className="h-1.5 w-14 rounded-full bg-text/10" />
            <span className="rounded-full px-1.5 py-0.5 font-label text-[6px]"
                  style={{ background: i % 2 ? `${accent}22` : '#3DD68C22', color: i % 2 ? accent : '#3DD68C' }}>
              {i % 2 ? 'OUT' : 'IN'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function BrandMock({ accent, title }: { accent: string; title: string }) {
  return (
    <div className="grid w-full max-w-[340px] grid-cols-3 gap-2">
      {/* monogram tile */}
      <div className="col-span-2 flex aspect-square items-center justify-center rounded-xl border border-border"
           style={{ background: `linear-gradient(135deg, ${accent}22, transparent)` }}>
        <span className="font-display text-5xl font-bold" style={{ color: accent }}>
          {title.trim().charAt(0).toUpperCase() || 'A'}
        </span>
      </div>
      {/* swatches */}
      <div className="grid grid-rows-3 gap-2">
        <div className="rounded-lg" style={{ background: accent }} />
        <div className="rounded-lg bg-sand" />
        <div className="rounded-lg border border-border bg-surface" />
      </div>
      {/* ID card */}
      <div className="col-span-3 flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: `${accent}22`, border: `1px solid ${accent}55` }}>
          <span className="font-display text-xs" style={{ color: accent }}>72</span>
        </div>
        <div className="flex-1">
          <div className="mb-1.5 h-1.5 w-2/3 rounded-full bg-text/25" />
          <div className="h-1 w-1/2 rounded-full bg-text/10" />
        </div>
        <span className="font-label text-[7px] tracking-widest text-faint">DELEGATE</span>
      </div>
    </div>
  )
}

function BookMock({ accent, caption }: { accent: string; caption?: string }) {
  return (
    <div className="flex items-end gap-3">
      {/* main cover */}
      <div className="relative h-[180px] w-[130px] rounded-r-md rounded-l-sm border border-border shadow-2xl"
           style={{ background: `linear-gradient(160deg, ${accent}1a, #101210)` }}>
        <div className="absolute left-0 top-0 h-full w-2 rounded-l-sm bg-black/40" />
        <div className="flex h-full flex-col items-center justify-center px-4">
          <div className="mb-3 h-8 w-8 rounded-full" style={{ border: `1px solid ${accent}` }} />
          <div className="mb-2 h-1.5 w-16 rounded-full" style={{ background: accent }} />
          <div className="h-1 w-12 rounded-full bg-text/20" />
          <div className="mt-6 font-heading text-[9px] italic" style={{ color: `${accent}cc` }}>
            {caption ?? 'Premium Edition'}
          </div>
        </div>
      </div>
      {/* pocket edition behind */}
      <div className="h-[150px] w-[95px] -ml-6 rounded-r-md rounded-l-sm border border-border bg-surface shadow-xl opacity-80">
        <div className="flex h-full flex-col items-center justify-center gap-2 px-3">
          <div className="h-6 w-6 rounded-full border border-border" />
          <div className="h-1 w-10 rounded-full bg-text/15" />
        </div>
      </div>
    </div>
  )
}
