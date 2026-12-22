import { Button } from '@/components/ui/button'

import type { Course, CourseStatus } from '../state/types'
import { ProgressMeter } from './ProgressMeter'
import { RequiredBadge, StatusBadge } from './StatusBadge'

type CourseViewProps = {
  course: Course
  status: CourseStatus
  progress: number
  completedLessonIds: string[]
  onBack: () => void
  onOpenLesson: (lessonId: string) => void
  onOpenQuiz: () => void
}

export function CourseView({
  course,
  status,
  progress,
  completedLessonIds,
  onBack,
  onOpenLesson,
  onOpenQuiz,
}: CourseViewProps) {
  return (
    <div className="flex flex-col gap-6">
      <Button
        type="button"
        variant="outline"
        className="h-auto min-h-9 w-fit whitespace-normal"
        onClick={onBack}
      >
        Back to catalog
      </Button>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={status} />
          {course.required ? <RequiredBadge /> : null}
        </div>
        <h1 className="otp-wrap text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {course.title}
        </h1>
        <p className="otp-wrap text-base text-foreground">{course.summary}</p>
      </div>

      <img
        src={course.thumbnailSrc}
        alt={course.thumbnailAlt}
        className="aspect-video w-full max-w-3xl rounded-md border border-border object-cover"
      />

      <ProgressMeter label={`${course.title} progress`} value={progress} />

      <section aria-labelledby="lessons-heading" className="flex flex-col gap-3">
        <h2 id="lessons-heading" className="text-xl font-semibold text-foreground">
          Lessons
        </h2>
        <ol className="flex flex-col gap-3">
          {course.lessons.map((lesson, index) => {
            const complete = completedLessonIds.includes(lesson.id)
            return (
              <li
                key={lesson.id}
                className="flex flex-col gap-3 rounded-lg border border-border p-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={complete ? 'completed' : 'not-started'} />
                  <p className="text-sm text-foreground">{lesson.durationLabel}</p>
                </div>
                <h3 className="otp-wrap text-lg font-semibold text-foreground">
                  {index + 1}. {lesson.title}
                </h3>
                <p className="otp-wrap text-sm text-foreground">{lesson.summary}</p>
                <Button
                  type="button"
                  className="h-auto min-h-9 w-full whitespace-normal sm:w-auto"
                  onClick={() => onOpenLesson(lesson.id)}
                >
                  {complete ? 'Review lesson' : 'Open lesson'}
                </Button>
              </li>
            )
          })}
        </ol>
      </section>

      <section aria-labelledby="quiz-heading" className="flex flex-col gap-3">
        <h2 id="quiz-heading" className="text-xl font-semibold text-foreground">
          Course quiz
        </h2>
        <p className="text-sm text-foreground">
          The quiz is timed. Warnings appear as on-screen banners and do not rely
          on sound.
        </p>
        <Button
          type="button"
          className="h-auto min-h-9 w-full whitespace-normal sm:w-auto"
          onClick={onOpenQuiz}
        >
          Start quiz
        </Button>
      </section>
    </div>
  )
}
