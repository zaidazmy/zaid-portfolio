'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

export function CtaSection() {
    return (
        <section className="bg-accent py-24 md:py-32">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-display text-5xl md:text-7xl text-black mb-6"
                >
                    Have a project in mind?
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="font-body text-black/70 text-lg mb-10 max-w-xl mx-auto"
                >
                    Let&apos;s collaborate and build something that makes an impact.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <Button
                        variant="filled"
                        size="lg"
                        asChild
                        href="/contact"
                        className="bg-black text-accent hover:bg-black/90"
                    >
                        Start a Project →
                    </Button>
                </motion.div>
            </div>
        </section>
    )
}
