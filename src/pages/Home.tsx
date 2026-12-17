import { Link } from 'react-router-dom'

function Home() {
    return (
        <section className="flex min-h-[75vh] items-center justify-center px-6">
            <div className="text-center">
                <h1 className="text-4xl font-bold sm:text-5xl">
                    Ryan Merrill
                </h1>

                <p className="mt-4 text-xl text-slate-400">
                    Software Engineer | Technology Professional
                </p>

                <Link
                    to="/projects"
                    className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
                >
                    View Projects
                </Link>
            </div>
        </section>
    )
}

export default Home