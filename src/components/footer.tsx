import { Mail, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Footer() {
  return (
    <footer className="w-full bg-foreground text-background py-12 md:py-20 px-4 md:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-12">
          {/* Logo Section */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-teal-400 rounded-lg"></div>
              <span className="font-bold text-lg">Templateverse</span>
            </div>
            <p className="text-sm text-background/80 leading-relaxed">
              Build niche-ready web templates in minutes.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Product</h3>
            <ul className="space-y-2">
              {['Features', 'Pricing', 'Templates', 'Editor'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-background/70 hover:text-background transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Company</h3>
            <ul className="space-y-2">
              {['About', 'Blog', 'Careers', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-background/70 hover:text-background transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Resources</h3>
            <ul className="space-y-2">
              {['Docs', 'Guides', 'API', 'Support'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-background/70 hover:text-background transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Legal</h3>
            <ul className="space-y-2">
              {['Privacy', 'Terms', 'License', 'Security'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-background/70 hover:text-background transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mb-8 pb-8 border-b border-background/20">
          <div className="max-w-md">
            <h3 className="font-semibold mb-2">Stay Updated</h3>
            <p className="text-sm text-background/70 mb-4">
              Get the latest updates and tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 bg-background/10 text-background placeholder-background/50 rounded-lg text-sm border border-background/20 focus:outline-none focus:border-background/40"
              />
              <Button
                size="sm"
                className="bg-teal-400 hover:bg-teal-500 text-foreground h-10"
              >
                <Mail className="w-4 h-4 mr-1" /> Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/70 text-center md:text-left">
            © 2025 Templateverse. All rights reserved.
          </p>
          <div className="flex gap-4">
            {['Twitter', 'GitHub', 'LinkedIn'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-background/70 hover:text-background transition"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
