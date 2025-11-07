'use client'

import { ArrowRight, Gift, Sparkles } from 'lucide-react'
import { useState } from 'react'
import ZohoMultiWindow from './ZohoMultiWindow'

export default function SpecialOffer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you! We will contact you shortly.')
    setFormData({ name: '', email: '', company: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-16 lg:py-24 bg-gray-50 relative">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left side - Content with Product Showcase */}
            <div className="order-2 lg:order-1">
              {/* Product Showcase Visual */}
              <div className="mb-8 flex justify-center lg:justify-start">
                <ZohoMultiWindow 
                  width={500} 
                  height={350} 
                  variant="products"
                  className="transform hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-orange/10 to-primary-green/10 rounded-full mb-6 border border-primary-orange/20">
                <Sparkles className="w-4 h-4 text-primary-orange" />
                <span className="text-sm font-semibold text-primary-orange">Free Consultation</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Free Zoho Strategy Session
              </h2>
              
              <p className="text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed">
                Book a complimentary consultation with our Zoho experts and discover how to transform your business. See how our integrated Zoho suite works together seamlessly.
              </p>

              {/* Special offer badge */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-orange/5 to-primary-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-orange to-primary-green rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                      <Gift className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-base lg:text-lg text-gray-900">Exclusive Offer</p>
                      <p className="text-gray-600 text-xs lg:text-sm">Dubai DED Businesses</p>
                    </div>
                  </div>
                  <p className="text-gray-900 font-semibold text-sm lg:text-base">
                    Zoho One at no cost for 12 months – ask today!
                  </p>
                </div>
              </div>
            </div>

            {/* Right side - Form */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-8 lg:p-10 order-1 lg:order-2 relative overflow-hidden group">
              {/* Gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-orange to-primary-green"></div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Get Started Today</h3>
              <p className="text-gray-600 mb-8">Fill in your details and we'll get back to you</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full px-5 py-4 rounded border border-gray-300 focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/20 outline-none transition-all bg-white text-base"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@company.com"
                    required
                    className="w-full px-5 py-4 rounded border border-gray-300 focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/20 outline-none transition-all bg-white text-base"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                    required
                    className="w-full px-5 py-4 rounded border border-gray-300 focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/20 outline-none transition-all bg-white text-base"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-primary-orange text-white px-8 py-4 rounded font-bold text-lg hover:bg-primary-orange/90 transition-all flex items-center justify-center gap-3 group shadow-md"
                >
                  Submit & Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

