import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'

function ProjectDetails() {
    const { projectId } = useParams()

    const project = projects.find(
        (project) => project.id === projectId
    )

    if (!project) {
        return (
            <section className="mx-auto max-w-7xl px-6 py-20">
                <h1 className="text-4xl font-bold text-white">
                    Project Not Found
                </h1>

                <p className="mt-4 text-slate-400">
                    The requested project could not be located.
                </p>

                <Link
                    to="/projects"
                    className="mt-6 inline-block text-blue-400 hover:text-blue-300"
                >
                    ← Return to Projects
                </Link>
            </section>
        )
    }

    return (
        <section className="mx-auto max-w-5xl px-6 py-16">

            <Link
                to="/projects"
                className="font-medium text-blue-400 hover:text-blue-300"
            >
                ← Back to Projects
            </Link>

            <p className="mt-10 text-sm font-semibold uppercase tracking-widest text-blue-400">
                {project.category}
            </p>

            <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
                {project.title}
            </h1>

            <span className="mt-4 inline-block rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">
                {project.status}
            </span>

            {project.image && (
                <img
                    src={project.image}
                    alt={`${project.title} application screenshot`}
                    className="mt-10 w-full rounded-xl border border-slate-800"
                />
            )}

            {/* Overview */}
            <div className="mt-12">
                <h2 className="text-2xl font-bold text-white">
                    Project Overview
                </h2>

                <p className="mt-4 text-lg leading-relaxed text-slate-400">
                    {project.overview}
                </p>
            </div>

            {/* Features */}
            <div className="mt-12">
                <h2 className="text-2xl font-bold text-white">
                    Key Features
                </h2>

                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                    {project.features.map((feature) => (
                        <li
                            key={feature}
                            className="rounded-lg border border-slate-800 bg-slate-950 p-4 text-slate-300"
                        >
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Technologies */}
            <div className="mt-12">
                <h2 className="text-2xl font-bold text-white">
                    Technology Stack
                </h2>

                <div className="mt-6 flex flex-wrap gap-3">
                    {project.technologies.map((technology) => (
                        <span
                            key={technology}
                            className="rounded-full border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-slate-300"
                        >
                            {technology}
                        </span>
                    ))}
                </div>
            </div>

            {/* External Links */}
            <div className="mt-12 flex flex-wrap gap-4">

                {project.liveUrl && (
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                    >
                        View Live Application
                    </a>
                )}

                {project.githubUrl && (
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white hover:border-blue-400"
                    >
                        View Source Code
                    </a>
                )}

            </div>

        </section>
    )
}

export default ProjectDetails