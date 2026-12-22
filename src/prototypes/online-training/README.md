# Online Training Platform

Learner catalog, course, lesson player, timed quiz, and WCAG Perceivable accessibility controls.

| | |
|---|---|
| **Status** | In progress |
| **Design System** | v0.2.0 |
| **Primary runtime** | Prototype Lab — `/prototypes/online-training` |

## Views

- `/prototypes/online-training` — catalog with search and filters
- `/prototypes/online-training/courses/:courseId` — course overview
- `/prototypes/online-training/courses/:courseId/lessons/:lessonId` — lesson player
- `/prototypes/online-training/courses/:courseId/quiz` — timed quiz
- `/prototypes/online-training/accessibility` — Vision and Hearing checklist

## Scenarios

`?scenario=<id>`

`default` · `empty` · `loading`

## Accessibility defaults

- Captions and transcript: on
- Audio description: off
- Quiz timer: 5 minutes, with visual warnings at 60 seconds and 15 seconds
- High-Contrast mode remaps existing semantic CSS variables inside this prototype only

Mock data is fictional and uses neutral names only.
