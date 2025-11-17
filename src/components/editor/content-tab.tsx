import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Zap } from 'lucide-react'

export function ContentTab() {
  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs font-semibold text-slate-700 block mb-2">Hero Headline</label>
        <Input placeholder="Enter headline..." defaultValue="Build amazing websites" />
      </div>

      <div>
        <label className="text-xs font-semibold text-slate-700 block mb-2">Subtext</label>
        <Textarea placeholder="Enter subtext..." defaultValue="Create professional templates in minutes" rows={3} />
      </div>

      <div>
        <label className="text-xs font-semibold text-slate-700 block mb-2">CTA Button</label>
        <Input placeholder="Button text..." defaultValue="Get Started" />
      </div>

      <Button variant="outline" size="sm" className="w-full gap-2">
        <Zap className="w-4 h-4" />
        Improve copy
      </Button>
    </div>
  )
}
