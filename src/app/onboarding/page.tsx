'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

import ExportModal from '@/components/editor/export-modal'
import EditorHeader from '@/components/editor/header'
import { LayoutTab } from '@/components/editor/layout-tab'
import { StyleTab } from '@/components/editor/style-tab'
import { ContentTab } from '@/components/editor/content-tab'
import LivePreview from '@/components/editor/live-preview'

const date = new Date();
export default function EditorPage() {
  const [activeTab, setActiveTab] = useState('layout')
  const [showExport, setShowExport] = useState(false)
  const [lastSaved, setLastSaved] = useState(date)

  return (
    <main className="w-full h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <EditorHeader onExport={() => setShowExport(true)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden gap-4 p-4 md:p-6">
        {/* Left Panel - Tabs */}
        <div className="w-full md:w-80 flex flex-col bg-white rounded-lg border border-slate-200 shadow-sm">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="w-full rounded-none border-b border-slate-200 bg-slate-50">
              <TabsTrigger value="layout" className="flex-1">Layout</TabsTrigger>
              <TabsTrigger value="content" className="flex-1">Content</TabsTrigger>
              <TabsTrigger value="style" className="flex-1">Style</TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-y-auto">
              <TabsContent value="layout" className="p-4 m-0">
                <LayoutTab />
              </TabsContent>
              <TabsContent value="content" className="p-4 m-0">
                <ContentTab />
              </TabsContent>
              <TabsContent value="style" className="p-4 m-0">
                <StyleTab />
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Center/Right - Live Preview (stacked on mobile) */}
        <div className="flex-1 flex flex-col">
          <LivePreview />
        </div>
      </div>

      {/* Footer Bar */}
      <div className="bg-white border-t border-slate-200 px-4 md:px-6 py-3 flex items-center justify-between">
        <span className="text-xs md:text-sm text-slate-600">
          Autosaved {lastSaved.toLocaleTimeString()}
        </span>
      </div>

      {/* Export Modal */}
      {showExport && <ExportModal onClose={() => setShowExport(false)} />}
    </main>
  )
}
