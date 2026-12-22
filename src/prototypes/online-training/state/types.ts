export type TextScale = 100 | 125 | 150 | 200

export type CourseStatus = 'not-started' | 'in-progress' | 'completed'

export type CourseFilter = 'all' | 'required' | CourseStatus

export type TrainingView =
  | 'catalog'
  | 'course'
  | 'lesson'
  | 'quiz'
  | 'accessibility'

export type AccessibilityPreferences = {
  highContrast: boolean
  textScale: TextScale
  captionsAndTranscript: boolean
  audioDescription: boolean
}

export type TranscriptCue = {
  id: string
  start: number
  end: number
  caption: string
  audioDescription: string
}

export type Lesson = {
  id: string
  title: string
  durationLabel: string
  durationSeconds: number
  summary: string
  cues: TranscriptCue[]
}

export type QuizQuestion = {
  id: string
  prompt: string
  options: { id: string; label: string }[]
  correctOptionId: string
}

export type Course = {
  id: string
  title: string
  category: string
  required: boolean
  summary: string
  thumbnailAlt: string
  thumbnailSrc: string
  lessons: Lesson[]
  quiz: QuizQuestion[]
}

export type VisualAlertTone = 'info' | 'warning' | 'error' | 'success'

export type VisualAlert = {
  id: string
  tone: VisualAlertTone
  title: string
  message: string
}

export type TrainingRoute = {
  view: TrainingView
  courseId?: string
  lessonId?: string
}

export const TEXT_SCALES: TextScale[] = [100, 125, 150, 200]

export const DEFAULT_PREFERENCES: AccessibilityPreferences = {
  highContrast: false,
  textScale: 100,
  captionsAndTranscript: true,
  audioDescription: false,
}

export const QUIZ_DURATION_SECONDS = 5 * 60
export const QUIZ_WARNING_SECONDS = [60, 15] as const
