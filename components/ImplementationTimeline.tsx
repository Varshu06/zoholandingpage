'use client'

import { BookOpen, LifeBuoy, Map, Plug, Rocket, Search } from 'lucide-react'
import ZohoProductImage from './ZohoProductImage'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Discovery',
    description: 'Understanding your business needs, goals, and current processes.',
    color: 'from-primary-orange to-primary-green',
  },
  {
    icon: Map,
    number: '02',
    title: 'Mapping',
    description: 'Creating a detailed implementation roadmap tailored to your requirements.',
    color: 'from-primary-green to-primary-blue',
  },
  {
    icon: Plug,
    number: '03',
    title: 'Integration',
    description: 'Seamlessly connecting Zoho with your existing systems and workflows.',
    color: 'from-primary-blue to-primary-violet',
  },
  {
    icon: Rocket,
    number: '04',
    title: 'Go-Live',
    description: 'Deploying your Zoho solution with minimal disruption to operations.',
    color: 'from-primary-violet to-primary-orange',
  },
  {
    icon: BookOpen,
    number: '05',
    title: 'Training',
    description: 'Comprehensive training sessions to empower your team with new tools.',
    color: 'from-primary-orange to-primary-blue',
  },
  {
    icon: LifeBuoy,
    number: '06',
    title: 'Support',
    description: 'Ongoing support and optimization to ensure continued success.',
    color: 'from-primary-green to-primary-violet',
  },
]

export default function ImplementationTimeline() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-primary-orange">Implementation</span> Process
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              A proven 6-step approach to ensure your Zoho transformation success
            </p>
          </div>

          {/* Product Integration Visual */}
          <div className="mb-12 lg:mb-16 flex justify-center">
            <div className="relative">
              <ZohoProductImage 
                productName="CRM" 
                width={700} 
                height={400} 
                variant="dashboard"
                className="shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 hidden lg:block">
                <ZohoProductImage 
                  productName="Books" 
                  width={200} 
                  height={140} 
                  variant="dashboard"
                  className="shadow-xl border-2 border-white"
                />
              </div>
              <div className="absolute -top-6 -left-6 hidden lg:block">
                <ZohoProductImage 
                  productName="Analytics" 
                  width={200} 
                  height={140} 
                  variant="dashboard"
                  className="shadow-xl border-2 border-white"
                />
              </div>
            </div>
          </div>

          {/* Desktop: Horizontal Flow with Icons */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Connecting line */}
              <div className="absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-orange via-primary-green via-primary-blue via-primary-violet to-primary-orange opacity-20"></div>
              
              <div className="grid grid-cols-6 gap-4">
                {steps.map((step, index) => {
                  const Icon = step.icon
                  
                  return (
                    <div key={index} className="relative">
                      {/* Step Card */}
                      <div className="group bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-primary-orange hover:shadow-md transition-all duration-300 text-center">
                        {/* Number badge at top */}
                        <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center shadow-md z-10`}>
                          <span className="text-white font-bold text-sm">{step.number}</span>
                        </div>
                        
                        {/* Icon */}
                        <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-lg flex items-center justify-center mx-auto mb-4 mt-2 shadow-md group-hover:scale-105 transition-transform duration-300`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        
                        {/* Content */}
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                          {step.title}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Mobile/Tablet: Compact Grid */}
          <div className="lg:hidden">
            <div className="grid grid-cols-2 gap-4">
              {steps.map((step, index) => {
                const Icon = step.icon
                
                return (
                  <div key={index} className="group bg-white border-2 border-gray-200 rounded-lg p-5 hover:border-primary-orange transition-all duration-300">
                    {/* Number badge */}
                    <div className={`inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br ${step.color} rounded mb-3 shadow-md`}>
                      <span className="text-white font-bold text-xs">{step.number}</span>
                    </div>
                    
                    {/* Icon */}
                    <div className={`w-12 h-12 bg-gradient-to-br ${step.color} rounded flex items-center justify-center mb-3 shadow-md`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-base font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

