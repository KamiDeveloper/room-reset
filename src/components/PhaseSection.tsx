'use client'
import { Task } from '@prisma/client'
import TaskItem from './TaskItem'

interface PhaseSectionProps {
  phase: number
  title: string
  tasks: Task[]
  onToggle: (id: number) => void
}

export default function PhaseSection({ phase, title, tasks, onToggle }: PhaseSectionProps) {
  // We attach `phase-section` class for GSAP targeting
  return (
    <section className="phase-section mb-24 opacity-0 translate-y-12" data-phase={phase}>
      <header className="mb-8 flex items-baseline gap-4">
        <span className="text-neutral-700 heading-font text-sm">{phase.toString().padStart(2, '0')}</span>
        <h2 className="heading-font text-2xl uppercase tracking-tight">{title}</h2>
      </header>
      <div className="space-y-4">
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} />
        ))}
      </div>
    </section>
  )
}
