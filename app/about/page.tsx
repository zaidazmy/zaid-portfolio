import type { Metadata } from 'next'
import { AboutClient } from './AboutClient'

export const metadata: Metadata = {
    title: 'About',
    description: 'Learn about Zaid Azmy — creative strategist with ~6 years of experience in brand design, digital marketing, and creative team leadership.',
}

const experience = [
    {
        title: 'Chief Marketing Officer',
        company: 'ESafe Solutions',
        location: 'Sri Lanka',
        period: '2024 – Present',
        points: [
            'Led creative direction for client brands, content calendars, visual assets, and video productions',
            'Managed a team of three across design and content',
            'Built business blueprints, marketing proposals, HR protocols, and working procedures',
        ],
    },
    {
        title: 'Digital Marketing Executive',
        company: 'IIMT Campus',
        location: 'Sri Lanka',
        period: '2023 – 2024',
        points: [
            'Social media management and digital marketing strategies',
            'Video content creation and campaign execution',
        ],
    },
    {
        title: 'Creative Designer',
        company: 'Design 24',
        location: 'Australia — Remote',
        period: '2022 – 2023',
        points: [
            'Brand identities and UI/UX design in Figma',
            'Social media graphics and video editing for international clients',
            'Premiere Pro and After Effects for motion content',
        ],
    },
    {
        title: 'Course Coordinator & Trainer',
        company: 'Skills Master Studios',
        location: '',
        period: '2021 – 2022',
        points: [
            'Training coordination and presentations on productivity',
            'Career coaching and curriculum development',
        ],
    },
    {
        title: 'Freelance Brand Designer & Creative Consultant',
        company: '',
        location: '',
        period: '2019 – Ongoing',
        points: [
            'Brand identities, print materials, magazine layouts',
            'Cinematic posters and digital graphics for local and international clients',
        ],
    },
]

const skillGroups = [
    {
        title: 'Creative & Design',
        skills: ['Brand Identity & Visual Strategy', 'UI/UX Design (Figma)', 'Graphic & Print Design', 'Motion & Video Editing', 'Adobe Creative Suite', 'CorelDRAW'],
    },
    {
        title: 'Marketing & Strategy',
        skills: ['Digital Marketing Strategy', 'Content & Campaign Planning', 'Social Media Management', 'Copywriting & Storytelling', 'Sales Psychology'],
    },
    {
        title: 'Technology & AI',
        skills: ['AI Tools & Prompt Engineering', 'Agentic Workflow Automation', 'Notion', 'Front-End Development (HTML/CSS)', 'Git & Cloud Fundamentals'],
    },
    {
        title: 'Leadership',
        skills: ['Team Leadership & Mentoring', 'Training & Facilitation', 'Public Speaking', 'Curriculum Development'],
    },
]

const certifications = [
    'Digital Marketing Fundamentals — Google',
    'Git & GitHub — IBM',
    'Cloud Computing Fundamentals — IBM',
    'Mobile Software Development — IBM',
    'Design Thinking — Alison',
    'Mobile Robotics — Alison',
]

const languages = [
    { name: 'English', level: 4 },
    { name: 'Tamil', level: 5 },
    { name: 'Sinhala', level: 3 },
    { name: 'Arabic', level: 3 },
]

export default function AboutPage() {
    return <AboutClient
        experience={experience}
        skillGroups={skillGroups}
        certifications={certifications}
        languages={languages}
    />
}
