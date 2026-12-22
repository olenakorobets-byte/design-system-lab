import { AlertCircle, CheckCircle2, Info, TriangleAlert } from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'

import type { VisualAlert } from '../state/types'

type VisualAlertRegionProps = {
  alerts: VisualAlert[]
  liveMessage: string
  assertiveMessage: string
  onDismiss: (id: string) => void
}

function toneIcon(tone: VisualAlert['tone']) {
  if (tone === 'success') return CheckCircle2
  if (tone === 'warning') return TriangleAlert
  if (tone === 'error') return AlertCircle
  return Info
}

export function VisualAlertRegion({
  alerts,
  liveMessage,
  assertiveMessage,
  onDismiss,
}: VisualAlertRegionProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>
      <div className="sr-only" role="alert" aria-live="assertive" aria-atomic="true">
        {assertiveMessage}
      </div>

      {alerts.map((alert) => {
        const Icon = toneIcon(alert.tone)
        return (
          <Alert
            key={alert.id}
            variant={alert.tone === 'error' ? 'destructive' : 'default'}
            className="items-start"
          >
            <Icon aria-hidden="true" />
            <AlertTitle className="line-clamp-none whitespace-normal">
              {alert.title}
            </AlertTitle>
            <AlertDescription className="text-foreground">
              <p className="otp-wrap">{alert.message}</p>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="mt-2 h-auto min-h-8 whitespace-normal"
                onClick={() => onDismiss(alert.id)}
              >
                Dismiss {alert.title}
              </Button>
            </AlertDescription>
          </Alert>
        )
      })}
    </div>
  )
}
