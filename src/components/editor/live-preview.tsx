import { Monitor } from 'lucide-react'

export default function LivePreview() {
  return (
    <div className="flex-1 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      {/* Browser Chrome */}
      <div className="bg-slate-100 border-b border-slate-200 px-4 py-3 flex items-center gap-3">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-slate-400" />
          <div className="w-3 h-3 rounded-full bg-slate-400" />
          <div className="w-3 h-3 rounded-full bg-slate-400" />
        </div>
        <div className="flex-1 text-center">
          <p className="text-xs text-slate-600">preview.templateverse.com</p>
        </div>
      </div>

      {/* Preview Content */}
      <div className="flex-1 overflow-auto bg-gradient-to-b from-white via-slate-50 to-white flex items-center justify-center p-8">
        <div className="text-center max-w-sm">
          <div className="h-12 bg-gradient-to-r from-teal-200 to-teal-100 rounded-lg mb-4 animate-pulse" />
          <div className="h-4 bg-slate-200 rounded mb-3 animate-pulse" />
          <div className="h-4 bg-slate-200 rounded mb-4 animate-pulse w-4/5 mx-auto" />
          <div className="flex gap-3 justify-center pt-4">
            <div className="h-10 w-24 bg-teal-600 rounded-lg animate-pulse" />
            <div className="h-10 w-24 bg-slate-200 rounded-lg animate-pulse" />
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="bg-slate-100 border-t border-slate-200 px-4 py-3 flex justify-between items-center text-xs">
        <span className="text-slate-600">Performance</span>
        <span className="text-slate-600">Accessibility</span>
      </div>
    </div>
  )
}
