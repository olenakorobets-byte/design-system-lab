export const TRAINING_SCENARIO_IDS = ['default', 'empty', 'loading'] as const

export type TrainingScenarioId = (typeof TRAINING_SCENARIO_IDS)[number]

export type TrainingScenario = {
  id: TrainingScenarioId
  label: string
  emptyCatalog: boolean
  loading: boolean
}

const SCENARIOS: Record<TrainingScenarioId, TrainingScenario> = {
  default: {
    id: 'default',
    label: 'Default',
    emptyCatalog: false,
    loading: false,
  },
  empty: {
    id: 'empty',
    label: 'Empty catalog',
    emptyCatalog: true,
    loading: false,
  },
  loading: {
    id: 'loading',
    label: 'Loading',
    emptyCatalog: false,
    loading: true,
  },
}

export function parseTrainingScenario(
  value: string | null,
): TrainingScenarioId {
  if (value && TRAINING_SCENARIO_IDS.includes(value as TrainingScenarioId)) {
    return value as TrainingScenarioId
  }
  return 'default'
}

export function getTrainingScenario(id: TrainingScenarioId): TrainingScenario {
  return SCENARIOS[id]
}
