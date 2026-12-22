import { useEffect, useMemo, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'

import {
  QUIZ_DURATION_SECONDS,
  QUIZ_WARNING_SECONDS,
  type Course,
} from '../state/types'
import { QuizResultBadge } from './StatusBadge'

type QuizViewProps = {
  course: Course
  onBack: () => void
  onWarning: (secondsLeft: number) => void
  onExpired: () => void
  onSubmitted: (score: number, total: number) => void
}

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export function QuizView({
  course,
  onBack,
  onWarning,
  onExpired,
  onSubmitted,
}: QuizViewProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [remaining, setRemaining] = useState(QUIZ_DURATION_SECONDS)
  const [submitted, setSubmitted] = useState(false)
  const warnedRef = useRef<number[]>([])
  const expiredRef = useRef(false)

  useEffect(() => {
    setAnswers({})
    setRemaining(QUIZ_DURATION_SECONDS)
    setSubmitted(false)
    warnedRef.current = []
    expiredRef.current = false
  }, [course.id])

  useEffect(() => {
    if (submitted) return
    const timer = window.setInterval(() => {
      setRemaining((value) => Math.max(value - 1, 0))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [submitted, course.id])

  useEffect(() => {
    if (submitted) return
    if (
      (QUIZ_WARNING_SECONDS as readonly number[]).includes(remaining) &&
      !warnedRef.current.includes(remaining)
    ) {
      warnedRef.current = [...warnedRef.current, remaining]
      onWarning(remaining)
    }
    if (remaining === 0 && !expiredRef.current) {
      expiredRef.current = true
      setSubmitted(true)
      onExpired()
    }
  }, [remaining, submitted, onWarning, onExpired])

  const score = useMemo(() => {
    return course.quiz.filter(
      (question) => answers[question.id] === question.correctOptionId,
    ).length
  }, [answers, course.quiz])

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
        <h1 className="otp-wrap text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {course.title} quiz
        </h1>
        <p className="text-base text-foreground">
          Time remaining:{' '}
          <span className="font-semibold">{formatTime(remaining)}</span>
        </p>
        <p className="text-sm text-foreground">
          Timer warnings appear as visual banners at 60 seconds and 15 seconds.
        </p>
      </div>

      <form
        className="flex flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault()
          if (submitted) return
          setSubmitted(true)
          onSubmitted(score, course.quiz.length)
        }}
      >
        {course.quiz.map((question, index) => {
          const selected = answers[question.id]
          const result = !submitted
            ? null
            : !selected
              ? 'unanswered'
              : selected === question.correctOptionId
                ? 'correct'
                : 'incorrect'

          return (
            <fieldset
              key={question.id}
              className="flex flex-col gap-3 rounded-lg border border-border p-4"
              disabled={submitted}
            >
              <legend className="otp-wrap px-1 text-base font-semibold text-foreground">
                Question {index + 1}. {question.prompt}
              </legend>
              {result ? <QuizResultBadge result={result} /> : null}
              <div className="flex flex-col gap-2">
                {question.options.map((option) => {
                  const inputId = `${question.id}-${option.id}`
                  return (
                    <label
                      key={option.id}
                      htmlFor={inputId}
                      className="flex cursor-pointer items-start gap-3 rounded-md border border-border p-3 text-sm text-foreground"
                    >
                      <input
                        id={inputId}
                        type="radio"
                        name={question.id}
                        value={option.id}
                        checked={selected === option.id}
                        onChange={() =>
                          setAnswers((current) => ({
                            ...current,
                            [question.id]: option.id,
                          }))
                        }
                        className="mt-1 size-4 accent-primary"
                      />
                      <span className="otp-wrap">{option.label}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          )
        })}

        {submitted ? (
          <p className="text-base font-medium text-foreground">
            Score: {score} of {course.quiz.length} correct
          </p>
        ) : (
          <Button type="submit" className="h-auto min-h-9 w-full whitespace-normal sm:w-auto">
            Submit quiz
          </Button>
        )}
      </form>
    </div>
  )
}
