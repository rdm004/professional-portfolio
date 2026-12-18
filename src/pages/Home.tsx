import { Link } from 'react-router-dom'

const professionalHighlights = [
    {
        value: '8+ Years',
        label: 'Technology Experience',
    },
    {
        value: 'B.S.',
        label: 'Software Engineering',
    },
    {
        value: 'M.S.',
        label: 'Cybersecurity Technology',
    },
    {
        value: 'U.S. Army',
        label: 'Veteran',
    },
]

const coreTechnologies = [
    'Java',
    'Spring Boot',
    'React',
    'TypeScript',
    'JavaScript',
    'PostgreSQL',
    'Docker',
    'AWS',
]

function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
                <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:py-40">

                    <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-400">
                        Software Engineering & Technology
                    </p>

                    <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
                        Ryan Merrill<span className="text-blue-500">.</span>
                    </h1>

                    <h2 className="mt-6 max-w-3xl text-2xl font-medium text-slate-300 sm:text-3xl">
                        Building secure, scalable, and practical
                        software solutions.
                    </h2>

                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
                        Technology professional and U.S. Army veteran with degrees
                        in software engineering and cybersecurity technology and
                        over eight years of experience supporting enterprise systems,
                        developing applications, and solving complex technical challenges.
                        Passionate about full-stack development, automation,
                        and building software that solves real-world problems.
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link
                            to="/projects"
                            className="rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
                        >
                            Explore My Projects
                        </Link>

                        <Link
                            to="/experience"
                            className="rounded-lg border border-slate-600 px-7 py-3 font-semibold text-slate-200 transition-colors hover:border-blue-400 hover:text-white"
                        >
                            Professional Experience
                        </Link>
                    </div>
                </div>
            </section>

            {/* Professional Highlights */}
            <section className="border-b border-slate-800 bg-slate-950">
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 lg:grid-cols-4">
                    {professionalHighlights.map((highlight) => (
                        <div
                            key={highlight.label}
                            className="text-center"
                        >
                            <p className="text-3xl font-bold text-blue-400">
                                {highlight.value}
                            </p>

                            <p className="mt-2 text-sm text-slate-400">
                                {highlight.label}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Professional Focus */}
            <section className="mx-auto max-w-7xl px-6 py-20">

                <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                    Technical Focus
                </p>

                <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                    From requirements to deployment.
                </h2>

                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-400">
                    My experience combines enterprise technology,
                    application development, cybersecurity, and cloud
                    infrastructure. I bring a multidisciplinary approach
                    to designing, developing, testing, and supporting
                    software solutions.
                </p>

                <div className="mt-10 grid gap-6 md:grid-cols-3">

                    <article className="rounded-xl border border-slate-800 bg-slate-950 p-7">
                        <h3 className="text-xl font-semibold text-white">
                            Full-Stack Development
                        </h3>

                        <p className="mt-4 leading-relaxed text-slate-400">
                            Responsive interfaces, REST APIs, relational
                            databases, authentication, and cloud-deployed
                            web applications.
                        </p>
                    </article>

                    <article className="rounded-xl border border-slate-800 bg-slate-950 p-7">
                        <h3 className="text-xl font-semibold text-white">
                            Enterprise Applications
                        </h3>

                        <p className="mt-4 leading-relaxed text-slate-400">
                            Business process automation, workflow development,
                            requirements analysis, and enterprise system
                            integration.
                        </p>
                    </article>

                    <article className="rounded-xl border border-slate-800 bg-slate-950 p-7">
                        <h3 className="text-xl font-semibold text-white">
                            Cloud & Security
                        </h3>

                        <p className="mt-4 leading-relaxed text-slate-400">
                            Cloud infrastructure, containerization, secure
                            application design, access management, and
                            production system support.
                        </p>
                    </article>

                </div>
            </section>

            {/* Technology Stack */}
            <section className="border-y border-slate-800 bg-slate-950">
                <div className="mx-auto max-w-7xl px-6 py-16">

                    <h2 className="text-2xl font-bold text-white">
                        Core Technologies
                    </h2>

                    <div className="mt-6 flex flex-wrap gap-3">
                        {coreTechnologies.map((technology) => (
                            <span
                                key={technology}
                                className="rounded-full border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-medium text-slate-300"
                            >
                                {technology}
                            </span>
                        ))}
                    </div>

                </div>
            </section>

            {/* Call to Action */}
            <section className="mx-auto max-w-7xl px-6 py-20 text-center">

                <h2 className="text-3xl font-bold text-white">
                    See what I've built.
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-slate-400">
                    Explore my full-stack applications, independent
                    development projects, and enterprise software solutions.
                </p>

                <Link
                    to="/projects"
                    className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
                >
                    View My Portfolio
                </Link>

            </section>
        </>
    )
}

export default Home