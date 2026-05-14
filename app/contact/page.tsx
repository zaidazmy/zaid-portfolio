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
        <div className="pt-24">
            <section className="max-w-7xl mx-auto px-6 py-16 border-b border-border">
                <h1 className="font-display text-6xl md:text-8xl text-text">Contact</h1>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Left */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <p className="font-heading text-3xl italic text-text mb-8 leading-relaxed">
                            Let&apos;s build something great.
                        </p>

                        <div className="space-y-4 mb-8">
                            <a
                                href="mailto:zaidazmy@email.com"
                                className="block font-body text-sm text-accent hover:text-accent/80 transition-colors"
                            >
                                zaidazmy@email.com
                            </a>
                            <a
                                href="tel:+94760448858"
                                className="block font-body text-sm text-accent hover:text-accent/80 transition-colors"
                            >
                                +94 76 044 8858
                            </a>
                            <a
                                href="https://linkedin.com/in/zaidazmy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block font-body text-sm text-accent hover:text-accent/80 transition-colors"
                            >
                                linkedin.com/in/zaidazmy
                            </a>
                        </div>

                        <p className="font-body text-sm text-text mb-2">
                            Based in Sri Lanka · Working worldwide
                        </p>
                        <p className="font-label text-[11px] uppercase tracking-wider text-muted">
                            Responds within 24 hours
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
                                        Project Type
                                    </label>
                                    <select
                                        {...register('project_type')}
                                        className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent transition-colors appearance-none"
                                    >
                                        <option value="">Select project type</option>
                                        <option value="Brand Identity">Brand Identity</option>
                                        <option value="Digital Marketing">Digital Marketing</option>
                                        <option value="UI/UX Design">UI/UX Design</option>
                                        <option value="Creative Direction">Creative Direction</option>
                                        <option value="Motion & Video">Motion & Video</option>
                                        <option value="Consulting">Consulting</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    {errors.project_type && (
                                        <p className="font-body text-xs text-red-400 mt-1">{errors.project_type.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">
                                        Budget Range
                                    </label>
                                    <select
                                        {...register('budget')}
                                        className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent transition-colors appearance-none"
                                    >
                                        <option value="">Select budget range</option>
                                        <option value="Under $500">Under $500</option>
                                        <option value="$500 - $1,000">$500 – $1,000</option>
                                        <option value="$1,000 - $3,000">$1,000 – $3,000</option>
                                        <option value="$3,000 - $5,000">$3,000 – $5,000</option>
                                        <option value="$5,000+">$5,000+</option>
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
                                        placeholder="Tell me about your project..."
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
                                    className="w-full bg-accent text-black py-4 font-label uppercase tracking-wider text-sm hover:bg-accent/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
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
