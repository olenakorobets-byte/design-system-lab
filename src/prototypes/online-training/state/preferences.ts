import {
  DEFAULT_PREFERENCES,
  TEXT_SCALES,
  type AccessibilityPreferences,
  type TextScale,
} from './types'

const STORAGE_KEY = 'online-training:a11y'

function isTextScale(value: unknown): value is TextScale {
  return TEXT_SCALES.includes(value as TextScale)
}

export function readPreferences(): AccessibilityPreferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PREFERENCES
    const parsed = JSON.parse(raw) as Partial<AccessibilityPreferences>
    return {
      highContrast: Boolean(parsed.highContrast),
      textScale: isTextScale(parsed.textScale)
        ? parsed.textScale
        : DEFAULT_PREFERENCES.textScale,
      captionsAndTranscript:
        parsed.captionsAndTranscript ?? DEFAULT_PREFERENCES.captionsAndTranscript,
      audioDescription: Boolean(parsed.audioDescription),
    }
  } catch {
    return DEFAULT_PREFERENCES
  }
}

export function writePreferences(preferences: AccessibilityPreferences) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
  } catch {
    /* ignore quota / private mode */
  }
}

export function applyPreferencesToDocument(
  preferences: AccessibilityPreferences,
) {
  const root = document.documentElement
  root.classList.toggle('otp-high-contrast', preferences.highContrast)
  for (const scale of TEXT_SCALES) {
    root.classList.toggle(`otp-text-${scale}`, preferences.textScale === scale)
  }
}

export function clearPreferencesFromDocument() {
  const root = document.documentElement
  root.classList.remove('otp-high-contrast')
  for (const scale of TEXT_SCALES) {
    root.classList.remove(`otp-text-${scale}`)
  }
}
