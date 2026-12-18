import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

function Projects() {
    return (
        <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">

            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                My Portfolio
            </p>

            <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
                Software Development Projects
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-400">
                A collection of independent software development projects,
                full-stack applications, and enterprise solutions that
                demonstrate my technical capabilities and approach to
                solving real-world problems.
            </p>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                    />
                ))}
            </div>

        </section>
    )
}

export default Projects