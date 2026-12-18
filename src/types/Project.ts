export interface Project {
    id: string
    title: string
    category: string
    status: string
    description: string
    overview: string
    technologies: string[]
    features: string[]
    featured: boolean
    image?: string
    liveUrl?: string
    githubUrl?: string
}