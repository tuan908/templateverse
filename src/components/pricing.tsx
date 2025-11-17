'use client'

import { ChevronRight, Zap, Globe, Store, PenTool, Briefcase, Music } from 'lucide-react'
import { Button } from '@/components/ui/button'

const industries = [
  { id: 1, icon: Zap, name: 'SaaS', tagline: 'Modern SaaS dashboards' },
  { id: 2, icon: Globe, name: 'Agency', tagline: 'Creative portfolios' },
  { id: 3, icon: Store, name: 'E-commerce', tagline: 'Product showcases' },
  { id: 4, icon: PenTool, name: 'Design', tagline: 'Design studios' },
  { id: 5, icon: Briefcase, name: 'Consulting', tagline: 'Professional sites' },
  { id: 6, icon: Music, name: 'Entertainment', tagline: 'Media portfolios' },
]

export default function IndustriesCarousel() {
  return (
    <section className="w-full py-12 md:py-20 px-4 md:px-6 lg:px-8 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Featured Industries
          </h2>
          <p className="text-muted-foreground">
            Explore templates built for your niche
          </p>
        </div>

        {/* Horizontal Scrollable Carousel */}
        <div className="overflow-x-auto pb-4 -mx-4 px-4 md:mx-0 md:px-0">
          <div className="flex gap-4 md:gap-6 min-w-min">
            {industries.map((industry) => {
              const Icon = industry.icon
              return (
                <div
                  key={industry.id}
                  className="flex-shrink-0 w-72 md:w-80 p-6 bg-background rounded-xl border border-border hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-teal-600/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-teal-600" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {industry.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {industry.tagline}
                  </p>
                  <Button variant="link" size="sm" className="text-teal-600 hover:text-teal-700 p-0">
                    See templates <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
