'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import ImageExt from '@tiptap/extension-image'
import LinkExt from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'
import CharacterCount from '@tiptap/extension-character-count'
import Youtube from '@tiptap/extension-youtube'
import {
    Bold, Italic, Heading1, Heading2, Heading3, List, ListOrdered,
    Quote as QuoteIcon, Code, Minus, Link2, ImageIcon, Youtube as YoutubeIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface RichEditorProps {
    initialContent?: string
    onChange: (html: string) => void
    placeholder?: string
    minHeight?: string
}

export function RichEditor({
    initialContent = '',
    onChange,
    placeholder = 'Start writing...',
    minHeight = '300px',
}: RichEditorProps) {
    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit.configure({
                heading: { levels: [1, 2, 3] },
            }),
            ImageExt,
            LinkExt.configure({ openOnClick: false }),
            Placeholder.configure({ placeholder }),
            CharacterCount,
            Youtube.configure({ width: 640, height: 360 }),
        ],
        content: initialContent,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML())
        },
        editorProps: {
            attributes: {
                class: 'tiptap focus:outline-none',
                style: `min-height: ${minHeight}`,
            },
        },
    })

    if (!editor) return null

    const addLink = () => {
        const url = window.prompt('URL')
        if (url) {
            editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
        }
    }

    const addImage = () => {
        const url = window.prompt('Image URL')
        if (url) {
            editor.chain().focus().setImage({ src: url }).run()
        }
    }

    const addYoutube = () => {
        const url = window.prompt('YouTube URL')
        if (url) {
            editor.chain().focus().setYoutubeVideo({ src: url }).run()
        }
    }

    const ToolButton = ({
        onClick,
        active,
        children,
        title,
    }: {
        onClick: () => void
        active?: boolean
        children: React.ReactNode
        title: string
    }) => (
        <button
            type="button"
            onClick={onClick}
            title={title}
            className={cn(
                'p-2 rounded-sm transition-colors',
                active ? 'bg-accent text-black' : 'text-muted hover:bg-surface-2 hover:text-text'
            )}
        >
            {children}
        </button>
    )

    return (
        <div className="border border-border bg-surface">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-0.5 p-2 border-b border-border">
                <ToolButton onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive('bold')} title="Bold">
                    <Bold className="w-4 h-4" />
                </ToolButton>
                <ToolButton onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive('italic')} title="Italic">
                    <Italic className="w-4 h-4" />
                </ToolButton>
                <div className="w-px h-5 bg-border mx-1" />
                <ToolButton onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} active={editor.isActive('heading', { level: 1 })} title="H1">
                    <Heading1 className="w-4 h-4" />
                </ToolButton>
                <ToolButton onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive('heading', { level: 2 })} title="H2">
                    <Heading2 className="w-4 h-4" />
                </ToolButton>
                <ToolButton onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive('heading', { level: 3 })} title="H3">
                    <Heading3 className="w-4 h-4" />
                </ToolButton>
                <div className="w-px h-5 bg-border mx-1" />
                <ToolButton onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive('bulletList')} title="Bullet List">
                    <List className="w-4 h-4" />
                </ToolButton>
                <ToolButton onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive('orderedList')} title="Ordered List">
                    <ListOrdered className="w-4 h-4" />
                </ToolButton>
                <ToolButton onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive('blockquote')} title="Blockquote">
                    <QuoteIcon className="w-4 h-4" />
                </ToolButton>
                <ToolButton onClick={() => editor.chain().focus().toggleCodeBlock().run()} active={editor.isActive('codeBlock')} title="Code Block">
                    <Code className="w-4 h-4" />
                </ToolButton>
                <ToolButton onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Horizontal Rule">
                    <Minus className="w-4 h-4" />
                </ToolButton>
                <div className="w-px h-5 bg-border mx-1" />
                <ToolButton onClick={addLink} active={editor.isActive('link')} title="Link">
                    <Link2 className="w-4 h-4" />
                </ToolButton>
                <ToolButton onClick={addImage} title="Image">
                    <ImageIcon className="w-4 h-4" />
                </ToolButton>
                <ToolButton onClick={addYoutube} title="YouTube">
                    <YoutubeIcon className="w-4 h-4" />
                </ToolButton>
            </div>

            {/* Editor */}
            <EditorContent editor={editor} />

            {/* Character Count */}
            <div className="px-4 py-2 border-t border-border flex justify-end">
                <span className="font-label text-[10px] text-muted">
                    {editor.storage.characterCount.characters()} characters
                    {' · '}
                    {editor.storage.characterCount.words()} words
                </span>
            </div>
        </div>
    )
}
