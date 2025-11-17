import { Button } from '@/components/ui/button'
import { Briefcase, Users, Zap, HelpCircle, Check } from 'lucide-react'

interface Slide2Props {
  selectedRole: string | null
  setSelectedRole: (role: string) => void
  onNext: () => void
  onPrev: () => void
}

const roles = [
  { id: 'agency', label: 'Agency', icon: Users, description: 'Building for clients' },
  { id: 'freelancer', label: 'Freelancer', icon: Briefcase, description: 'Independent work' },
  { id: 'founder', label: 'Founder', icon: Zap, description: 'Starting my project' },
  { id: 'other', label: 'Other', icon: HelpCircle, description: 'Something else' },
]

export default function OnboardingSlide2({ selectedRole, setSelectedRole, onNext, onPrev }: Slide2Props) {
  return (
    <div className="w-full max-w-lg mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Question */}
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
          What best describes you?
        </h2>
        <p className="text-slate-600">We'll tailor templates to your needs.</p>
      </div>

      {/* Role Options */}
      <div className="space-y-3">
        {roles.map((role) => {
          const Icon = role.icon
          const isSelected = selectedRole === role.id
          return (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                isSelected
                  ? 'border-teal-600 bg-teal-50'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className={`p-3 rounded-lg ${isSelected ? 'bg-teal-600' : 'bg-slate-100'}`}>
                <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-slate-600'}`} />
              </div>
              <div className="flex-1 text-left">
                <p className={`font-semibold ${isSelected ? 'text-teal-600' : 'text-slate-900'}`}>
                  {role.label}
                </p>
                <p className="text-sm text-slate-600">{role.description}</p>
              </div>
              {isSelected && (
                <Check className="w-5 h-5 text-teal-600" />
              )}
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
          disabled={!selectedRole}
          size="lg"
          className="flex-1 bg-teal-600 hover:bg-teal-700 text-white h-12 disabled:opacity-50"
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
