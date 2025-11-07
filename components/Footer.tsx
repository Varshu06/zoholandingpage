'use client'

import { Facebook, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react'
import ZohoLogo from './ZohoLogo'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-10 lg:mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-orange to-primary-green rounded flex items-center justify-center">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="ml-3 text-white font-semibold text-lg">Triway Technologies</span>
            </div>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              Official Zoho Partner delivering digital transformation solutions for UAE businesses.
            </p>
            {/* Zoho Logo */}
            <div className="mb-4">
              <ZohoLogo width={100} height={30} variant="icon" className="opacity-80" />
            </div>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center hover:bg-primary-orange transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center hover:bg-primary-orange transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center hover:bg-primary-orange transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-primary-orange transition-colors">Services</a></li>
              <li><a href="#products" className="hover:text-primary-orange transition-colors">Products</a></li>
              <li><a href="#why-us" className="hover:text-primary-orange transition-colors">Why Triway</a></li>
              <li><a href="#testimonials" className="hover:text-primary-orange transition-colors">Testimonials</a></li>
              <li><a href="#faq" className="hover:text-primary-orange transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Zoho Products */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Zoho Products</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary-orange transition-colors">Zoho CRM</a></li>
              <li><a href="#" className="hover:text-primary-orange transition-colors">Zoho Books</a></li>
              <li><a href="#" className="hover:text-primary-orange transition-colors">Zoho People</a></li>
              <li><a href="#" className="hover:text-primary-orange transition-colors">Zoho Projects</a></li>
              <li><a href="#" className="hover:text-primary-orange transition-colors">Zoho Analytics</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-orange flex-shrink-0 mt-0.5" />
                <span>Dubai, United Arab Emirates</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-orange flex-shrink-0" />
                <a href="tel:+971XXXXXXXXX" className="hover:text-primary-orange transition-colors">+971 XX XXX XXXX</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-orange flex-shrink-0" />
                <a href="mailto:info@triway.ae" className="hover:text-primary-orange transition-colors">info@triway.ae</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Secondary CTA */}
        <div className="border-t border-gray-800 pt-6 lg:pt-8 mb-6 lg:mb-8">
          <div className="bg-gradient-to-r from-primary-orange to-primary-green rounded-lg p-6 lg:p-8 text-center border border-gray-700">
            <div className="flex justify-center mb-4">
              <ZohoLogo width={120} height={35} variant="icon" className="opacity-90" />
            </div>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 lg:mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-white/90 mb-5 lg:mb-6 text-base lg:text-lg max-w-2xl mx-auto">
              Connect with Triway's Zoho experts and discover how we can help you achieve your goals.
            </p>
            <a href="#contact" className="bg-white text-primary-orange px-6 lg:px-8 py-3 lg:py-4 rounded font-semibold text-base lg:text-lg hover:bg-opacity-90 transition-all inline-block shadow-md">
              Schedule a Free Consultation
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Triway Technologies. All rights reserved. | Official Zoho Partner UAE</p>
        </div>
      </div>
    </footer>
  )
}

