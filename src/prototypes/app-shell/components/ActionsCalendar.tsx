'use client'

import * as React from 'react'
import {
  addDays,
  addMonths,
  addWeeks,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from 'date-fns'
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'

import {
  ACTION_CALENDAR_LABEL,
  ACTIONS_CALENDAR_TODAY,
  type ActionCalendarMode,
  type ActionRow,
} from '../data/actions'
import { CalendarEventChip } from './CalendarEventChip'

const WEEK_STARTS_ON = 1 as const // Monday — matches Week frame
const HOUR_START = 8
const HOUR_END = 17 // last label 5:00 pm
const HOUR_PX = 44
const CHIP_H = 42
const MONTH_MAX_VISIBLE = 2

const HOURS = Array.from(
  { length: HOUR_END - HOUR_START + 1 },
  (_, i) => HOUR_START + i,
)

function dayKey(d: Date) {
  return format(d, 'yyyy-MM-dd')
}

function actionsOnDay(rows: ActionRow[], day: Date) {
  return rows
    .filter((r) => isSameDay(new Date(r.dueAt), day))
    .sort(
      (a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime(),
    )
}

function minutesFromHourStart(iso: string) {
  const d = new Date(iso)
  return d.getHours() * 60 + d.getMinutes() - HOUR_START * 60
}

function clampTop(mins: number) {
  const max = (HOUR_END - HOUR_START) * 60
  return Math.max(0, Math.min(mins, max)) * (HOUR_PX / 60)
}

function formatRangeLabel(anchor: Date, mode: ActionCalendarMode) {
  if (mode === 'month') return format(anchor, 'MMM yyyy')
  if (mode === 'day') return format(anchor, 'EEE d, MMM yyyy')
  const start = startOfWeek(anchor, { weekStartsOn: WEEK_STARTS_ON })
  const end = endOfWeek(anchor, { weekStartsOn: WEEK_STARTS_ON })
  if (start.getMonth() === end.getMonth()) {
    return `${format(start, 'd')}–${format(end, 'd MMM yyyy')}`
  }
  return `${format(start, 'd MMM')} – ${format(end, 'd MMM yyyy')}`
}

function NowLine({ top }: { top: number }) {
  return (
    <div
      className="pointer-events-none absolute right-0 left-0 z-20 flex items-center"
      style={{ top }}
      aria-hidden
    >
      <span className="size-2 shrink-0 rounded-full bg-destructive" />
      <span className="h-0.5 flex-1 bg-destructive" />
    </div>
  )
}

function DayHeader({
  day,
  today,
  compact,
}: {
  day: Date
  today: Date
  compact?: boolean
}) {
  const isToday = isSameDay(day, today)
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-1',
        compact ? 'py-0' : 'py-2',
      )}
    >
      <span className="text-xs font-medium text-muted-foreground">
        {format(day, 'EEE')}
      </span>
      {!compact ? (
        <span
          className={cn(
            'flex size-8 items-center justify-center rounded-full text-sm font-semibold',
            isToday
              ? 'bg-primary text-primary-foreground'
              : 'text-foreground',
          )}
        >
          {format(day, 'd')}
        </span>
      ) : null}
    </div>
  )
}

function TimedDayColumn({
  day,
  rows,
  today,
  showHeader,
  onOpen,
  wide,
}: {
  day: Date
  rows: ActionRow[]
  today: Date
  showHeader: boolean
  onOpen: (row: ActionRow) => void
  wide?: boolean
}) {
  const items = actionsOnDay(rows, day)
  const isToday = isSameDay(day, today)
  const nowTop = clampTop(
    today.getHours() * 60 + today.getMinutes() - HOUR_START * 60,
  )
  const gridH = (HOUR_END - HOUR_START + 1) * HOUR_PX

  // Stack overlapping chips with slight offset
  const placed = items.map((action, i) => {
    const top = clampTop(minutesFromHourStart(action.dueAt))
    return { action, top, z: i + 1 }
  })

  return (
    <div
      className={cn(
        'relative flex min-w-0 flex-1 flex-col border-border',
        wide ? 'border-l' : 'border-l',
      )}
    >
      {showHeader ? (
        <div className="flex h-[60px] items-center justify-center border-b border-border">
          <DayHeader day={day} today={today} />
        </div>
      ) : null}
      <div className="relative" style={{ height: gridH }}>
        {HOURS.map((h) => (
          <div
            key={h}
            className="absolute right-0 left-0 border-t border-border/60"
            style={{ top: (h - HOUR_START) * HOUR_PX }}
          />
        ))}
        {isToday ? <NowLine top={nowTop} /> : null}
        {placed.map(({ action, top, z }) => (
          <div
            key={action.id}
            className="absolute right-1 left-1"
            style={{ top, zIndex: z, height: CHIP_H }}
          >
            <CalendarEventChip action={action} onOpen={onOpen} />
          </div>
        ))}
      </div>
    </div>
  )
}

