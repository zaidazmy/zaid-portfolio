export interface Project {
    id: string
    slug: string
    title: string
    tagline?: string
    description?: string
    category: string[]
    tags: string[]
    cover_url?: string
    images: string[]
    client?: string
    year?: number
    live_url?: string
    format?: string
    featured: boolean
    published: boolean
    sort_order: number
    created_at: string
    updated_at: string
}

export interface BlogPost {
    id: string
    slug: string
    title: string
    excerpt?: string
    content?: string
    cover_url?: string
    category?: string
    tags: string[]
    reading_time?: number
    featured: boolean
    published: boolean
    views: number
    sort_order: number
    published_at?: string
    created_at: string
    updated_at: string
}

export interface BlogCategory {
    id: string
    name: string
    slug: string
    description?: string
    sort_order: number
}

export interface Service {
    id: string
    title: string
    description?: string
    deliverables: string[]
    price_label?: string
    icon?: string
    published: boolean
    sort_order: number
}

export interface Testimonial {
    id: string
    name: string
    role?: string
    company?: string
    quote: string
    avatar_url?: string
    published: boolean
    sort_order: number
}

export interface SiteSettings {
    hero_headline: string
    hero_subtext: string
    open_to_work: string
    availability_text: string
    resume_url: string
    meta_description: string
    blog_headline: string
    blog_subtext: string
}

export interface ContactFormData {
    name: string
    email: string
    project_type: string
    budget: string
    message: string
}
