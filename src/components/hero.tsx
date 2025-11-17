import { Button } from '@/components/ui/button'

export default function Hero() {
  return (
    <section className="w-full py-12 md:py-20 lg:py-28 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-2 flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
              Build niche-ready web templates in minutes.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Curated layouts, instant previews, performance insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-12">
              <Button
                size="lg"
                className="bg-teal-600 hover:bg-teal-700 text-white h-12 text-base"
              >
                Start building
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 text-base"
              >
                View templates
              </Button>
            </div>
          </div>

          {/* Mockup Image */}
          <div className="lg:col-span-1 w-full">
            <div className="relative w-full aspect-square bg-gradient-to-br from-secondary to-secondary rounded-2xl shadow-lg overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-block p-4 bg-teal-600/20 rounded-xl mb-3">
                    <div className="w-12 h-12 bg-teal-600 rounded-lg"></div>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">Template Preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
