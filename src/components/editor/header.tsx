import { ArrowLeft, MoreVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface EditorHeaderProps {
  onExport: () => void
}

export default function EditorHeader({ onExport }: EditorHeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 md:px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-slate-900">Modern SaaS Landing</h1>
            <p className="text-xs md:text-sm text-slate-600">Performance 92 • Accessibility A-</p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          <Button
            onClick={onExport}
            size="sm"
            className="bg-teal-600 hover:bg-teal-700 text-white hidden sm:inline"
          >
            Export
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onExport}>Export</DropdownMenuItem>
              <DropdownMenuItem>Save as Draft</DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
