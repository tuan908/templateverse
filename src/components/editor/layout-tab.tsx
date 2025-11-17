import { Button } from '@/components/ui/button'
import { GripVertical, Eye, EyeOff, Edit2, Plus } from 'lucide-react'

const sections = [
  { id: 1, name: 'Hero Section', visible: true },
  { id: 2, name: 'Features Grid', visible: true },
  { id: 3, name: 'Pricing Table', visible: true },
  { id: 4, name: 'CTA Banner', visible: false },
]

export function LayoutTab() {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {sections.map((section) => (
          <div
            key={section.id}
            className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition"
          >
            <GripVertical className="w-4 h-4 text-slate-400 cursor-grab" />
            <span className="flex-1 text-sm font-medium text-slate-700">{section.name}</span>
            <button className="p-1 hover:bg-slate-200 rounded">
              {section.visible ? (
                <Eye className="w-4 h-4 text-slate-600" />
              ) : (
                <EyeOff className="w-4 h-4 text-slate-400" />
              )}
            </button>
            <button className="p-1 hover:bg-slate-200 rounded">
              <Edit2 className="w-4 h-4 text-slate-600" />
            </button>
          </div>
        ))}
      </div>

      <Button variant="outline" size="sm" className="w-full gap-2">
        <Plus className="w-4 h-4" />
        Add Section
      </Button>
    </div>
  )
}
