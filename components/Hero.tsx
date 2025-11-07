'use client'

import { ArrowRight, CheckCircle2, TrendingUp } from 'lucide-react'
import ZohoLogo from './ZohoLogo'
import ZohoProductImage from './ZohoProductImage'

export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 lg:pt-28 lg:pb-24 overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white border-b border-gray-200">
      {/* Professional background with enhanced visuals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-orange/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary-green/3 rounded-full blur-3xl"></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
        
        {/* Decorative geometric shapes */}
        <div className="absolute top-20 right-20 w-32 h-32 border-2 border-primary-orange/10 rounded-lg rotate-45"></div>
        <div className="absolute bottom-32 left-24 w-24 h-24 border-2 border-primary-blue/10 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Zoho Logo */}
            <div className="flex justify-center lg:justify-start mb-6">
              <ZohoLogo width={180} height={50} variant="full" className="opacity-95" />
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold text-gray-900 mb-6 leading-[1.1] tracking-tight">
              Drive Digital Transformation with{' '}
              <span className="text-primary-orange">Zoho</span>
              <br />
              <span className="text-gray-800">UAE's Trusted Partner</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Automate workflows, scale efficiently, and transform your business with Triway's expert Zoho implementation team.
            </p>

            {/* Key Benefits */}
            <div className="space-y-3 mb-8 text-left max-w-md mx-auto lg:mx-0">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary-green flex-shrink-0" />
                <span className="text-gray-700 font-medium">50+ Zoho Applications</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary-green flex-shrink-0" />
                <span className="text-gray-700 font-medium">Certified Zoho Consultants</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary-green flex-shrink-0" />
                <span className="text-gray-700 font-medium">UAE-Based 24/7 Support</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a href="#contact" className="group bg-primary-orange text-white px-8 py-4 rounded-lg font-semibold text-base hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-2">
                Get Started Today
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#services" className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold text-base hover:border-primary-orange hover:text-primary-orange hover:bg-primary-orange/5 transition-all inline-flex items-center justify-center">
                View Solutions
              </a>
            </div>

            {/* Trust Badge */}
            <div className="flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary-green" />
                <span className="font-medium">Official Partner</span>
              </div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <span className="font-medium">500+ Clients</span>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <span className="font-medium">99% Satisfaction</span>
            </div>
          </div>

          {/* Right Column - Product Showcase */}
          <div className="relative">
            {/* Main Product Dashboard */}
            <div className="relative z-10 transform hover:scale-[1.02] transition-transform duration-300">
              <ZohoProductImage 
                productName="CRM" 
                width={600} 
                height={380} 
                variant="dashboard"
                className="shadow-2xl"
              />
            </div>

            {/* Floating Product Cards */}
            <div className="absolute -top-8 -right-8 z-20 transform hover:scale-105 transition-transform duration-300 hidden lg:block">
              <ZohoProductImage 
                productName="Books" 
                width={200} 
                height={140} 
                variant="dashboard"
                className="shadow-xl border-2 border-white"
              />
            </div>

            <div className="absolute -bottom-8 -left-8 z-20 transform hover:scale-105 transition-transform duration-300 hidden lg:block">
              <ZohoProductImage 
                productName="Analytics" 
                width={220} 
                height={150} 
                variant="dashboard"
                className="shadow-xl border-2 border-white"
              />
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/2 -right-12 w-24 h-24 bg-primary-orange/10 rounded-full blur-2xl hidden lg:block"></div>
            <div className="absolute bottom-1/4 -left-12 w-32 h-32 bg-primary-blue/10 rounded-full blur-2xl hidden lg:block"></div>
          </div>
        </div>

        {/* Product Showcase Strip - Mobile/Tablet */}
        <div className="mt-12 lg:hidden">
          <div className="grid grid-cols-3 gap-4">
            <ZohoProductImage 
              productName="CRM" 
              width={120} 
              height={80} 
              variant="dashboard"
              className="shadow-lg"
            />
            <ZohoProductImage 
              productName="Books" 
              width={120} 
              height={80} 
              variant="dashboard"
              className="shadow-lg"
            />
            <ZohoProductImage 
              productName="Analytics" 
              width={120} 
              height={80} 
              variant="dashboard"
              className="shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

