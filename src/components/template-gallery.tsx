'use client'

import { useState } from 'react'
import { ChevronDown, Eye, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const templates = [
  {
    id: 1,
    title: 'Modern SaaS Dashboard',
    industry: 'SaaS',
    style: 'Modern',
    color: 'Teal',
    image: '/general-data-dashboard.png',
  },
  {
    id: 2,
    title: 'Creative Agency',
    industry: 'Agency',
    style: 'Minimal',
    color: 'Slate',
    image: '/diverse-agency-team.png',
  },
  {
    id: 3,
    title: 'E-commerce Store',
    industry: 'E-commerce',
    style: 'Bold',
    color: 'Purple',
    image: '/ecommerce-concept.png',
  },
  {
    id: 4,
    title: 'Design Portfolio',
    industry: 'Design',
    style: 'Modern',
    color: 'Blue',
    image: '/creative-portfolio-layout.png',
  },
  {
    id: 5,
    title: 'Consulting Firm',
    industry: 'Consulting',
    style: 'Professional',
    color: 'Navy',
    image: '/consulting-meeting.png',
  },
  {
    id: 6,
    title: 'Music Studio',
    industry: 'Entertainment',
    style: 'Modern',
    color: 'Purple',
    image: '/diverse-group-making-music.png',
  },
]

export default function TemplateGallery() {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  return (
    <section className="w-full py-12 md:py-20 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Template Gallery
          </h2>
          <p className="text-muted-foreground">
            Browse and customize templates for your next project
          </p>
        </div>

        {/* Filter Bar - Mobile Dropdown, Desktop Sidebar */}
        <div className="mb-8 md:mb-12 flex flex-col md:flex-row gap-4 md:gap-8">
          {/* Mobile Filter Dropdown */}
          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-between">
                  Filter <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-full max-w-xs">
                <DropdownMenuItem>Industry</DropdownMenuItem>
                <DropdownMenuItem>Style</DropdownMenuItem>
                <DropdownMenuItem>Color</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Desktop Filter Sidebar */}
          <div className="hidden md:block w-full md:w-48 space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2 text-sm">Industry</h3>
              <div className="space-y-2">
                {['SaaS', 'Agency', 'E-commerce'].map((item) => (
                  <label key={item} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2 text-sm">Style</h3>
              <div className="space-y-2">
                {['Modern', 'Minimal', 'Bold'].map((item) => (
                  <label key={item} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className="bg-secondary rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow group"
                >
                  {/* Template Image */}
                  <div className="aspect-video bg-muted relative overflow-hidden">
                    <img
                      src={template.image || "/placeholder.svg"}
                      alt={template.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>

                  {/* Template Info */}
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                      {template.title}
                    </h3>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800">
                        {template.industry}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-muted-foreground">
                        {template.style}
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Eye className="w-4 h-4 mr-1" /> Preview
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
                      >
                        <Zap className="w-4 h-4 mr-1" /> Use
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
