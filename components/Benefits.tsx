'use client'

import { Award, Clock, DollarSign, Globe, Users, Zap } from 'lucide-react'
import ZohoProductImage from './ZohoProductImage'

const benefits = [
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock assistance from our UAE-based team to keep your business running smoothly.',
    stat: '24/7',
    gradient: 'from-primary-orange to-primary-green',
    product: 'Desk',
  },
  {
    icon: Zap,
    title: '50+ Apps',
    description: 'Access to the complete Zoho ecosystem with seamless integration across all applications.',
    stat: '50+',
    gradient: 'from-primary-green to-primary-blue',
    product: 'CRM',
  },
  {
    icon: Users,
    title: 'Local Experts',
    description: 'Certified Zoho consultants with deep understanding of UAE business requirements.',
    stat: '100%',
    gradient: 'from-primary-blue to-primary-violet',
    product: 'People',
  },
  {
    icon: DollarSign,
    title: 'Affordable Packages',
    description: 'Flexible pricing plans tailored to businesses of all sizes, from startups to enterprises.',
    stat: 'AED',
    gradient: 'from-primary-violet to-primary-orange',
    product: 'Books',
  },
  {
    icon: Award,
    title: 'Certified Partners',
    description: 'Official Zoho partner with certified consultants and proven track record.',
    stat: 'Certified',
    gradient: 'from-primary-orange to-primary-blue',
    product: 'Analytics',
  },
  {
    icon: Globe,
    title: 'UAE Ready',
    description: 'Fully compliant with UAE regulations including VAT, data residency, and Arabic support.',
    stat: 'UAE',
    gradient: 'from-primary-green to-primary-orange',
    product: 'Projects',
  },
]

export default function Benefits() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-gradient-to-b from-white to-gray-50 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-primary-orange">Zoho</span> with Triway?
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions backed by expert implementation and support
            </p>
          </div>

          {/* Ecommerce-style Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div
                  key={index}
                  className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  {/* Product Image Preview */}
                  <div className="relative h-48 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <ZohoProductImage 
                        productName={benefit.product} 
                        width={300} 
                        height={180} 
                        variant="dashboard"
                        className="opacity-90 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Icon Badge */}
                    <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${benefit.gradient} rounded-lg mb-4 shadow-sm group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-orange transition-colors">
                        {benefit.title}
                      </h3>
                      <span className={`px-3 py-1 text-xs font-bold text-white rounded-full bg-gradient-to-r ${benefit.gradient} shadow-sm`}>
                        {benefit.stat}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Stats Bar */}
          <div className="mt-16 bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-primary-orange mb-2">500+</div>
                <div className="text-sm text-gray-600 font-medium">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-primary-green mb-2">50+</div>
                <div className="text-sm text-gray-600 font-medium">Zoho Apps</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-primary-blue mb-2">99%</div>
                <div className="text-sm text-gray-600 font-medium">Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-primary-violet mb-2">24/7</div>
                <div className="text-sm text-gray-600 font-medium">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

