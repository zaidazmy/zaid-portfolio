'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Send, CheckCircle, Loader2 } from 'lucide-react'
import type { ContactFormData } from '@/types'

const schema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Valid email is required'),
    project_type: z.string().min(1, 'Please select a project type'),
    budget: z.string().min(1, 'Please select a budget range'),
    message: z.string().min(20, 'Message must be at least 20 characters'),
})

export default function ContactPage() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>({
        resolver: zodResolver(schema),
    })

    const onSubmit = async (data: ContactFormData) => {
        setStatus('loading')
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })
            const result = await res.json().catch(() => ({}))
            if (!res.ok) throw new Error(result.error || 'Message failed.')
            reset()
            setStatus('success')
        } catch {
            setStatus('error')
        }
    }

    return (
        <div className="pt-32">
            <section className="max-w-content mx-auto px-6 pb-8">
                <span className="section-label mb-6">Contact</span>
                <h1 className="max-w-3xl font-display text-5xl md:text-7xl font-semibold tracking-tight text-text">
                    Let&apos;s make it{' '}
                    <span className="font-heading font-normal italic text-accent">teachable</span>.
                </h1>
                <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-muted md:text-lg">
                    Open to UI/product design, instructional design and brand design roles from March
                    2027 — Colombo or fully remote. Available for fixed-price freelance projects now.
                </p>
            </section>

            <section className="max-w-content mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Left */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <p className="font-heading text-2xl md:text-3xl italic text-muted mb-8 leading-relaxed max-w-md">
                            A role, a curriculum, an identity, or a document that has to represent you
                            for years — tell me about the work.
                        </p>

                        <div className="space-y-3 mb-8">
                            <a
                                href="mailto:zaidmazmy@gmail.com"
                                className="block font-body text-sm text-accent hover:text-accent/80 transition-colors"
                            >
                                zaidmazmy@gmail.com
                            </a>
                            <a
                                href="tel:+94760448858"
                                className="block font-body text-sm text-accent hover:text-accent/80 transition-colors"
                            >
                                +94 76 044 8858
                            </a>
                            <a
                                href="https://www.linkedin.com/in/zaidazmy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block font-body text-sm text-accent hover:text-accent/80 transition-colors"
                            >
                                linkedin.com/in/zaidazmy
                            </a>
                            <a
                                href="https://hiracircle.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block font-body text-sm text-jade hover:text-jade/80 transition-colors"
                            >
                                hiracircle.com — side project
                            </a>
                        </div>

                        <p className="font-body text-sm text-text mb-2">
                            Mawanella, Sri Lanka · Colombo or fully remote
                        </p>
                        <p className="font-label text-[11px] uppercase tracking-wider text-muted">
                            Roles from March 2027 · Freelance now · Replies within 24 hours
                        </p>
                    </motion.div>

                    {/* Right - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        {status === 'success' ? (
                            <div className="flex flex-col items-center justify-center text-center py-20">
                                <CheckCircle className="w-12 h-12 text-accent mb-4" />
                                <h3 className="font-heading text-2xl text-text mb-2">Message sent!</h3>
                                <p className="font-body text-sm text-muted">
                                    Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div>
                                    <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">
                                        Name
                                    </label>
                                    <input
                                        {...register('name')}
                                        className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                                        placeholder="Your name"
                                    />
                                    {errors.name && (
                                        <p className="font-body text-xs text-red-400 mt-1">{errors.name.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">
                                        Email
                                    </label>
                                    <input
                                        {...register('email')}
                                        type="email"
                                        className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                                        placeholder="your@email.com"
                                    />
                                    {errors.email && (
                                        <p className="font-body text-xs text-red-400 mt-1">{errors.email.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">
                                        What this is about
                                    </label>
                                    <select
                                        {...register('project_type')}
                                        className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent transition-colors appearance-none"
                                    >
                                        <option value="">Select what this is about</option>
                                        <option value="Full-time role">Full-time role (from March 2027)</option>
                                        <option value="Learning materials &amp; curriculum">Learning materials &amp; curriculum</option>
                                        <option value="Brand identity">Brand identity</option>
                                        <option value="UI / product design">UI / product design</option>
                                        <option value="Document &amp; publication design">Document &amp; publication design</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    {errors.project_type && (
                                        <p className="font-body text-xs text-red-400 mt-1">{errors.project_type.message}</p>
                                    )}
                                </div>

                                <div>
                                    {/* Stored in the `budget` column, which predates the repositioning:
                                        the field now carries a timeline rather than a figure. */}
                                    <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">
                                        Timeline
                                    </label>
                                    <select
                                        {...register('budget')}
                                        className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent transition-colors appearance-none"
                                    >
                                        <option value="">Select a timeline</option>
                                        <option value="As soon as possible">As soon as possible</option>
                                        <option value="Within a month">Within a month</option>
                                        <option value="One to three months">One to three months</option>
                                        <option value="From March 2027">From March 2027</option>
                                        <option value="Just exploring">Just exploring</option>
                                    </select>
                                    {errors.budget && (
                                        <p className="font-body text-xs text-red-400 mt-1">{errors.budget.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        {...register('message')}
                                        rows={5}
                                        className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors resize-none"
                                        placeholder="What are you trying to teach, explain or represent?"
                                    />
                                    {errors.message && (
                                        <p className="font-body text-xs text-red-400 mt-1">{errors.message.message}</p>
                                    )}
                                </div>

                                {status === 'error' && (
                                    <p className="font-body text-sm text-red-400">
                                        Something went wrong. Please try again or email directly.
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="w-full bg-accent text-bg py-4 rounded-full font-label uppercase tracking-wider text-sm hover:bg-accent/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    {status === 'loading' ? (
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <>
                                            Send Message <Send className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
