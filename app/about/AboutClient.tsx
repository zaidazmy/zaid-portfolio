'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import { SectionLabel } from '@/components/ui/SectionLabel'

interface ExperienceItem {
    title: string
    company: string
    location: string
    period: string
    points: string[]
}

interface SkillGroup {
    title: string
    skills: string[]
}

interface AboutClientProps {
    experience: ExperienceItem[]
    skillGroups: SkillGroup[]
    certifications: string[]
    languages: { name: string; level: number }[]
}

export function AboutClient({ experience, skillGroups, certifications, languages }: AboutClientProps) {
    return (
        <div className="pt-24">
            {/* Page Hero */}
            <section className="max-w-7xl mx-auto px-6 py-16 border-b border-border">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-display text-6xl md:text-8xl text-text"
                >
                    About Me
                </motion.h1>
            </section>

            {/* Bio Section */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative w-full max-w-[400px] aspect-[4/5] overflow-hidden">
                            <Image
                                src="/images/profile.png"
                                alt="Zaid Azmy — Creative Strategist"
                                fill
                                sizes="(max-width: 768px) 100vw, 400px"
                                className="object-cover"
                                priority
                            />
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <p className="font-body text-sm text-text leading-relaxed">
                            Creative strategist with around six years of professional experience spanning brand
                            design, digital marketing, and creative team leadership. Known for translating
                            complex ideas into clear, compelling visual and written communication — and for
                            building the systems that make creative output consistent.
                        </p>
                        <p className="font-body text-sm text-text leading-relaxed">
                            Comfortable owning a campaign from concept to delivery, leading small teams, and
                            working across design, content, and strategy simultaneously. Thrives in environments
                            where creative vision and structured thinking both matter.
                        </p>
                        <p className="font-body text-sm text-muted leading-relaxed">
                            Based in Mawanella, Sri Lanka — working with clients worldwide.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Experience Timeline */}
            <section className="max-w-7xl mx-auto px-6 py-24 border-t border-border">
                <SectionLabel number="01" text="EXPERIENCE" />
                <h2 className="font-heading text-3xl md:text-4xl text-text mt-4 mb-12">Career Journey</h2>
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-accent/30" />

                    <div className="space-y-12">
                        {experience.map((role, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="relative pl-12 md:pl-20"
                            >
                                {/* Dot */}
                                <div className="absolute left-2.5 md:left-6.5 top-1 w-3 h-3 rounded-full bg-accent border-2 border-bg" />

                                <div>
                                    <h3 className="font-heading text-xl text-text">{role.title}</h3>
                                    <p className="font-body text-sm text-accent">
                                        {role.company}{role.location && `, ${role.location}`}
                                    </p>
                                    <p className="font-label text-[11px] uppercase tracking-wider text-muted mt-1 mb-3">
                                        {role.period}
                                    </p>
                                    <ul className="space-y-1.5">
                                        {role.points.map((point, j) => (
                                            <li key={j} className="font-body text-sm text-muted flex gap-2">
                                                <span className="text-accent mt-1 flex-shrink-0">·</span>
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Skills */}
            <section className="max-w-7xl mx-auto px-6 py-24 border-t border-border">
                <SectionLabel number="02" text="SKILLS" />
                <h2 className="font-heading text-3xl md:text-4xl text-text mt-4 mb-12">Skill Set</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {skillGroups.map((group) => (
                        <motion.div
                            key={group.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="font-label text-[11px] uppercase tracking-[0.2em] text-accent mb-4">
                                {group.title}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {group.skills.map((skill) => (
                                    <Badge key={skill}>{skill}</Badge>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Education + Certifications */}
            <section className="max-w-7xl mx-auto px-6 py-24 border-t border-border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <SectionLabel number="03" text="EDUCATION" />
                        <h2 className="font-heading text-3xl text-text mt-4 mb-8">Education</h2>
                        <div className="space-y-4">
                            <div className="border-l-[3px] border-accent pl-4 py-2">
                                <h3 className="font-heading text-lg text-text">HND in Software Engineering</h3>
                                <p className="font-body text-sm text-muted">BCAS Campus, Sri Lanka</p>
                                <Badge variant="accent" className="mt-2">Completed</Badge>
                            </div>
                            <div className="border-l-[3px] border-accent/40 pl-4 py-2">
                                <h3 className="font-heading text-lg text-text">Diploma in Modern Applied Psychology</h3>
                                <Badge className="mt-2">In Progress</Badge>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <SectionLabel number="04" text="CERTIFICATIONS" />
                        <h2 className="font-heading text-3xl text-text mt-4 mb-8">Certifications</h2>
                        <ul className="space-y-3">
                            {certifications.map((cert) => (
                                <li key={cert} className="font-body text-sm text-text flex gap-2 items-start">
                                    <span className="text-accent mt-0.5">✓</span>
                                    {cert}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </section>

            {/* Languages */}
            <section className="max-w-7xl mx-auto px-6 py-24 border-t border-border">
                <SectionLabel number="05" text="LANGUAGES" />
                <h2 className="font-heading text-3xl text-text mt-4 mb-8">Languages</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {languages.map((lang) => (
                        <motion.div
                            key={lang.name}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <p className="font-body text-sm text-text mb-2">{lang.name}</p>
                            <div className="flex gap-1.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <div
                                        key={i}
                                        className={`w-3 h-3 rounded-full ${i < lang.level ? 'bg-accent' : 'bg-border'
                                            }`}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Awards */}
            <section className="max-w-7xl mx-auto px-6 py-24 border-t border-border">
                <SectionLabel number="06" text="AWARDS" />
                <h2 className="font-heading text-3xl text-text mt-4 mb-8">Recognition</h2>
                <ul className="space-y-4">
                    {[
                        'Emerging Leader Award — BCAS Student Union',
                        'Best Presenter — BCAS Expo',
                    ].map((award) => (
                        <motion.li
                            key={award}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3"
                        >
                            <span className="text-accent text-lg">◆</span>
                            <span className="font-body text-text">{award}</span>
                        </motion.li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
