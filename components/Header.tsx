'use client'

import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import ZohoLogo from './ZohoLogo'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b border-gray-200">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 lg:w-10 lg:h-10 bg-gradient-to-br from-primary-orange to-primary-green rounded flex items-center justify-center">
                  <span className="text-white font-bold text-lg lg:text-xl">T</span>
                </div>
                <span className="hidden sm:block text-base lg:text-xl font-semibold text-gray-900">Triway Technologies</span>
              </div>
              <div className="hidden md:flex items-center gap-2 text-gray-400">
                <span className="text-sm">×</span>
              </div>
              <div className="hidden md:block">
                <ZohoLogo width={100} height={30} variant="icon" className="opacity-90" />
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a href="#services" className="text-sm lg:text-base text-gray-700 hover:text-primary-orange transition-colors font-medium">
              Services
            </a>
            <a href="#products" className="text-sm lg:text-base text-gray-700 hover:text-primary-orange transition-colors font-medium">
              Products
            </a>
            <a href="#why-us" className="text-sm lg:text-base text-gray-700 hover:text-primary-orange transition-colors font-medium">
              Why Triway
            </a>
            <a href="#testimonials" className="text-sm lg:text-base text-gray-700 hover:text-primary-orange transition-colors font-medium">
              Testimonials
            </a>
            <a href="#faq" className="text-sm lg:text-base text-gray-700 hover:text-primary-orange transition-colors font-medium">
              FAQ
            </a>
            <a href="#contact" className="bg-primary-orange text-white px-5 lg:px-6 py-2 lg:py-2.5 rounded font-semibold text-sm lg:text-base hover:bg-opacity-90 transition-all inline-block whitespace-nowrap shadow-sm">
              Book Free Session
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block text-gray-700 hover:text-primary-orange">Services</a>
            <a href="#products" onClick={() => setMobileMenuOpen(false)} className="block text-gray-700 hover:text-primary-orange">Products</a>
            <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="block text-gray-700 hover:text-primary-orange">Why Triway</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="block text-gray-700 hover:text-primary-orange">Testimonials</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block text-gray-700 hover:text-primary-orange">FAQ</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block w-full bg-primary-orange text-white px-6 py-2.5 rounded-lg font-semibold text-center">
              Book Free Zoho Session
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}

