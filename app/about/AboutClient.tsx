'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Award, Check, Clock } from 'lucide-react'
import { profile, experience, capabilities } from '@/lib/content/site'

const certifications = [
    { name: 'IBM Generative AI Engineering', note: 'In progress — expected October 2026', pending: true },
    { name: 'Introduction to Web Development (HTML, CSS, JS)', note: '', pending: false },
    { name: 'Getting Started with Git & GitHub', note: '', pending: false },
]

const languages = [
    { name: 'Tamil', level: 'Native / Bilingual', dots: 5 },
    { name: 'English', level: 'Professional Working', dots: 4 },
    { name: 'Sinhala', level: 'Working', dots: 2 },
]

const awards = [
    'Best Presenter (Software Section) — BCAS Expo 2023',
    'Emerging Leader Badge',
]

export function AboutClient() {
    return (
        <div className="pt-32">
            {/* Hero */}
            <section className="mx-auto max-w-content px-6 pb-16">
                <span className="section-label mb-6">About</span>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl font-display text-4xl font-semibold tracking-tight text-text md:text-6xl"
                >
                    I build the <span className="font-heading font-normal italic text-accent">content</span>{' '}
                    as well as the <span className="font-heading font-normal italic text-accent">container</span>.
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mt-6 max-w-2xl font-body text-base leading-relaxed text-muted md:text-lg"
                >
                    In most design roles the material arrives finished and the job is to make it look
                    right. The work I care about starts a step earlier — with the structure of the thing
                    being taught.
                </motion.p>
            </section>

            {/* Bio */}
            <section className="mx-auto max-w-content px-6 py-16">
                <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[380px_1fr] md:gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border"
                    >
                        <Image
                            src="/images/profile.png"
                            alt="Zaid Azmy"
                            fill
                            sizes="(max-width: 768px) 100vw, 380px"
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg to-transparent p-5">
                            <div className="font-display text-lg font-semibold text-text">{profile.name}</div>
                            <div className="font-label text-[10px] uppercase tracking-wider text-accent">
                                {profile.role}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {profile.bio.map((p, i) => (
                            <p
                                key={i}
                                className={
                                    i === 0
                                        ? 'font-heading text-xl leading-relaxed text-text md:text-2xl'
                                        : 'font-body text-base leading-relaxed text-muted'
                                }
                            >
                                {p}
                            </p>
                        ))}
                        <div className="flex flex-wrap gap-3 pt-2">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-label text-xs uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5"
                            >
                                Get in touch <ArrowUpRight className="h-4 w-4" />
                            </Link>
                            <a
                                href={profile.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-label text-xs uppercase tracking-wider text-text transition-colors hover:border-accent hover:text-accent"
                            >
                                LinkedIn
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* The path — stated plainly rather than left to be inferred */}
            <section className="mx-auto max-w-content px-6 py-16">
                <div className="rounded-2xl border border-border bg-surface p-8 md:p-10">
                    <span className="section-label mb-5">The short version of the path</span>
                    <p className="max-w-3xl font-heading text-lg leading-relaxed text-text md:text-xl">
                        Early on I moved fast through small companies — agency, in-house marketing, startup
                        operations, then a national organization. Each one added a layer: craft, marketing,
                        operations, systems. It showed me what I want to go deep in — design. That is why
                        I&apos;m looking for a role I can commit to for years.
                    </p>
                </div>
            </section>

            {/* Experience */}
            <section className="mx-auto max-w-content px-6 py-24">
                <span className="section-label mb-4">01 / Experience</span>
                <h2 className="mb-14 font-display text-3xl font-semibold tracking-tight text-text md:text-4xl">
                    Where the work was done
                </h2>
                <div className="relative">
                    <div className="absolute bottom-2 left-2 top-2 w-px bg-border md:left-3" />
                    <div className="space-y-10">
                        {experience.map((role, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.06 }}
                                className="relative pl-10 md:pl-14"
                            >
                                <div
                                    className={`absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-bg md:left-1 ${
                                        role.current ? 'bg-accent' : role.aside ? 'bg-border' : 'bg-muted'
                                    }`}
                                />
                                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                                    <h3
                                        className={`font-display font-semibold ${
                                            role.aside ? 'text-base text-muted' : 'text-xl text-text'
                                        }`}
                                    >
                                        {role.role} <span className="text-muted">· {role.org}</span>
                                    </h3>
                                    <span className="font-label text-[11px] uppercase tracking-wider text-faint">
                                        {role.period}
                                    </span>
                                </div>
                                <p
                                    className={`mt-2 max-w-2xl font-body leading-relaxed ${
                                        role.aside ? 'text-xs text-faint' : 'text-sm text-muted'
                                    }`}
                                >
                                    {role.summary}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Capabilities */}
            <section className="mx-auto max-w-content border-t border-border px-6 py-24">
                <span className="section-label mb-4">02 / Skills</span>
                <h2 className="mb-10 font-display text-3xl font-semibold tracking-tight text-text md:text-4xl">
                    What I bring
                </h2>
                <div className="flex flex-wrap gap-2.5">
                    {capabilities.map((c, i) => (
                        <motion.span
                            key={c}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.03 }}
                            className={`rounded-full border px-4 py-2 font-label text-[11px] uppercase tracking-wider ${
                                i < 3
                                    ? 'border-accent/50 bg-accent/10 text-accent'
                                    : 'border-border bg-surface text-text'
                            }`}
                        >
                            {c}
                        </motion.span>
                    ))}
                </div>
            </section>

            {/* Education + Certs */}
            <section className="mx-auto max-w-content border-t border-border px-6 py-24">
                <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
                    <div>
                        <span className="section-label mb-4">03 / Education</span>
                        <h2 className="mb-8 font-display text-3xl font-semibold tracking-tight text-text">
                            Education
                        </h2>
                        <div className="space-y-6">
                            <div className="border-l-2 border-accent pl-4">
                                <h3 className="font-display text-lg font-semibold text-text">
                                    Pearson BTEC HND — Computer Software Engineering
                                </h3>
                                <p className="font-body text-sm text-muted">
                                    British College of Applied Studies · 2022–2023
                                </p>
                            </div>
                            <div className="border-l-2 border-border pl-4">
                                <h3 className="font-display text-lg font-semibold text-text">
                                    High School Diploma — Science
                                </h3>
                                <p className="font-body text-sm text-muted">Zahira College Mawanella</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <span className="section-label mb-4">04 / Certifications</span>
                        <h2 className="mb-8 font-display text-3xl font-semibold tracking-tight text-text">
                            Certifications
                        </h2>
                        <ul className="space-y-3">
                            {certifications.map((c) => (
                                <li key={c.name} className="flex items-start gap-3 font-body text-sm text-text">
                                    {c.pending ? (
                                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                                    ) : (
                                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                                    )}
                                    <span>
                                        {c.name}
                                        {c.note && (
                                            <span className="block font-label text-[10px] uppercase tracking-wider text-faint">
                                                {c.note}
                                            </span>
                                        )}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Languages + Awards */}
            <section className="mx-auto max-w-content border-t border-border px-6 py-24">
                <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
                    <div>
                        <span className="section-label mb-4">05 / Languages</span>
                        <h2 className="mb-8 font-display text-3xl font-semibold tracking-tight text-text">
                            Languages
                        </h2>
                        <div className="space-y-5">
                            {languages.map((lang) => (
                                <div key={lang.name} className="flex items-center justify-between">
                                    <div>
                                        <div className="font-body text-sm text-text">{lang.name}</div>
                                        <div className="font-label text-[10px] uppercase tracking-wider text-faint">
                                            {lang.level}
                                        </div>
                                    </div>
                                    <div className="flex gap-1.5">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <div
                                                key={i}
                                                className={`h-2.5 w-2.5 rounded-full ${
                                                    i < lang.dots ? 'bg-accent' : 'bg-border'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <span className="section-label mb-4">06 / Recognition</span>
                        <h2 className="mb-8 font-display text-3xl font-semibold tracking-tight text-text">
                            Recognition
                        </h2>
                        <ul className="space-y-4">
                            {awards.map((a) => (
                                <li key={a} className="flex items-start gap-3">
                                    <Award className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                                    <span className="font-body text-text">{a}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    )
}
