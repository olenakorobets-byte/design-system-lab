import { Button } from '@/components/ui/button'
import { getPrototypeById } from '@/prototypes/registry'

import { OnlineTrainingApp } from '../components/OnlineTrainingApp'
import {
  getTrainingScenario,
  TRAINING_SCENARIO_IDS,
  type TrainingScenarioId,
} from '../mocks/scenarios'
import '../online-training.css'

export type OnlineTrainingPageProps = {
  pathname: string
  scenario: TrainingScenarioId
  onScenarioChange: (scenario: TrainingScenarioId) => void
  onNavigate: (path: string) => void
  onBack: () => void
}

export function OnlineTrainingPage({
  pathname,
  scenario,
  onScenarioChange,
  onNavigate,
  onBack,
}: OnlineTrainingPageProps) {
  const fixture = getTrainingScenario(scenario)
  const meta = getPrototypeById('online-training')

  return (
    <div>
      <div className="border-b border-border px-4 py-3 sm:px-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3">
          <p className="text-xs font-medium text-foreground">
            Prototype Lab · {meta?.name ?? 'Online Training Platform'} · DS{' '}
            {meta?.designSystemVersion ?? 'v0.2.0'}
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Scenario">
            {TRAINING_SCENARIO_IDS.map((id) => {
              const active = id === scenario
              return (
                <Button
                  key={id}
                  type="button"
                  size="sm"
                  variant={active ? 'default' : 'outline'}
                  className="h-auto min-h-8 whitespace-normal"
                  aria-pressed={active}
                  onClick={() => onScenarioChange(id)}
                >
                  {getTrainingScenario(id).label}
                </Button>
              )
            })}
          </div>
        </div>
      </div>

      <OnlineTrainingApp
        pathname={pathname}
        scenario={fixture}
        onNavigate={onNavigate}
        onBackToHub={onBack}
      />
    </div>
  )
}
