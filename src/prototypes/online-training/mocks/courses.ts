import { THUMBNAILS } from './thumbnails'
import type { Course } from '../state/types'

export const LEARNER_NAME = 'Alex Morgan'

export const COURSES: Course[] = [
  {
    id: 'workplace-safety',
    title: 'Workplace Safety Basics',
    category: 'Required training',
    required: true,
    summary:
      'Learn how to spot hazards, use protective equipment, and report incidents before work begins.',
    thumbnailAlt:
      'Illustration for Workplace Safety Basics showing a learner reviewing a safety checklist',
    thumbnailSrc: THUMBNAILS.safety,
    lessons: [
      {
        id: 'hazard-spotting',
        title: 'Spotting everyday hazards',
        durationLabel: '4 min',
        durationSeconds: 32,
        summary:
          'A short walkthrough of common floor, equipment, and housekeeping hazards.',
        cues: [
          {
            id: 'c1',
            start: 0,
            end: 8,
            caption: 'Welcome. Today we will walk a work area and name the hazards we see.',
            audioDescription:
              'A trainer stands beside a marked walkway and points to a posted checklist.',
          },
          {
            id: 'c2',
            start: 8,
            end: 16,
            caption: 'Look for blocked exits, wet floors, and tools left in the aisle.',
            audioDescription:
              'The camera pans across a clear aisle, then highlights a cone beside a wet floor sign.',
          },
          {
            id: 'c3',
            start: 16,
            end: 24,
            caption: 'If you cannot fix a hazard yourself, stop and report it to a supervisor.',
            audioDescription:
              'The trainer holds up a radio and demonstrates a short incident report.',
          },
          {
            id: 'c4',
            start: 24,
            end: 32,
            caption: 'Safe work starts with a two-minute scan before every task.',
            audioDescription:
              'The trainer completes the checklist and gives a thumbs-up to the crew.',
          },
        ],
      },
      {
        id: 'protective-equipment',
        title: 'Using protective equipment',
        durationLabel: '3 min',
        durationSeconds: 24,
        summary: 'How to choose, inspect, and wear required protective equipment.',
        cues: [
          {
            id: 'p1',
            start: 0,
            end: 8,
            caption: 'Inspect gloves, eye protection, and footwear before you start.',
            audioDescription:
              'Close-up of a worker checking gloves for tears and glasses for scratches.',
          },
          {
            id: 'p2',
            start: 8,
            end: 16,
            caption: 'Damaged equipment must be replaced. Do not tape over a broken strap.',
            audioDescription:
              'A damaged strap is set aside and a replacement item is taken from a labeled bin.',
          },
          {
            id: 'p3',
            start: 16,
            end: 24,
            caption: 'Wear the full set required for the task, even for a short job.',
            audioDescription:
              'The worker puts on the full set of equipment and steps into the work zone.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'What should you do first when you notice a wet floor in a walkway?',
        options: [
          { id: 'a', label: 'Walk around it and continue the task' },
          { id: 'b', label: 'Mark the area and report it if you cannot make it safe' },
          { id: 'c', label: 'Wait until the end of the shift to mention it' },
        ],
        correctOptionId: 'b',
      },
      {
        id: 'q2',
        prompt: 'When is it acceptable to skip protective equipment?',
        options: [
          { id: 'a', label: 'When the task will take less than a minute' },
          { id: 'b', label: 'When a coworker is not wearing it' },
          { id: 'c', label: 'Never, if the task requires that equipment' },
        ],
        correctOptionId: 'c',
      },
      {
        id: 'q3',
        prompt: 'Who should receive a hazard report if you cannot fix the issue yourself?',
        options: [
          { id: 'a', label: 'A supervisor or designated safety contact' },
          { id: 'b', label: 'Only the next person who uses the area' },
          { id: 'c', label: 'No one, if the hazard looks minor' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  {
    id: 'inclusive-communication',
    title: 'Inclusive Communication',
    category: 'Skills',
    required: false,
    summary:
      'Practice clear written updates, respectful language, and accessible meeting habits.',
    thumbnailAlt:
      'Illustration for Inclusive Communication showing two people sharing a written update',
    thumbnailSrc: THUMBNAILS.communication,
    lessons: [
      {
        id: 'plain-language',
        title: 'Writing in plain language',
        durationLabel: '3 min',
        durationSeconds: 24,
        summary: 'Write updates that teammates can scan, translate, and act on.',
        cues: [
          {
            id: 'i1',
            start: 0,
            end: 8,
            caption: 'Start with the action you need, then add only the details required to act.',
            audioDescription:
              'A sample message appears with the requested action highlighted first.',
          },
          {
            id: 'i2',
            start: 8,
            end: 16,
            caption: 'Replace jargon with words a new teammate would understand.',
            audioDescription:
              'A dense sentence is rewritten into two short, plain sentences.',
          },
          {
            id: 'i3',
            start: 16,
            end: 24,
            caption: 'Close with the deadline and the person responsible.',
            audioDescription:
              'The rewritten message ends with a date and a named owner.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'iq1',
        prompt: 'Which update is easiest to act on?',
        options: [
          { id: 'a', label: 'Please review the attached checklist by Thursday and reply with gaps.' },
          { id: 'b', label: 'Circling back on the aforementioned operational artifact.' },
          { id: 'c', label: 'See below.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  {
    id: 'data-handling',
    title: 'Data Handling Essentials',
    category: 'Compliance',
    required: true,
    summary:
      'Protect learner records, share files through approved channels, and report mistakes quickly.',
    thumbnailAlt:
      'Illustration for Data Handling Essentials showing a locked folder and approved sharing path',
    thumbnailSrc: THUMBNAILS.data,
    lessons: [
      {
        id: 'share-safely',
        title: 'Sharing files safely',
        durationLabel: '3 min',
        durationSeconds: 24,
        summary: 'Use approved storage and avoid sending records through personal channels.',
        cues: [
          {
            id: 'd1',
            start: 0,
            end: 8,
            caption: 'Store learner records only in the approved workspace.',
            audioDescription:
              'A folder labeled Approved workspace is opened on a work laptop.',
          },
          {
            id: 'd2',
            start: 8,
            end: 16,
            caption: 'Do not download records to a personal phone or USB drive.',
            audioDescription:
              'A personal device is set aside while the approved workspace stays open.',
          },
          {
            id: 'd3',
            start: 16,
            end: 24,
            caption: 'If a file is sent to the wrong person, report it immediately.',
            audioDescription:
              'The trainer opens an incident form and submits a short report.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'dq1',
        prompt: 'Where should learner records be stored?',
        options: [
          { id: 'a', label: 'In the approved workspace' },
          { id: 'b', label: 'On a personal USB drive for convenience' },
          { id: 'c', label: 'In any chat thread the team already uses' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
]

export function getCourseById(courseId: string): Course | undefined {
  return COURSES.find((course) => course.id === courseId)
}

export function getLesson(courseId: string, lessonId: string) {
  const course = getCourseById(courseId)
  const lesson = course?.lessons.find((item) => item.id === lessonId)
  if (!course || !lesson) return undefined
  return { course, lesson }
}
