import type { TrainingRoute } from './types'

const BASE = '/prototypes/online-training'

export function parseTrainingRoute(pathname: string): TrainingRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (normalized === BASE) return { view: 'catalog' }
  if (normalized === `${BASE}/accessibility`) return { view: 'accessibility' }

  const lessonMatch = normalized.match(
    /^\/prototypes\/online-training\/courses\/([^/]+)\/lessons\/([^/]+)$/,
  )
  if (lessonMatch) {
    return {
      view: 'lesson',
      courseId: decodeURIComponent(lessonMatch[1]),
      lessonId: decodeURIComponent(lessonMatch[2]),
    }
  }

  const quizMatch = normalized.match(
    /^\/prototypes\/online-training\/courses\/([^/]+)\/quiz$/,
  )
  if (quizMatch) {
    return {
      view: 'quiz',
      courseId: decodeURIComponent(quizMatch[1]),
    }
  }

  const courseMatch = normalized.match(
    /^\/prototypes\/online-training\/courses\/([^/]+)$/,
  )
  if (courseMatch) {
    return {
      view: 'course',
      courseId: decodeURIComponent(courseMatch[1]),
    }
  }

  return { view: 'catalog' }
}

export function trainingPath(route: TrainingRoute, scenario?: string) {
  let path = BASE
  if (route.view === 'accessibility') path = `${BASE}/accessibility`
  if (route.view === 'course' && route.courseId) {
    path = `${BASE}/courses/${route.courseId}`
  }
  if (route.view === 'lesson' && route.courseId && route.lessonId) {
    path = `${BASE}/courses/${route.courseId}/lessons/${route.lessonId}`
  }
  if (route.view === 'quiz' && route.courseId) {
    path = `${BASE}/courses/${route.courseId}/quiz`
  }

  if (scenario && scenario !== 'default') {
    return `${path}?scenario=${scenario}`
  }
  return path
}

export function isTrainingPath(pathname: string) {
  return (
    pathname === BASE || pathname.startsWith(`${BASE}/`)
  )
}
