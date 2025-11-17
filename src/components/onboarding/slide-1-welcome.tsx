import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

interface Slide1Props {
  onNext: () => void
  onSkip: () => void
}

export default function OnboardingSlide1({ onNext, onSkip }: Slide1Props) {
  return (
    <div className="w-full max-w-md mx-auto text-center space-y-6 animate-in fade-in duration-500">
      {/* Icon */}
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-teal-600 rounded-3xl flex items-center justify-center shadow-lg">
          <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
          </svg>
        </div>
      </div>

      {/* Headline */}
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2 text-balance">
          Welcome to Templateverse
        </h1>
        <p className="text-base md:text-lg text-slate-600">
          Let's personalize your builder.
        </p>
      </div>

      {/* Buttons */}
      <div className="space-y-3 pt-8">
        <Button
          onClick={onNext}
          size="lg"
          className="w-full bg-teal-600 hover:bg-teal-700 text-white text-base h-12 rounded-lg"
        >
          Get started
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
        <button
          onClick={onSkip}
          className="w-full text-teal-600 hover:text-teal-700 text-sm font-medium transition"
        >
          Skip setup
        </button>
      </div>
    </div>
  )
}
