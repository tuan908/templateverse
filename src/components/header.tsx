'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
}

export default function Header({ mobileMenuOpen, setMobileMenuOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 md:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg"></div>
          <span className="hidden sm:inline font-bold text-lg text-foreground">Templateverse</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
            Templates
          </a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
            Editor
          </a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
            Pricing
          </a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
            Docs
          </a>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm">
            Log in
          </Button>
          <Button size="sm" className="bg-teal-600 hover:bg-teal-700 text-white">
            Start building
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-background border-b border-border px-4 py-4 space-y-3">
          <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition py-2">
            Templates
          </a>
          <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition py-2">
            Editor
          </a>
          <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition py-2">
            Pricing
          </a>
          <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition py-2">
            Docs
          </a>
          <div className="pt-3 space-y-2">
            <Button variant="outline" size="sm" className="w-full">
              Log in
            </Button>
            <Button size="sm" className="w-full bg-teal-600 hover:bg-teal-700 text-white">
              Start building
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}
