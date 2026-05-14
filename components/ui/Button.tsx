'use client'

import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useMagneticButton } from '@/lib/hooks/useMagneticButton'
import Link from 'next/link'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
    Pick<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel'> & {
    variant?: 'filled' | 'outlined'
    size?: 'sm' | 'md' | 'lg'
    asChild?: boolean
    href?: string
}

const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'filled', size = 'md', asChild, href, children, target, rel, ...props }, forwardedRef) => {
        const { ref: magneticRef, x, y, handleMouseMove, handleMouseLeave } = useMagneticButton()
        const shouldRenderLink = Boolean(href || asChild)

        const baseClasses = cn(
            'relative inline-flex items-center justify-center gap-2 font-label uppercase tracking-wider transition-all duration-300 rounded-sm',
            sizeClasses[size],
            variant === 'filled' && 'bg-accent text-black hover:bg-accent/90',
            variant === 'outlined' && 'border border-accent text-accent hover:bg-accent/10',
            className
        )

        if (shouldRenderLink && href) {
            return (
                <motion.div
                    ref={magneticRef}
                    style={{ x, y }}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    className="inline-block"
                >
                    <Link href={href} className={baseClasses} target={target} rel={rel}>
                        {children}
                    </Link>
                </motion.div>
            )
        }

        return (
            <motion.div
                ref={magneticRef}
                style={{ x, y }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="inline-block"
            >
                <button ref={forwardedRef} className={baseClasses} {...props}>
                    {children}
                </button>
            </motion.div>
        )
    }
)

Button.displayName = 'Button'
export { Button }
