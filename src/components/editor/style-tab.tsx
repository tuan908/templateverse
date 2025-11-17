import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'

export function StyleTab() {
  const colors = ['#14B8A6', '#06B6D4', '#0EA5E9', '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899']

  return (
    <div className="space-y-6">
      {/* Color Palette */}
      <div>
        <Label className="text-xs font-semibold text-slate-700 mb-3 block">Color Palette</Label>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <button
              key={color}
              className="w-10 h-10 rounded-lg border-2 border-slate-200 hover:border-slate-400 transition"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      </div>

      {/* Font Selector */}
      <div>
        <Label className="text-xs font-semibold text-slate-700 mb-2 block">Font Family</Label>
        <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
          <option>Geist Sans</option>
          <option>Inter</option>
          <option>Roboto</option>
          <option>Playfair Display</option>
        </select>
      </div>

      {/* Spacing Slider */}
      <div>
        <Label className="text-xs font-semibold text-slate-700 mb-3 block">Spacing</Label>
        <Slider defaultValue={[5]} min={0} max={10} step={1} className="mb-2" />
        <p className="text-xs text-slate-600">Adjust padding and margins</p>
      </div>
    </div>
  )
}