function MonthCell({
  day,
  month,
  today,
  rows,
  onOpen,
}: {
  day: Date
  month: Date
  today: Date
  rows: ActionRow[]
  onOpen: (row: ActionRow) => void
}) {
  const [moreOpen, setMoreOpen] = React.useState(false)
  const inMonth = isSameMonth(day, month)
  const isToday = isSameDay(day, today)
  const items = actionsOnDay(rows, day)
  const visible = items.slice(0, MONTH_MAX_VISIBLE)
  const more = items.length - visible.length

  const openFromPopover = (row: ActionRow) => {
    setMoreOpen(false)
    onOpen(row)
  }

  return (
    <div
      className={cn(
        'flex min-h-[95px] flex-col gap-1 border-b border-r border-border p-1',
        !inMonth && 'bg-muted/20',
      )}
    >
      <span
        className={cn(
          'flex size-7 items-center justify-center rounded-full text-xs font-medium',
          isToday && 'bg-primary text-primary-foreground',
          !isToday && inMonth && 'text-foreground',
          !isToday && !inMonth && 'text-muted-foreground',
        )}
      >
        {format(day, 'd')}
      </span>
      <div className="flex min-h-0 flex-1 flex-col gap-0.5">
        {visible.map((action) => (
          <CalendarEventChip
            key={action.id}
            action={action}
            density="month"
            onOpen={onOpen}
          />
        ))}
        {more > 0 ? (
          <Popover open={moreOpen} onOpenChange={setMoreOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="rounded px-1 text-left text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--custom-outline)]"
              >
                +{more} more
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              className="z-[60] w-64 gap-2 bg-popover p-3"
            >
              <p className="text-xs font-semibold text-muted-foreground">
                {format(day, 'EEE d MMM')}
              </p>
              <div className="flex flex-col gap-1">
                {items.map((action) => (
                  <CalendarEventChip
                    key={action.id}
                    action={action}
                    density="month"
                    onOpen={openFromPopover}
                  />
                ))}
              </div>
            </PopoverContent>
          </Popover>
        ) : null}
      </div>
    </div>
  )
}

export function ActionsCalendar({
  rows,
  calMode,
  onCalModeChange,
  onOpenAction,
  viewSwitcher,
  forceDayBelowMd = true,
}: {
  rows: ActionRow[]
  calMode: ActionCalendarMode
  onCalModeChange: (mode: ActionCalendarMode) => void
  onOpenAction: (row: ActionRow) => void
  /** Columns / Board / Calendar control — placed beside Month/Week/Day */
  viewSwitcher?: React.ReactNode
  forceDayBelowMd?: boolean
}) {
  const today = ACTIONS_CALENDAR_TODAY
  const [anchor, setAnchor] = React.useState(() => new Date(today))
  const wasNarrow = React.useRef(false)

  React.useEffect(() => {
    if (!forceDayBelowMd || typeof window === 'undefined') return
    const mq = window.matchMedia('(max-width: 767px)')
    const apply = () => {
      const narrow = mq.matches
      // Default to Day the first time we cross below md
      if (narrow && !wasNarrow.current) onCalModeChange('day')
      wasNarrow.current = narrow
    }
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [forceDayBelowMd, onCalModeChange])

  const effectiveMode = calMode

  const goToday = () => setAnchor(new Date(today))

  const goPrev = () => {
    setAnchor((a) => {
      if (effectiveMode === 'month') return addMonths(a, -1)
      if (effectiveMode === 'day') return addDays(a, -1)
      return addWeeks(a, -1)
    })
  }

  const goNext = () => {
    setAnchor((a) => {
      if (effectiveMode === 'month') return addMonths(a, 1)
      if (effectiveMode === 'day') return addDays(a, 1)
      return addWeeks(a, 1)
    })
  }

  const weekDays = eachDayOfInterval({
    start: startOfWeek(anchor, { weekStartsOn: WEEK_STARTS_ON }),
    end: endOfWeek(anchor, { weekStartsOn: WEEK_STARTS_ON }),
  })

  const monthStart = startOfMonth(anchor)
  const monthGridStart = startOfWeek(monthStart, {
    weekStartsOn: WEEK_STARTS_ON,
  })
  const monthGridEnd = endOfWeek(endOfMonth(anchor), {
    weekStartsOn: WEEK_STARTS_ON,
  })
  const monthDays = eachDayOfInterval({
    start: monthGridStart,
    end: monthGridEnd,
  })

  const gridH = (HOUR_END - HOUR_START + 1) * HOUR_PX

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous"
            onClick={goPrev}
          >
            <ChevronLeft />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next"
            onClick={goNext}
          >
            <ChevronRight />
          </Button>
          <Button type="button" variant="outline" onClick={goToday}>
            Today
          </Button>
        </div>
        <p className="text-center text-base font-semibold text-foreground sm:flex-1">
          {formatRangeLabel(anchor, effectiveMode)}
        </p>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="outline">
                <CalendarDays />
                {ACTION_CALENDAR_LABEL[effectiveMode]}
                <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[121px]">
              {(Object.keys(ACTION_CALENDAR_LABEL) as ActionCalendarMode[]).map(
                (mode) => (
                  <DropdownMenuItem
                    key={mode}
                    className={cn(effectiveMode === mode && 'bg-accent')}
                    onSelect={() => {
                      onCalModeChange(mode)
                      if (mode === 'day') setAnchor(new Date(today))
                    }}
                  >
                    {ACTION_CALENDAR_LABEL[mode]}
                  </DropdownMenuItem>
                ),
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          {viewSwitcher}
        </div>
      </div>

      {effectiveMode === 'month' ? (
        <div className="overflow-hidden rounded-md border border-border">
          <div className="grid grid-cols-7 border-b border-border">
            {weekDays.map((d) => (
              <div
                key={dayKey(d)}
                className="border-r border-border py-1.5 text-center text-xs font-medium text-muted-foreground last:border-r-0"
              >
                {format(d, 'EEE')}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {monthDays.map((d) => (
              <MonthCell
                key={dayKey(d)}
                day={d}
                month={anchor}
                today={today}
                rows={rows}
                onOpen={onOpenAction}
              />
            ))}
          </div>
        </div>
      ) : null}

      {effectiveMode === 'week' ? (
        <div className="overflow-x-auto rounded-md border border-border">
          <div className="flex min-w-[720px]">
            <div className="flex w-[72px] shrink-0 flex-col border-r border-border">
              <div className="h-[60px] border-b border-border" />
              <div className="relative" style={{ height: gridH }}>
                {HOURS.map((h) => {
                  const label = new Date(2026, 0, 1, h, 0)
                    .toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true,
                    })
                    .toLowerCase()
                  return (
                    <div
                      key={h}
                      className="absolute right-2 left-0 -translate-y-1/2 text-right text-[11px] text-muted-foreground"
                      style={{ top: (h - HOUR_START) * HOUR_PX }}
                    >
                      {label}
                    </div>
                  )
                })}
              </div>
            </div>
            {weekDays.map((d) => (
              <TimedDayColumn
                key={dayKey(d)}
                day={d}
                rows={rows}
                today={today}
                showHeader
                onOpen={onOpenAction}
              />
            ))}
          </div>
        </div>
      ) : null}

      {effectiveMode === 'day' ? (
        <div className="overflow-x-auto rounded-md border border-border">
          <div className="flex min-w-[320px]">
            <div className="flex w-[72px] shrink-0 flex-col border-r border-border">
              <div className="h-[60px] border-b border-border" />
              <div className="relative" style={{ height: gridH }}>
                {HOURS.map((h) => {
                  const label = new Date(2026, 0, 1, h, 0)
                    .toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true,
                    })
                    .toLowerCase()
                  return (
                    <div
                      key={h}
                      className="absolute right-2 left-0 -translate-y-1/2 text-right text-[11px] text-muted-foreground"
                      style={{ top: (h - HOUR_START) * HOUR_PX }}
                    >
                      {label}
                    </div>
                  )
                })}
              </div>
            </div>
            <TimedDayColumn
              day={anchor}
              rows={rows}
              today={today}
              showHeader
              onOpen={onOpenAction}
              wide
            />
          </div>
        </div>
      ) : null}
    </div>
  )
}
