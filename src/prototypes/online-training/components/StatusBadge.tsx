import {
  CheckCircle2,
  CircleDashed,
  Clock3,
  ShieldAlert,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'

import type { CourseStatus } from '../state/types'

const STATUS_COPY: Record<
  CourseStatus,
  { label: string; variant: 'secondary' | 'outline' | 'verified' }
> = {
  'not-started': { label: 'Not started', variant: 'outline' },
  'in-progress': { label: 'In progress', variant: 'secondary' },
  completed: { label: 'Completed', variant: 'verified' },
}

export function StatusBadge({ status }: { status: CourseStatus }) {
  const copy = STATUS_COPY[status]
  const Icon =
    status === 'completed'
      ? CheckCircle2
      : status === 'in-progress'
        ? Clock3
        : CircleDashed

  return (
    <Badge variant={copy.variant} className="max-w-full whitespace-normal">
      <Icon aria-hidden="true" />
      <span>{copy.label}</span>
    </Badge>
  )
}

export function RequiredBadge() {
  return (
    <Badge variant="outline" className="max-w-full whitespace-normal">
      <ShieldAlert aria-hidden="true" />
      <span>Required</span>
    </Badge>
  )
}

export function QuizResultBadge({
  result,
}: {
  result: 'correct' | 'incorrect' | 'unanswered'
}) {
  if (result === 'correct') {
    return (
      <Badge variant="verified" className="max-w-full whitespace-normal">
        <CheckCircle2 aria-hidden="true" />
        <span>Correct</span>
      </Badge>
    )
  }

  if (result === 'incorrect') {
    return (
      <Badge variant="destructive" className="max-w-full whitespace-normal">
        <ShieldAlert aria-hidden="true" />
        <span>Incorrect</span>
      </Badge>
    )
  }

  return (
    <Badge variant="outline" className="max-w-full whitespace-normal">
      <CircleDashed aria-hidden="true" />
      <span>Unanswered</span>
    </Badge>
  )
}
