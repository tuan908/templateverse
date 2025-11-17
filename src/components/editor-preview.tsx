'use client'

import { useState } from 'react'
import { ChevronDown, Zap, Eye } from 'lucide-react'

const sections = [
  { id: 1, name: 'Hero', icon: '🎯' },
  { id: 2, name: 'Features', icon: '✨' },
  { id: 3, name: 'Testimonials', icon: '💬' },
  { id: 4, name: 'Pricing', icon: '💳' },
  { id: 5, name: 'CTA', icon: '🚀' },
]

export default function EditorPreview() {
  const [activeTab, setActiveTab] = useState<'sections' | 'preview'>('preview')
  const [expandedSection, setExpandedSection] = useState<number | null>(null)

  return (
    <section className="w-full py-12 md:py-20 px-4 md:px-6 lg:px-8 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Live Editor Preview
          </h2>
          <p className="text-muted-foreground">
            Build and preview your template in real-time
          </p>
        </div>

        {/* Tab Switcher - Mobile Only */}
        <div className="md:hidden flex gap-2 mb-6 bg-background p-1 rounded-lg border border-border">
          <button
            onClick={() => setActiveTab('sections')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded transition ${
              activeTab === 'sections'
                ? 'bg-teal-600 text-white'
                : 'text-muted-foreground'
            }`}
          >
            Sections
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded transition ${
              activeTab === 'preview'
                ? 'bg-teal-600 text-white'
                : 'text-muted-foreground'
            }`}
          >
            Preview
          </button>
        </div>

        {/* Main Editor Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sections Panel - Hidden on mobile unless 'sections' tab is active */}
          <div
            className={`md:col-span-1 ${
              activeTab === 'sections' ? 'block' : 'hidden'
            } md:block`}
          >
            <div className="bg-background rounded-xl border border-border p-4 space-y-2">
              {sections.map((section) => (
                <div key={section.id}>
                  <button
                    onClick={() =>
                      setExpandedSection(
                        expandedSection === section.id ? null : section.id
                      )
                    }
                    className="w-full flex items-center justify-between p-3 hover:bg-secondary rounded-lg transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{section.icon}</span>
                      <span className="font-medium text-foreground text-sm">
                        {section.name}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 transition ${
                        expandedSection === section.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {expandedSection === section.id && (
                    <div className="pl-12 pr-3 pb-3 text-xs text-muted-foreground">
                      <label className="flex items-center gap-2 mb-2 cursor-pointer">
                        <input type="checkbox" defaultChecked className="w-3 h-3 rounded" />
                        Enable this section
                      </label>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Preview Panel */}
          <div
            className={`md:col-span-2 ${
              activeTab === 'preview' ? 'block' : 'hidden'
            } md:block`}
          >
            <div className="bg-background rounded-xl border border-border overflow-hidden shadow-lg">
              {/* Browser Chrome */}
              <div className="bg-secondary border-b border-border p-3 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <input
                  type="text"
                  defaultValue="https://template-preview.local"
                  readOnly
                  className="ml-4 text-xs bg-muted text-muted-foreground px-2 py-1 rounded flex-1"
                />
              </div>

              {/* Preview Content */}
              <div className="aspect-video bg-gradient-to-br from-background to-secondary p-6 flex flex-col items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-teal-600/20 rounded-xl mb-4 mx-auto flex items-center justify-center">
                    <Eye className="w-8 h-8 text-teal-600" />
                  </div>
                  <p className="text-foreground font-semibold mb-2">
                    Live Preview
                  </p>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    Your template renders here with live updates
                  </p>
                </div>
              </div>

              {/* Performance Badges */}
              <div className="bg-secondary border-t border-border p-4 flex flex-wrap gap-2 justify-center md:justify-start">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-600/10 text-green-700 rounded-full text-xs font-medium">
                  <Zap className="w-3 h-3" /> Performance 92
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/10 text-blue-700 rounded-full text-xs font-medium">
                  ♿ A11y A+
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
