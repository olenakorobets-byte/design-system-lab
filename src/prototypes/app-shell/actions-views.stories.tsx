import type { ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { ActionsDataTable } from './components/ActionsDataTable'
import { ACTION_ROWS } from './data/actions'

const meta = {
  title: 'Prototype/Actions Views',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Board and Calendar views for Actions — wired to ActionDetailsSheet.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-background p-6 text-foreground">
      <div className="mx-auto max-w-6xl">{children}</div>
    </div>
  )
}

export const Board: Story = {
  name: 'Board',
  render: () => (
    <Frame>
      <ActionsDataTable data={ACTION_ROWS} initialView="board" />
    </Frame>
  ),
}

export const CalendarWeek: Story = {
  name: 'Calendar Week',
  render: () => (
    <Frame>
      <ActionsDataTable
        data={ACTION_ROWS}
        initialView="calendar"
        initialCal="week"
      />
    </Frame>
  ),
}

export const CalendarMonth: Story = {
  name: 'Calendar Month',
  render: () => (
    <Frame>
      <ActionsDataTable
        data={ACTION_ROWS}
        initialView="calendar"
        initialCal="month"
      />
    </Frame>
  ),
}

export const CalendarDay: Story = {
  name: 'Calendar Day',
  render: () => (
    <Frame>
      <ActionsDataTable
        data={ACTION_ROWS}
        initialView="calendar"
        initialCal="day"
      />
    </Frame>
  ),
}

export const CalendarWithDetails: Story = {
  name: 'Calendar with details open',
  render: () => (
    <Frame>
      <ActionsDataTable
        data={ACTION_ROWS}
        initialView="calendar"
        initialCal="week"
        initialDetailsOpen
        initialActionId="AC-166"
      />
    </Frame>
  ),
}
