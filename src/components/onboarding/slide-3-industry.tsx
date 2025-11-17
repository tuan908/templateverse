import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

interface Slide3Props {
  selectedIndustries: string[]
  setSelectedIndustries: (industries: string[]) => void
  onNext: () => void
  onPrev: () => void
}

const industries = [
  'Fitness', 'Wellness', 'SaaS', 'Retail', 'E-commerce',
  'Agency', 'Finance', 'Education', 'Healthcare', 'Consulting'
]

export default function OnboardingSlide3({
  selectedIndustries,
  setSelectedIndustries,
  onNext,
  onPrev,
}: Slide3Props) {
  const toggleIndustry = (industry: string) => {
    setSelectedIndustries(
      selectedIndustries.includes(industry)
        ? selectedIndustries.filter(i => i !== industry)
        : [...selectedIndustries, industry]
    )
  }

  return (
    <div className="w-full max-w-lg mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Question */}
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
          What industries interest you?
        </h2>
        <p className="text-slate-600">We'll highlight templates that match.</p>
      </div>

      {/* Industry Chips */}
      <div className="flex flex-wrap gap-2 justify-center">
        {industries.map((industry) => {
          const isSelected = selectedIndustries.includes(industry)
          return (
            <button
              key={industry}
              onClick={() => toggleIndustry(industry)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                isSelected
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {industry}
            </button>
          )
        })}
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-6">
        <Button
          onClick={onPrev}
          variant="outline"
          size="lg"
          className="flex-1 h-12"
        >
          Back
        </Button>
        <Button
          onClick={onNext}
          size="lg"
          className="flex-1 bg-teal-600 hover:bg-teal-700 text-white h-12"
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
