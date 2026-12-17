import { NavLink } from 'react-router-dom'

const navigationLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Experience', path: '/experience' },
    { name: 'Contact', path: '/contact' },
]

function Navbar() {
    return (
        <header className="border-b border-slate-800 bg-slate-950">
            <nav
                aria-label="Main navigation"
                className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5"
            >
                <NavLink
                    to="/"
                    className="text-xl font-bold text-white"
                >
                    Ryan Merrill<span className="text-blue-500">.</span>
                </NavLink>

                <div className="flex flex-wrap items-center gap-6">
                    {navigationLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === '/'}
                            className={({ isActive }) =>
                                isActive
                                    ? 'font-medium text-blue-400'
                                    : 'font-medium text-slate-400 transition-colors hover:text-white'
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>
            </nav>
        </header>
    )
}

export default Navbar