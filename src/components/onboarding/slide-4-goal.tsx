import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

interface Slide4Props {
  selectedGoals: string[]
  setSelectedGoals: (goals: string[]) => void
  onNext: () => void
  onPrev: () => void
}

const goals = [
  { id: 'marketing', label: 'Launch a marketing site' },
  { id: 'redesign', label: 'Redesign existing site' },
  { id: 'templates', label: 'Build templates for clients' },
]

export default function OnboardingSlide4({
  selectedGoals,
  setSelectedGoals,
  onNext,
  onPrev,
}: Slide4Props) {
  const toggleGoal = (id: string) => {
    setSelectedGoals(
      selectedGoals.includes(id)
        ? selectedGoals.filter(g => g !== id)
        : [...selectedGoals, id]
    )
  }

  return (
    <div className="w-full max-w-lg mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Question */}
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
          What are your goals?
        </h2>
        <p className="text-slate-600">You can change these anytime.</p>
      </div>

      {/* Checkbox List */}
      <div className="space-y-3 bg-white rounded-xl p-6 border border-slate-200">
        {goals.map((goal) => (
          <label
            key={goal.id}
            className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-slate-50 transition"
          >
            <Checkbox
              checked={selectedGoals.includes(goal.id)}
              onCheckedChange={() => toggleGoal(goal.id)}
            />
            <span className="text-slate-700 font-medium">{goal.label}</span>
          </label>
        ))}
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
