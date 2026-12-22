import { useCallback, useEffect, useMemo, useState } from 'react'

import { Button } from '@/components/ui/button'

import { COURSES, getCourseById, getLesson, LEARNER_NAME } from '../mocks/courses'
import type { TrainingScenario } from '../mocks/scenarios'
import {
  applyPreferencesToDocument,
  clearPreferencesFromDocument,
  readPreferences,
  writePreferences,
} from '../state/preferences'
import { parseTrainingRoute, trainingPath } from '../state/routes'
import type {
  AccessibilityPreferences,
  CourseFilter,
  CourseStatus,
  TrainingRoute,
  VisualAlert,
} from '../state/types'
import { AccessibilityChecklist } from './AccessibilityChecklist'
import { AccessibilityControls } from './AccessibilityControls'
import { CatalogView } from './CatalogView'
import { CourseView } from './CourseView'
import { LessonPlayer } from './LessonPlayer'
import { QuizView } from './QuizView'
import { VisualAlertRegion } from './VisualAlertRegion'

type OnlineTrainingAppProps = {
  pathname: string
  scenario: TrainingScenario
  onNavigate: (path: string) => void
  onBackToHub: () => void
}

const INITIAL_STATUS: Record<string, CourseStatus> = {
  'workplace-safety': 'in-progress',
  'inclusive-communication': 'not-started',
  'data-handling': 'completed',
}

const INITIAL_COMPLETED_LESSONS: Record<string, string[]> = {
  'workplace-safety': [],
  'inclusive-communication': [],
  'data-handling': ['share-safely'],
}

const INITIAL_QUIZ_PASSED: Record<string, boolean> = {
  'workplace-safety': false,
  'inclusive-communication': false,
  'data-handling': true,
}

function courseProgress(
  courseId: string,
  completedLessons: Record<string, string[]>,
  quizPassed: Record<string, boolean>,
) {
  const course = getCourseById(courseId)
  if (!course) return 0
  const total = course.lessons.length + 1
  const done =
    (completedLessons[courseId]?.length ?? 0) + (quizPassed[courseId] ? 1 : 0)
  return Math.round((done / total) * 100)
}

function deriveStatus(
  courseId: string,
  completedLessons: Record<string, string[]>,
  quizPassed: Record<string, boolean>,
  started: Record<string, boolean>,
): CourseStatus {
  const course = getCourseById(courseId)
  if (!course) return 'not-started'
  const lessonsDone = completedLessons[courseId]?.length ?? 0
  if (lessonsDone === course.lessons.length && quizPassed[courseId]) {
    return 'completed'
  }
  if (started[courseId] || lessonsDone > 0 || quizPassed[courseId]) {
    return 'in-progress'
  }
  return INITIAL_STATUS[courseId] ?? 'not-started'
}

