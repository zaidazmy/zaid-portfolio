import { cn } from '@/lib/utils'

interface Column<T> {
    key: string
    label: string
    render?: (item: T) => React.ReactNode
    className?: string
}

interface DataTableProps<T> {
    columns: Column<T>[]
    data: T[]
    onRowClick?: (item: T) => void
}

export function DataTable<T extends Record<string, unknown>>({ columns, data, onRowClick }: DataTableProps<T>) {
    return (
        <div className="overflow-x-auto border border-border">
            <table className="w-full">
                <thead>
                    <tr className="border-b border-border bg-surface-2">
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                className={cn(
                                    'text-left px-4 py-3 font-label text-[10px] uppercase tracking-wider text-muted',
                                    col.className
                                )}
                            >
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="text-center py-12 text-muted font-body text-sm">
                                No data found.
                            </td>
                        </tr>
                    ) : (
                        data.map((item, i) => (
                            <tr
                                key={i}
                                className={cn(
                                    'border-b border-border transition-colors',
                                    i % 2 === 0 ? 'bg-surface' : 'bg-surface-2',
                                    onRowClick && 'hover:bg-surface-2/80 cursor-pointer'
                                )}
                                onClick={() => onRowClick?.(item)}
                            >
                                {columns.map((col) => (
                                    <td key={col.key} className={cn('px-4 py-3 font-body text-sm text-text', col.className)}>
                                        {col.render ? col.render(item) : String(item[col.key] ?? '')}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    )
}
