import { Zap, Palette, TrendingUp, Lock } from 'lucide-react'

const features = [
  {
    id: 1,
    icon: Zap,
    title: 'Instant Previews',
    description: 'See your changes live as you build, with real-time rendering and instant feedback.',
  },
  {
    id: 2,
    icon: Palette,
    title: 'Customization',
    description: 'Full control over colors, fonts, layouts, and components without writing code.',
  },
  {
    id: 3,
    icon: TrendingUp,
    title: 'Performance Insights',
    description: 'Built-in analytics showing performance scores, accessibility ratings, and SEO tips.',
  },
  {
    id: 4,
    icon: Lock,
    title: 'Secure Export',
    description: 'Export clean, optimized code ready for production with no bloat or dependencies.',
  },
]

export default function FeatureHighlights() {
  return (
    <section className="w-full py-12 md:py-20 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Powerful Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build professional templates faster
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.id}
                className="flex flex-col items-start p-6 bg-secondary rounded-xl border border-border hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-teal-600/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-lg">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
