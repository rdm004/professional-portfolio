import type { Project } from '../types/Project'

export const projects: Project[] = [
    {
        id: 'lrr',
        title: 'Lil Rockstars Racing',
        category: 'Full-Stack Development',
        status: 'Developed & Deployed',
        description:
            'A full-stack web application designed to support youth racing events, racer registration, and administrative operations.',
        overview:
            'Lil Rockstars Racing is a full-stack web application developed to centralize racing information, event management, racer registration, and administrative functions. The application combines a React frontend with a Spring Boot REST API and a PostgreSQL database.',
        technologies: [
            'Java',
            'Spring Boot',
            'React',
            'JavaScript',
            'PostgreSQL',
            'Docker',
            'JWT',
            'Render',
        ],
        features: [
            'Responsive user interface',
            'REST API integration',
            'Relational database design',
            'JWT-based authentication',
            'Role-based access control',
            'Racer registration and management',
            'Race scheduling and results',
            'Containerized backend deployment',
        ],
        featured: true,
    },
    {
        id: 'sdfa',
        title: 'Snap Decisions Football Academy',
        category: 'Web Application Development',
        status: 'Developed & Deployed',
        description:
            'An independently developed web application showcasing practical web development and cloud deployment experience.',
        overview:
            'SDFA is an independent web development project that demonstrates the implementation and deployment of a web application.',
        technologies: [
            'Render',
        ],
        features: [
            'Web application development',
            'Cloud deployment',
        ],
        featured: true,
    },
    {
        id: 'baseball',
        title: 'Baseball Lineup Planner',
        category: 'Application Development',
        status: 'In Development',
        description:
            'A coaching application designed to simplify roster management, defensive rotations, and baseball lineup planning.',
        overview:
            'The Baseball Lineup Planner is being developed to help youth baseball coaches manage player rosters and generate defensive lineups while accounting for player availability, position preferences, and league-specific rules.',
        technologies: [
            'JavaScript',
            'HTML',
            'CSS',
            'Git',
        ],
        features: [
            'Player roster management',
            'Player creation, editing, and removal',
            'Unique jersey number validation',
            'Dynamic roster rendering',
        ],
        featured: true,
    },
    {
        id: 'enterprise',
        title: 'Enterprise Workflow Solutions',
        category: 'Enterprise Application Development',
        status: 'Professional Experience',
        description:
            'Enterprise applications and automated workflows designed to improve operational efficiency and streamline business processes.',
        overview:
            'A collection of professional enterprise development solutions involving workflow automation, requirements analysis, application testing, and business process improvement.',
        technologies: [
            'SharePoint',
            'Power Apps',
            'Power Automate',
            'SharePoint Designer',
        ],
        features: [
            'Multi-level approval workflows',
            'Conditional workflow routing',
            'IT service request management',
            'Conference room reservation solutions',
            'Functional testing',
            'User documentation and training',
        ],
        featured: false,
    },
]