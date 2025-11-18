'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

const testimonials = [
  {
    id: 1,
    quote: 'Templateverse cut our design time in half. We went from concept to launch in days, not weeks.',
    author: 'Sarah Chen',
    role: 'Design Director, CreativeStudio',
    avatar: '/diverse-group-avatars.png',
  },
  {
    id: 2,
    quote: 'The performance insights are game-changing. We optimized our templates and saw immediate results.',
    author: 'Marcus Johnson',
    role: 'CEO, TechVentures',
    avatar: '/diverse-group-avatars.png',
  },
  {
    id: 3,
    quote: 'Finally, a template builder that respects accessibility. Our sites now pass WCAG AA without extra work.',
    author: 'Elena Rodriguez',
    role: 'Lead Developer, AccessFirst',
    avatar: '/diverse-group-avatars.png',
  },
]

export default function Testimonials() {
  const [currentIdx, setCurrentIdx] = useState(0)

  const next = () => {
    setCurrentIdx((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="w-full py-12 md:py-20 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Loved by Builders
          </h2>
          <p className="text-lg text-muted-foreground">
            See what our users have to say
          </p>
        </div>

        {/* Mobile: Scrollable Cards */}
        <div className="md:hidden overflow-x-auto pb-4 -mx-4 px-4">
          <div className="flex gap-4 min-w-min snap-x snap-mandatory">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex-shrink-0 w-80 p-6 bg-secondary rounded-xl border border-border snap-center"
              >
                <p className="text-foreground mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {testimonial.author}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: Grid with Navigation */}
        <div className="hidden md:grid grid-cols-3 gap-6 mb-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="p-6 bg-secondary rounded-xl border border-border"
            >
              <p className="text-foreground mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons - Mobile Only */}
        <div className="md:hidden flex justify-center gap-2">
          <Button
            size="icon"
            variant="outline"
            onClick={prev}
            className="h-10 w-10"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="outline"
            onClick={next}
            className="h-10 w-10"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