export function OnlineTrainingApp({
  pathname,
  scenario,
  onNavigate,
  onBackToHub,
}: OnlineTrainingAppProps) {
  const route = parseTrainingRoute(pathname)
  const [preferences, setPreferences] = useState<AccessibilityPreferences>(
    readPreferences,
  )
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<CourseFilter>('all')
  const [completedLessons, setCompletedLessons] = useState(
    INITIAL_COMPLETED_LESSONS,
  )
  const [quizPassed, setQuizPassed] = useState(INITIAL_QUIZ_PASSED)
  const [started, setStarted] = useState<Record<string, boolean>>({
    'workplace-safety': true,
    'data-handling': true,
  })
  const [alerts, setAlerts] = useState<VisualAlert[]>([])
  const [liveMessage, setLiveMessage] = useState('')
  const [assertiveMessage, setAssertiveMessage] = useState('')
  const [loading, setLoading] = useState(scenario.loading)

  useEffect(() => {
    applyPreferencesToDocument(preferences)
    writePreferences(preferences)
    return () => clearPreferencesFromDocument()
  }, [preferences])

  useEffect(() => {
    setLoading(scenario.loading)
    if (!scenario.loading) return
    const timer = window.setTimeout(() => setLoading(false), 900)
    return () => window.clearTimeout(timer)
  }, [scenario.loading, scenario.id])

  const pushAlert = useCallback((alert: Omit<VisualAlert, 'id'>, assertive = false) => {
    const next = { ...alert, id: `${Date.now()}-${alert.title}` }
    setAlerts((current) => [next, ...current].slice(0, 3))
    if (assertive) {
      setAssertiveMessage(`${alert.title}. ${alert.message}`)
    } else {
      setLiveMessage(`${alert.title}. ${alert.message}`)
    }
  }, [])

  const navigateRoute = (next: TrainingRoute) => {
    onNavigate(trainingPath(next, scenario.id))
  }

  const statusByCourse = useMemo(() => {
    return Object.fromEntries(
      COURSES.map((course) => [
        course.id,
        deriveStatus(course.id, completedLessons, quizPassed, started),
      ]),
    ) as Record<string, CourseStatus>
  }, [completedLessons, quizPassed, started])

  const progressByCourse = useMemo(() => {
    return Object.fromEntries(
      COURSES.map((course) => [
        course.id,
        courseProgress(course.id, completedLessons, quizPassed),
      ]),
    ) as Record<string, number>
  }, [completedLessons, quizPassed])

  const visibleCourses = useMemo(() => {
    if (scenario.emptyCatalog) return []
    return COURSES.filter((course) => {
      const haystack = `${course.title} ${course.summary} ${course.category}`.toLowerCase()
      const matchesQuery = haystack.includes(query.trim().toLowerCase())
      const status = statusByCourse[course.id]
      const matchesFilter =
        filter === 'all' ||
        (filter === 'required' && course.required) ||
        filter === status
      return matchesQuery && matchesFilter
    })
  }, [filter, query, scenario.emptyCatalog, statusByCourse])

  const course = route.courseId ? getCourseById(route.courseId) : undefined
  const lessonPair =
    route.courseId && route.lessonId
      ? getLesson(route.courseId, route.lessonId)
      : undefined

  const missingResource =
    (route.view === 'course' || route.view === 'quiz') && !course
      ? true
      : route.view === 'lesson' && !lessonPair

  return (
    <div className="otp-app bg-background text-foreground">
      <a
        href="#training-main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:shadow-[0_0_0_3px_var(--custom-outline)]"
      >
        Skip to training content
      </a>

      <header className="border-b border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-auto min-h-9 whitespace-normal"
              onClick={onBackToHub}
            >
              Back to hub
            </Button>
            <p className="text-sm text-foreground">Online Training Platform</p>
          </div>
          <nav aria-label="Training" className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant={route.view === 'catalog' ? 'default' : 'outline'}
              className="h-auto min-h-9 whitespace-normal"
              onClick={() => navigateRoute({ view: 'catalog' })}
            >
              Catalog
            </Button>
            <Button
              type="button"
              variant={route.view === 'accessibility' ? 'default' : 'outline'}
              className="h-auto min-h-9 whitespace-normal"
              onClick={() => navigateRoute({ view: 'accessibility' })}
            >
              Accessibility (WCAG Perceivable)
            </Button>
          </nav>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_20rem] sm:px-8">
        <main id="training-main" className="flex min-w-0 flex-col gap-6">
          <VisualAlertRegion
            alerts={alerts}
            liveMessage={liveMessage}
            assertiveMessage={assertiveMessage}
            onDismiss={(id) =>
              setAlerts((current) => current.filter((alert) => alert.id !== id))
            }
          />

          {missingResource ? (
            <div className="flex flex-col gap-3">
              <h1 className="text-2xl font-semibold text-foreground">
                Course not found
              </h1>
              <p className="text-sm text-foreground">
                That course or lesson is not in this prototype catalog.
              </p>
              <Button
                type="button"
                className="h-auto min-h-9 w-fit whitespace-normal"
                onClick={() => navigateRoute({ view: 'catalog' })}
              >
                Return to catalog
              </Button>
            </div>
          ) : null}

          {!missingResource && route.view === 'catalog' ? (
            <CatalogView
              learnerName={LEARNER_NAME}
              courses={visibleCourses}
              loading={loading}
              query={query}
              filter={filter}
              statusByCourse={statusByCourse}
              progressByCourse={progressByCourse}
              onQueryChange={setQuery}
              onFilterChange={setFilter}
              onOpenCourse={(courseId) => {
                setStarted((current) => ({ ...current, [courseId]: true }))
                navigateRoute({ view: 'course', courseId })
              }}
            />
          ) : null}

          {!missingResource && route.view === 'course' && course ? (
            <CourseView
              course={course}
              status={statusByCourse[course.id]}
              progress={progressByCourse[course.id]}
              completedLessonIds={completedLessons[course.id] ?? []}
              onBack={() => navigateRoute({ view: 'catalog' })}
              onOpenLesson={(lessonId) =>
                navigateRoute({ view: 'lesson', courseId: course.id, lessonId })
              }
              onOpenQuiz={() =>
                navigateRoute({ view: 'quiz', courseId: course.id })
              }
            />
          ) : null}

          {!missingResource && route.view === 'lesson' && lessonPair ? (
            <LessonPlayer
              course={lessonPair.course}
              lesson={lessonPair.lesson}
              preferences={preferences}
              completed={(completedLessons[lessonPair.course.id] ?? []).includes(
                lessonPair.lesson.id,
              )}
              onBack={() =>
                navigateRoute({ view: 'course', courseId: lessonPair.course.id })
              }
              onComplete={() => {
                setCompletedLessons((current) => {
                  const existing = current[lessonPair.course.id] ?? []
                  if (existing.includes(lessonPair.lesson.id)) return current
                  return {
                    ...current,
                    [lessonPair.course.id]: [...existing, lessonPair.lesson.id],
                  }
                })
                pushAlert({
                  tone: 'success',
                  title: 'Lesson completed',
                  message: `${lessonPair.lesson.title} is marked complete.`,
                })
              }}
            />
          ) : null}

          {!missingResource && route.view === 'quiz' && course ? (
            <QuizView
              course={course}
              onBack={() => navigateRoute({ view: 'course', courseId: course.id })}
              onWarning={(secondsLeft) =>
                pushAlert(
                  {
                    tone: 'warning',
                    title: 'Quiz timer warning',
                    message: `${secondsLeft} seconds remain in the quiz.`,
                  },
                  true,
                )
              }
              onExpired={() =>
                pushAlert(
                  {
                    tone: 'error',
                    title: 'Quiz time expired',
                    message:
                      'The timer reached zero. Review your answers on this page.',
                  },
                  true,
                )
              }
              onSubmitted={(score, total) => {
                const passed = score === total
                if (passed) {
                  setQuizPassed((current) => ({ ...current, [course.id]: true }))
                }
                pushAlert({
                  tone: passed ? 'success' : 'warning',
                  title: 'Quiz submitted',
                  message: `You scored ${score} of ${total}. Results are shown with text labels.`,
                })
              }}
            />
          ) : null}

          {!missingResource && route.view === 'accessibility' ? (
            <AccessibilityChecklist
              preferences={preferences}
              visualAlertsReady
              structureReady
              onOpenLesson={() =>
                navigateRoute({
                  view: 'lesson',
                  courseId: 'workplace-safety',
                  lessonId: 'hazard-spotting',
                })
              }
              onOpenQuiz={() =>
                navigateRoute({ view: 'quiz', courseId: 'workplace-safety' })
              }
            />
          ) : null}
        </main>

        <aside className="lg:sticky lg:top-4 lg:self-start">
          <AccessibilityControls
            preferences={preferences}
            onChange={setPreferences}
            showMediaControls={route.view === 'lesson'}
            onPreviewAlert={() =>
              pushAlert({
                tone: 'info',
                title: 'Visual alert preview',
                message:
                  'This banner and live-region message show quiz or timer feedback without sound.',
              })
            }
          />
        </aside>
      </div>
    </div>
  )
}
