import type { ActionCalendarMode, ActionViewMode } from '../data/actions'

export function parseActionsViewParam(
  value: string | null,
): ActionViewMode {
  if (value === 'board' || value === 'calendar' || value === 'columns') {
    return value
  }
  return 'columns'
}

export function parseActionsCalParam(
  value: string | null,
): ActionCalendarMode {
  if (value === 'month' || value === 'week' || value === 'day') return value
  return 'week'
}

export function readActionsViewFromLocation(
  search = typeof window !== 'undefined' ? window.location.search : '',
): { view: ActionViewMode; cal: ActionCalendarMode } {
  const params = new URLSearchParams(search)
  return {
    view: parseActionsViewParam(params.get('view')),
    cal: parseActionsCalParam(params.get('cal')),
  }
}

/** Write view/cal into the current URL without a full navigation. */
export function writeActionsViewToLocation(
  view: ActionViewMode,
  cal: ActionCalendarMode,
  opts?: { replace?: boolean },
) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (view === 'columns') {
    url.searchParams.delete('view')
    url.searchParams.delete('cal')
  } else {
    url.searchParams.set('view', view)
    if (view === 'calendar') {
      if (cal === 'week') url.searchParams.delete('cal')
      else url.searchParams.set('cal', cal)
    } else {
      url.searchParams.delete('cal')
    }
  }
  const next = `${url.pathname}${url.search}${url.hash}`
  const method = opts?.replace ? 'replaceState' : 'pushState'
  window.history[method]({}, '', next)
}
