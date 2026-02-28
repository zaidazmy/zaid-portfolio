'use client'

import { useState } from 'react'
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragEndEvent,
} from '@dnd-kit/core'
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    useSortable,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'

interface DraggableListProps<T extends { id: string }> {
    items: T[]
    renderItem: (item: T, index: number) => React.ReactNode
    onReorder: (items: T[]) => void
}

function SortableItem<T extends { id: string }>({
    item,
    index,
    renderItem,
}: {
    item: T
    index: number
    renderItem: (item: T, index: number) => React.ReactNode
}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: item.id })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    }

    return (
        <div ref={setNodeRef} style={style} className="flex items-center gap-3 bg-surface border border-border p-3">
            <button
                {...attributes}
                {...listeners}
                className="text-muted hover:text-text transition-colors flex-shrink-0"
            >
                <GripVertical className="w-4 h-4" />
            </button>
            <div className="flex-1 min-w-0">{renderItem(item, index)}</div>
        </div>
    )
}

export function DraggableList<T extends { id: string }>({
    items: initialItems,
    renderItem,
    onReorder,
}: DraggableListProps<T>) {
    const [items, setItems] = useState(initialItems)
    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    )

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event
        if (over && active.id !== over.id) {
            setItems((prev) => {
                const oldIndex = prev.findIndex((i) => i.id === active.id)
                const newIndex = prev.findIndex((i) => i.id === over.id)
                const newItems = arrayMove(prev, oldIndex, newIndex)
                onReorder(newItems)
                return newItems
            })
        }
    }

    return (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={items} strategy={verticalListSortingStrategy}>
                <div className="space-y-2">
                    {items.map((item, index) => (
                        <SortableItem key={item.id} item={item} index={index} renderItem={renderItem} />
                    ))}
                </div>
            </SortableContext>
        </DndContext>
    )
}
