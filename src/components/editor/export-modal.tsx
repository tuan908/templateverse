'use client'

import { useState } from 'react'
import { X, Download, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Radio } from '@/components/ui/radio'
import { Switch } from '@/components/ui/switch'

interface ExportModalProps {
  onClose: () => void
}

const exportOptions = [
  {
    id: 'html',
    title: 'HTML/CSS',
    description: 'Clean static bundle',
    fileSize: '2.4 MB',
    includesAssets: true,
  },
  {
    id: 'react',
    title: 'React Component',
    description: 'Ready for Next.js',
    fileSize: '1.8 MB',
    includesAssets: true,
  },
  {
    id: 'json',
    title: 'JSON Schema',
    description: 'Integrate with your CMS',
    fileSize: '450 KB',
    includesAssets: false,
  },
]

export default function ExportModal({ onClose }: ExportModalProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [includeCopyDeck, setIncludeCopyDeck] = useState(false)
  const [includeAssets, setIncludeAssets] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownload = async () => {
    if (!selectedOption) return
    setIsDownloading(true)
    // Simulate download
    setTimeout(() => {
      setIsDownloading(false)
      onClose()
    }, 2000)
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl shadow-2xl max-h-[90vh] overflow-y-auto md:fixed md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-md md:rounded-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Export template</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Preview Summary */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="flex gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-200 to-teal-100 rounded-lg flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-slate-900 truncate">Modern SaaS Landing</h3>
                <div className="flex gap-2 mt-2">
                  <span className="text-xs bg-teal-100 text-teal-700 px-2 py-1 rounded-full">Performance 92</span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">A11y A-</span>
                </div>
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="space-y-3">
            {exportOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedOption(option.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                  selectedOption === option.id
                    ? 'border-teal-600 bg-teal-50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Radio
                    checked={selectedOption === option.id}
                    onCheckedChange={() => setSelectedOption(option.id)}
                  />
                  <div className="flex-1">
                    <h4 className={`font-semibold ${selectedOption === option.id ? 'text-teal-600' : 'text-slate-900'}`}>
                      {option.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">{option.description}</p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                      <span>{option.fileSize}</span>
                      {option.includesAssets && <span>• Includes assets</span>}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Add-ons */}
          <div className="bg-slate-50 rounded-xl p-4 space-y-3">
            <h4 className="text-sm font-semibold text-slate-900">Optional Add-ons</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm text-slate-700">Include copy deck</label>
                <Switch checked={includeCopyDeck} onCheckedChange={setIncludeCopyDeck} />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm text-slate-700">Include assets pack</label>
                <Switch checked={includeAssets} onCheckedChange={setIncludeAssets} />
              </div>
            </div>
          </div>

          {/* Footer Tip */}
          <p className="text-xs text-slate-600 px-2">
            Need a custom format?{' '}
            <a href="#" className="text-teal-600 hover:text-teal-700 font-medium">
              Contact us
            </a>
          </p>

          {/* Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={onClose}
              variant="outline"
              size="lg"
              className="flex-1 h-12"
            >
              Cancel
            </Button>
            <Button
              onClick={handleDownload}
              disabled={!selectedOption || isDownloading}
              size="lg"
              className="flex-1 bg-teal-600 hover:bg-teal-700 text-white h-12 disabled:opacity-50"
            >
              {isDownloading ? (
                <>
                  <Download className="w-4 h-4 mr-2 animate-bounce" />
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </>
              )}
            </Button>
          </div>

          {/* Success Toast (shown after download) */}
          {isDownloading && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span className="text-sm text-green-700">Export ready! Check your downloads.</span>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
