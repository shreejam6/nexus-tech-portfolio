import { ArrowRight } from 'lucide-react'
import { ProjectTypeBadge } from './ui/Badge'
import ProjectVisual from './visuals/ProjectVisual'

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="fx-spot group relative flex h-full flex-col overflow-hidden rounded-2xl border border-edge bg-ink-2/85 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgb(21_86_219/0.55)] hover:border-white/20 hover:bg-white/[0.05]">
      <ProjectVisual visual={project.visual} className="aspect-[16/10] transition-transform duration-700 group-hover:scale-[1.03]" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <ProjectTypeBadge type={project.type} />
          <span className="text-xs font-medium text-slate-400">{project.industry}</span>
        </div>
        <h3 className="mt-4 text-lg font-bold text-white">
          <button type="button" onClick={() => onOpen(project)} className="text-left after:absolute after:inset-0" aria-haspopup="dialog">{project.title}</button>
        </h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-300">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.technologies.slice(0, 4).map((t) => (
            <li key={t} className="rounded border border-white/10 px-2 py-0.5 text-xs text-slate-400">{t}</li>
          ))}
        </ul>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky">
          View case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}
