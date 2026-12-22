import { useId, useState } from 'react'
import { Captions, Contrast, Ear, Type } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

import {
  TEXT_SCALES,
  type AccessibilityPreferences,
  type TextScale,
} from '../state/types'

type AccessibilityControlsProps = {
  preferences: AccessibilityPreferences
  onChange: (next: AccessibilityPreferences) => void
  onPreviewAlert: () => void
  showMediaControls: boolean
}

function ControlsForm({
  preferences,
  onChange,
  onPreviewAlert,
  showMediaControls,
  idPrefix,
}: AccessibilityControlsProps & { idPrefix: string }) {
  return (
    <div className="flex flex-col gap-4">
      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm font-medium text-foreground">Display</legend>
        <Button
          type="button"
          variant={preferences.highContrast ? 'default' : 'outline'}
          aria-pressed={preferences.highContrast}
          className="h-auto min-h-9 w-full justify-start whitespace-normal"
          onClick={() =>
            onChange({ ...preferences, highContrast: !preferences.highContrast })
          }
        >
          <Contrast aria-hidden="true" />
          High-Contrast mode {preferences.highContrast ? 'on' : 'off'}
        </Button>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm font-medium text-foreground">Text size</legend>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Text size">
          {TEXT_SCALES.map((scale) => (
            <Button
              key={scale}
              type="button"
              size="sm"
              variant={preferences.textScale === scale ? 'default' : 'outline'}
              aria-pressed={preferences.textScale === scale}
              className="h-auto min-h-8 whitespace-normal"
              onClick={() =>
                onChange({ ...preferences, textScale: scale as TextScale })
              }
            >
              <Type aria-hidden="true" />
              {scale}%
            </Button>
          ))}
        </div>
      </fieldset>

      {showMediaControls ? (
        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium text-foreground">
            Lesson media
          </legend>
          <Button
            type="button"
            variant={preferences.captionsAndTranscript ? 'default' : 'outline'}
            aria-pressed={preferences.captionsAndTranscript}
            className="h-auto min-h-9 w-full justify-start whitespace-normal"
            onClick={() =>
              onChange({
                ...preferences,
                captionsAndTranscript: !preferences.captionsAndTranscript,
              })
            }
          >
            <Captions aria-hidden="true" />
            Captions and transcript{' '}
            {preferences.captionsAndTranscript ? 'on' : 'off'}
          </Button>
          <Button
            type="button"
            variant={preferences.audioDescription ? 'default' : 'outline'}
            aria-pressed={preferences.audioDescription}
            className="h-auto min-h-9 w-full justify-start whitespace-normal"
            onClick={() =>
              onChange({
                ...preferences,
                audioDescription: !preferences.audioDescription,
              })
            }
          >
            <Ear aria-hidden="true" />
            Audio description {preferences.audioDescription ? 'on' : 'off'}
          </Button>
        </fieldset>
      ) : (
        <p className="text-sm text-foreground">
          Open a lesson to use captions, transcript, and audio description.
        </p>
      )}

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-foreground" id={`${idPrefix}-alerts`}>
          Visual alerts
        </p>
        <Button
          type="button"
          variant="outline"
          className="h-auto min-h-9 w-full justify-start whitespace-normal"
          aria-describedby={`${idPrefix}-alerts`}
          onClick={onPreviewAlert}
        >
          Preview visual alert
        </Button>
      </div>
    </div>
  )
}

export function AccessibilityControls(props: AccessibilityControlsProps) {
  const [open, setOpen] = useState(false)
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className="rounded-lg border border-border bg-card p-4 text-card-foreground"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 id={titleId} className="text-base font-semibold text-foreground">
          Accessibility controls
        </h2>
        <Button
          type="button"
          variant="outline"
          className="h-auto min-h-9 whitespace-normal lg:hidden"
          onClick={() => setOpen(true)}
        >
          Open controls
        </Button>
      </div>

      <div className="hidden lg:block">
        <ControlsForm {...props} idPrefix="desktop-a11y" />
      </div>

      <p className="text-sm text-foreground lg:hidden">
        High-Contrast, text size, captions, and visual alerts are available in
        the controls drawer.
      </p>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Accessibility controls</DialogTitle>
            <DialogDescription>
              Adjust contrast, text size, captions, audio description, and visual
              alerts for this training prototype.
            </DialogDescription>
          </DialogHeader>
          <ControlsForm {...props} idPrefix="drawer-a11y" />
        </DialogContent>
      </Dialog>
    </section>
  )
}
