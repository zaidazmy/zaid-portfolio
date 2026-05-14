import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
            <h2 className="font-display text-6xl md:text-8xl text-accent mb-4">404</h2>
            <p className="font-heading text-xl md:text-2xl text-text mb-8">Page Not Found</p>
            <p className="text-muted mb-10 max-w-md font-body text-sm">
                The project or page you are looking for does not exist or is currently unpublished.
            </p>
            <Link
                href="/"
                className="bg-surface-2 border border-border px-8 py-3 font-label uppercase text-sm tracking-wider hover:border-accent transition-colors text-text"
            >
                Return Home
            </Link>
        </div>
    )
}
