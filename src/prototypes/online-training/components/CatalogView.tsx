import { Search } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'

import type { Course, CourseFilter, CourseStatus } from '../state/types'
import { ProgressMeter } from './ProgressMeter'
import { RequiredBadge, StatusBadge } from './StatusBadge'

type CatalogViewProps = {
  learnerName: string
  courses: Course[]
  loading: boolean
  query: string
  filter: CourseFilter
  statusByCourse: Record<string, CourseStatus>
  progressByCourse: Record<string, number>
  onQueryChange: (value: string) => void
  onFilterChange: (value: CourseFilter) => void
  onOpenCourse: (courseId: string) => void
}

export function CatalogView({
  learnerName,
  courses,
  loading,
  query,
  filter,
  statusByCourse,
  progressByCourse,
  onQueryChange,
  onFilterChange,
  onOpenCourse,
}: CatalogViewProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Online Training Platform
        </h1>
        <p className="otp-wrap text-base text-foreground">
          Welcome back, {learnerName}. Browse assigned courses, continue a lesson,
          or review accessibility options.
        </p>
      </div>

      <form
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="course-search" className="text-sm font-medium text-foreground">
            Search courses
          </label>
          <Input
            id="course-search"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            autoComplete="off"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="course-filter" className="text-sm font-medium text-foreground">
            Filter by status
          </label>
          <Select
            value={filter}
            onValueChange={(value) => onFilterChange(value as CourseFilter)}
          >
            <SelectTrigger id="course-filter" className="h-auto min-h-9 w-full whitespace-normal">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All courses</SelectItem>
              <SelectItem value="required">Required</SelectItem>
              <SelectItem value="not-started">Not started</SelectItem>
              <SelectItem value="in-progress">In progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </form>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2" aria-busy="true" aria-live="polite">
          <p className="sr-only">Loading courses</p>
          {[0, 1].map((item) => (
            <div key={item} className="flex flex-col gap-3 rounded-lg border border-border p-4">
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>
      ) : courses.length === 0 ? (
        <EmptyState className="max-w-none">
          <EmptyStateIcon>
            <Search aria-hidden="true" />
          </EmptyStateIcon>
          <EmptyStateTitle>No courses match these filters</EmptyStateTitle>
          <EmptyStateDescription>
            Clear the search or choose All courses to see the catalog again.
          </EmptyStateDescription>
        </EmptyState>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {courses.map((course) => {
            const status = statusByCourse[course.id] ?? 'not-started'
            const progress = progressByCourse[course.id] ?? 0
            return (
              <li
                key={course.id}
                className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 text-card-foreground"
              >
                <img
                  src={course.thumbnailSrc}
                  alt={course.thumbnailAlt}
                  className="aspect-video w-full rounded-md border border-border object-cover"
                />
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status={status} />
                  {course.required ? <RequiredBadge /> : null}
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="otp-wrap text-lg font-semibold text-foreground">
                    {course.title}
                  </h2>
                  <p className="text-sm text-foreground">{course.category}</p>
                  <p className="otp-wrap text-sm text-foreground">{course.summary}</p>
                </div>
                <ProgressMeter
                  label={`${course.title} progress`}
                  value={progress}
                />
                <Button
                  type="button"
                  className="h-auto min-h-9 w-full whitespace-normal sm:w-auto"
                  onClick={() => onOpenCourse(course.id)}
                >
                  {status === 'not-started' ? 'Start course' : 'Continue course'}
                </Button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
