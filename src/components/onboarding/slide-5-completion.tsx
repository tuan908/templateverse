import { Button } from '@/components/ui/button'
import { CheckCircle2, Users } from 'lucide-react'

interface Slide5Props {
  onComplete: () => void
  onPrev: () => void
}

export default function OnboardingSlide5({ onComplete, onPrev }: Slide5Props) {
  return (
    <div className="w-full max-w-md mx-auto text-center space-y-6 animate-in fade-in duration-500">
      {/* Checkmark Illustration */}
      <div className="flex justify-center">
        <div className="relative w-24 h-24 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center shadow-xl animate-bounce" style={{ animationDuration: '2s' }}>
          <CheckCircle2 className="w-12 h-12 text-white" />
        </div>
      </div>

      {/* Message */}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
          All set!
        </h2>
        <p className="text-base md:text-lg text-slate-600">
          Your tailored gallery is ready.
        </p>
      </div>

      {/* Buttons */}
      <div className="space-y-3 pt-8">
        <Button
          onClick={onComplete}
          size="lg"
          className="w-full bg-teal-600 hover:bg-teal-700 text-white text-base h-12 rounded-lg"
        >
          Open builder
        </Button>
        <Button
          variant="ghost"
          size="lg"
          className="w-full text-teal-600 hover:text-teal-700 h-12"
        >
          <Users className="mr-2 w-5 h-5" />
          Invite teammates
        </Button>
      </div>
    </div>
  )
}
