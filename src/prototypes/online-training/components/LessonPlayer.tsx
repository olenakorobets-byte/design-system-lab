import { useEffect, useMemo, useState } from 'react'
import { Pause, Play } from 'lucide-react'

import { Button } from '@/components/ui/button'

import type { AccessibilityPreferences, Course, Lesson } from '../state/types'

type LessonPlayerProps = {
  course: Course
  lesson: Lesson
  preferences: AccessibilityPreferences
  completed: boolean
  onBack: () => void
  onComplete: () => void
}

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.floor(totalSeconds % 60)
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export function LessonPlayer({
  course,
  lesson,
  preferences,
  completed,
  onBack,
  onComplete,
}: LessonPlayerProps) {
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)

  useEffect(() => {
    setPlaying(false)
    setCurrentTime(0)
  }, [lesson.id])

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setCurrentTime((time) => {
        if (time + 1 >= lesson.durationSeconds) {
          setPlaying(false)
          return lesson.durationSeconds
        }
        return time + 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [playing, lesson.durationSeconds])

  const activeCue = useMemo(() => {
    return (
      lesson.cues.find(
        (cue) => currentTime >= cue.start && currentTime < cue.end,
      ) ?? lesson.cues[lesson.cues.length - 1]
    )
  }, [currentTime, lesson.cues])

  return (
    <div className="flex flex-col gap-6">
      <Button
        type="button"
        variant="outline"
        className="h-auto min-h-9 w-fit whitespace-normal"
        onClick={onBack}
      >
        Back to course
      </Button>

      <div className="flex flex-col gap-2">
        <p className="text-sm text-foreground">{course.title}</p>
        <h1 className="otp-wrap text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {lesson.title}
        </h1>
        <p className="otp-wrap text-base text-foreground">{lesson.summary}</p>
      </div>

      <section aria-labelledby="player-heading" className="flex flex-col gap-3">
        <h2 id="player-heading" className="text-xl font-semibold text-foreground">
          Lesson player
        </h2>
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <img
            src={course.thumbnailSrc}
            alt={`${lesson.title} lesson poster for ${course.title}`}
            className="aspect-video w-full object-cover"
          />
          {preferences.captionsAndTranscript ? (
            <p
              className="otp-wrap border-t border-border bg-background px-4 py-3 text-base font-medium text-foreground"
              aria-live="polite"
            >
              {activeCue?.caption}
            </p>
          ) : (
            <p className="border-t border-border px-4 py-3 text-sm text-foreground">
              Captions are off. Turn on Captions and transcript to read along.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            className="h-auto min-h-9 whitespace-normal"
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            {playing ? 'Pause lesson' : 'Play lesson'}
          </Button>
          <p className="text-sm text-foreground">
            Time {formatTime(currentTime)} of {formatTime(lesson.durationSeconds)}
          </p>
        </div>
      </section>

      {preferences.audioDescription ? (
        <section
          aria-labelledby="ad-heading"
          className="rounded-lg border border-border p-4"
        >
          <h2 id="ad-heading" className="text-lg font-semibold text-foreground">
            Audio description
          </h2>
          <p className="otp-wrap mt-2 text-sm text-foreground">
            {activeCue?.audioDescription}
          </p>
        </section>
      ) : null}

      {preferences.captionsAndTranscript ? (
        <section aria-labelledby="transcript-heading" className="flex flex-col gap-3">
          <h2 id="transcript-heading" className="text-lg font-semibold text-foreground">
            Transcript
          </h2>
          <ol className="flex flex-col gap-2">
            {lesson.cues.map((cue) => {
              const active = cue.id === activeCue?.id
              return (
                <li key={cue.id}>
                  <button
                    type="button"
                    className={`otp-wrap w-full rounded-md border px-3 py-3 text-left text-sm outline-none focus-visible:shadow-[0_0_0_3px_var(--custom-outline)] ${
                      active
                        ? 'border-primary bg-secondary text-secondary-foreground'
                        : 'border-border bg-background text-foreground'
                    }`}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => {
                      setCurrentTime(cue.start)
                      setPlaying(true)
                    }}
                  >
                    <span className="font-medium">{formatTime(cue.start)}</span>
                    <span className="mt-1 block">{cue.caption}</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </section>
      ) : null}

      <Button
        type="button"
        className="h-auto min-h-9 w-full whitespace-normal sm:w-auto"
        onClick={onComplete}
      >
        {completed ? 'Lesson completed' : 'Mark lesson complete'}
      </Button>
    </div>
  )
}
