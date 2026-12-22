'use client'

import { AlertCircle, Clock4 } from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

import {
  type ActionPriority,
  type ActionRow,
  type ActionStatus,
} from '../data/actions'

const statusFill: Record<ActionStatus, string> = {
  todo: 'bg-status-todo-foreground text-status-todo-text',
  in_progress:
    'bg-status-inprogress-foreground text-status-inprogress-text',
  complete: 'bg-status-complete-foreground text-status-complete-text',
  cant_do: 'bg-status-incomplete-foreground text-status-incomplete-text',
}

const priorityStroke: Record<ActionPriority, string> = {
  high: 'border-l-priority-high',
  medium: 'border-l-priority-medium',
  low: 'border-l-priority-low',
}

/** Kit table time shape: "2:10 am" */
export function formatActionTime(iso: string) {
  return new Date(iso)
    .toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .toLowerCase()
}

export function CalendarEventChip({
  action,
  density = 'timed',
  onOpen,
  className,
}: {
  action: ActionRow
  /** timed = title + Clock4 time + avatar; month = title + avatar (compact) */
  density?: 'timed' | 'month'
  onOpen: (row: ActionRow) => void
  className?: string
}) {
  const overdue = Boolean(action.dueOverdueLabel)

  return (
    <button
      type="button"
      className={cn(
        'flex w-full items-start gap-1.5 overflow-hidden rounded-md border-l-[3px] px-1.5 py-1 text-left',
        'transition-opacity hover:opacity-90',
        'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--custom-outline)]',
        statusFill[action.status],
        priorityStroke[action.priority],
        density === 'timed' ? 'min-h-[42px]' : 'min-h-6 items-center',
        className,
      )}
      onClick={(e) => {
        e.stopPropagation()
        onOpen(action)
      }}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1">
          {overdue ? (
            <AlertCircle className="size-3.5 shrink-0" aria-hidden />
          ) : null}
          <span className="truncate text-xs font-medium leading-4">
            {action.title}
          </span>
        </div>
        {density === 'timed' ? (
          <span className="mt-0.5 flex items-center gap-1 text-[11px] leading-4 opacity-90">
            <Clock4 className="size-3.5 shrink-0" aria-hidden />
            <span className="truncate">{formatActionTime(action.dueAt)}</span>
          </span>
        ) : null}
      </div>
      <Avatar className="size-4 shrink-0">
        <AvatarFallback className="text-[8px]">
          {action.assignee.initials}
        </AvatarFallback>
      </Avatar>
    </button>
  )
}
