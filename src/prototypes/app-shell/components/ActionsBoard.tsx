'use client'

import { AlertCircle, CalendarDays, RefreshCw } from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'

import {
  ACTION_STATUS_LABEL,
  type ActionRow,
  type ActionStatus,
} from '../data/actions'
import { ActionPriorityCell } from './ActionPriorityCell'
import { ActionStatusBadge } from './ActionStatusBadge'

const BOARD_COLUMNS: ActionStatus[] = [
  'todo',
  'in_progress',
  'complete',
  'cant_do',
]

function formatBoardDue(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function ActionBoardCard({
  action,
  onOpen,
}: {
  action: ActionRow
  onOpen: (row: ActionRow) => void
}) {
  const overdue = Boolean(action.dueOverdueLabel)
  const repeats = action.repeats !== 'Does not repeat'

  return (
    <Card
      role="button"
      tabIndex={0}
      className={cn(
        'cursor-pointer gap-3 rounded-lg py-3 shadow-none transition-colors',
        'hover:bg-muted/40 focus-visible:bg-muted/50 focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--custom-outline)]',
      )}
      onClick={() => onOpen(action)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(action)
        }
      }}
    >
      <CardHeader className="gap-0 px-3 py-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <ActionStatusBadge status={action.status} />
            <ActionPriorityCell priority={action.priority} />
          </div>
          <Badge variant="secondary" className="font-normal shrink-0">
            {action.id}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="px-3 py-0">
        <CardTitle className="line-clamp-2 text-sm font-semibold leading-5">
          {action.title}
        </CardTitle>
      </CardContent>
      <CardFooter className="justify-between gap-2 px-3 py-0">
        <span
          className={cn(
            'inline-flex min-w-0 items-center gap-1 text-xs',
            overdue ? 'text-destructive' : 'text-muted-foreground',
          )}
        >
          {overdue ? (
            <AlertCircle className="size-4 shrink-0" aria-hidden />
          ) : repeats ? (
            <RefreshCw className="size-4 shrink-0" aria-hidden />
          ) : (
            <CalendarDays className="size-4 shrink-0" aria-hidden />
          )}
          <span className="truncate">
            {overdue ? action.dueOverdueLabel : formatBoardDue(action.dueAt)}
          </span>
        </span>
        <Avatar className="size-6 shrink-0">
          <AvatarFallback className="text-[10px]">
            {action.assignee.initials}
          </AvatarFallback>
        </Avatar>
      </CardFooter>
    </Card>
  )
}

export function ActionsBoard({
  rows,
  onOpenAction,
}: {
  rows: ActionRow[]
  onOpenAction: (row: ActionRow) => void
}) {
  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex min-w-[640px] gap-3 md:min-w-0 md:grid md:grid-cols-4">
        {BOARD_COLUMNS.map((status) => {
          const items = rows.filter((r) => r.status === status)
          return (
            <section
              key={status}
              className="flex w-[232px] shrink-0 flex-col gap-3 rounded-xl bg-muted/40 p-3 md:w-auto"
              aria-label={ACTION_STATUS_LABEL[status]}
            >
              <h2 className="px-0.5 text-sm font-medium text-foreground">
                {ACTION_STATUS_LABEL[status]}
              </h2>
              <div className="flex flex-col gap-2">
                {items.map((action) => (
                  <ActionBoardCard
                    key={action.id}
                    action={action}
                    onOpen={onOpenAction}
                  />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
