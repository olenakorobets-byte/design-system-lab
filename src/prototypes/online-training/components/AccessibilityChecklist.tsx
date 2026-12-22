import { CheckCircle2, CircleDashed } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

import type { AccessibilityPreferences } from '../state/types'

type ChecklistItem = {
  id: string
  title: string
  wcag: string
  why: string
  active: boolean
  activeLabel: string
  inactiveLabel: string
}

type AccessibilityChecklistProps = {
  preferences: AccessibilityPreferences
  visualAlertsReady: boolean
  structureReady: boolean
  onOpenLesson: () => void
  onOpenQuiz: () => void
}

export function AccessibilityChecklist({
  preferences,
  visualAlertsReady,
  structureReady,
  onOpenLesson,
  onOpenQuiz,
}: AccessibilityChecklistProps) {
  const items: ChecklistItem[] = [
    {
      id: 'contrast',
      title: 'High-Contrast mode',
      wcag: '1.4.3 Contrast (Minimum), 1.4.11 Non-text Contrast',
      why: 'Learners need to read lesson text, see control boundaries, and find keyboard focus during long study sessions, including on shared or bright screens.',
      active: preferences.highContrast,
      activeLabel: 'Active',
      inactiveLabel: 'Available',
    },
    {
      id: 'text-size',
      title: 'Text size and reflow',
      wcag: '1.4.4 Resize Text, 1.4.10 Reflow',
      why: 'Course catalogs, transcripts, and quizzes must remain usable when text is enlarged, without clipping or forcing horizontal scroll.',
      active: preferences.textScale > 100,
      activeLabel: `${preferences.textScale}% active`,
      inactiveLabel: '100% default, switcher available',
    },
    {
      id: 'captions',
      title: 'Captions and transcript',
      wcag: '1.2.2 Captions, 1.2.3 Audio Description or Media Alternative',
      why: 'Lesson videos carry procedures and instructions. Captions and a clickable transcript let deaf and hard-of-hearing learners follow the same content.',
      active: preferences.captionsAndTranscript,
      activeLabel: 'On by default',
      inactiveLabel: 'Turned off',
    },
    {
      id: 'audio-description',
      title: 'Audio description',
      wcag: '1.2.5 Audio Description',
      why: 'Safety and process lessons often show actions that are not spoken. Audio description text covers those visual steps for learners who cannot see the stage.',
      active: preferences.audioDescription,
      activeLabel: 'Active',
      inactiveLabel: 'Off by default',
    },
    {
      id: 'visual-alerts',
      title: 'Visual alerts for quiz and timer feedback',
      wcag: '1.3.3 Sensory Characteristics, 1.4.2 Audio Control',
      why: 'A timed quiz cannot depend on a beep. Warnings and results must appear as banners and live-region messages.',
      active: visualAlertsReady,
      activeLabel: 'Pass',
      inactiveLabel: 'Needs review',
    },
    {
      id: 'structure',
      title: 'Text alternatives, structure, and color plus label',
      wcag: '1.1.1 Non-text Content, 1.3.1 Info and Relationships, 1.4.1 Use of Color',
      why: 'Status, progress, and quiz results must stay understandable without color alone. Images, headings, and filters also need names a screen reader can announce.',
      active: structureReady,
      activeLabel: 'Pass',
      inactiveLabel: 'Needs review',
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Accessibility (WCAG Perceivable)
        </h1>
        <p className="otp-wrap text-base text-foreground">
          This checklist tracks the Vision and Hearing upgrades in the Online
          Training Platform prototype. Each item explains why it matters for
          online learning and shows the current live state.
        </p>
      </div>

      <ol className="flex flex-col gap-4">
        {items.map((item, index) => {
          const Icon = item.active ? CheckCircle2 : CircleDashed
          return (
            <li
              key={item.id}
              className="flex flex-col gap-3 rounded-lg border border-border p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="otp-wrap text-lg font-semibold text-foreground">
                  {index + 1}. {item.title}
                </h2>
                <Badge
                  variant={item.active ? 'verified' : 'outline'}
                  className="max-w-full whitespace-normal"
                >
                  <Icon aria-hidden="true" />
                  <span>{item.active ? item.activeLabel : item.inactiveLabel}</span>
                </Badge>
              </div>
              <p className="text-sm font-medium text-foreground">{item.wcag}</p>
              <p className="otp-wrap text-sm text-foreground">{item.why}</p>
            </li>
          )
        })}
      </ol>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button
          type="button"
          className="h-auto min-h-9 whitespace-normal"
          onClick={onOpenLesson}
        >
          Open lesson player
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-auto min-h-9 whitespace-normal"
          onClick={onOpenQuiz}
        >
          Open timed quiz
        </Button>
      </div>
    </div>
  )
}
