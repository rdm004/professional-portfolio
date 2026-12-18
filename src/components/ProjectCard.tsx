import { Link } from 'react-router-dom'
import type { Project } from '../types/Project'

interface ProjectCardProps {
    project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-950 transition-colors hover:border-blue-500/50">

            {/* Project Image */}
            {project.image ? (
                <img
                    src={project.image}
                    alt={`${project.title} application screenshot`}
                    className="aspect-video w-full object-cover"
                />
            ) : (
                <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-slate-800 to-blue-950 px-6">
                    <span className="text-center text-xl font-semibold text-slate-300">
                        {project.title}
                    </span>
                </div>
            )}

            {/* Project Information */}
            <div className="flex flex-1 flex-col p-6">

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                        {project.category}
                    </span>

                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                        {project.status}
                    </span>
                </div>

                <h2 className="mt-4 text-2xl font-bold text-white">
                    {project.title}
                </h2>

                <p className="mt-3 leading-relaxed text-slate-400">
                    {project.description}
                </p>

                {/* Technology Badges */}
                <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                        <span
                            key={technology}
                            className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300"
                        >
                            {technology}
                        </span>
                    ))}
                </div>

                {/* Project Details Link */}
                <div className="mt-auto pt-8">
                    <Link
                        to={`/projects/${project.id}`}
                        className="font-semibold text-blue-400 transition-colors hover:text-blue-300"
                    >
                        View Project Details →
                    </Link>
                </div>

            </div>
        </article>
    )
}

export default ProjectCard