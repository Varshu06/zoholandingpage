'use client'

import { Award, Globe, GraduationCap, HeadphonesIcon, Shield } from 'lucide-react'

const usps = [
  {
    icon: Award,
    title: 'Certified Consultants',
    description: 'Our team holds official Zoho certifications and undergoes continuous training to stay current with the latest features.',
    gradient: 'from-primary-orange to-primary-green',
    features: ['Official Zoho Partner', 'Certified Professionals', 'Continuous Training'],
  },
  {
    icon: GraduationCap,
    title: 'Onboarding & Training',
    description: 'Comprehensive onboarding process with hands-on training sessions to ensure your team is fully equipped.',
    gradient: 'from-primary-green to-primary-blue',
    features: ['Hands-on Training', 'Comprehensive Onboarding', 'Team Empowerment'],
  },
  {
    icon: Shield,
    title: 'Peace of Mind Security',
    description: 'Enterprise-grade security protocols with regular audits, data encryption, and compliance with UAE regulations.',
    gradient: 'from-primary-blue to-primary-violet',
    features: ['Enterprise Security', 'Regular Audits', 'UAE Compliance'],
  },
  {
    icon: Globe,
    title: 'Tailored UAE Solutions',
    description: 'Solutions customized for UAE market needs, including VAT compliance, Arabic language support, and local integrations.',
    gradient: 'from-primary-violet to-primary-orange',
    features: ['VAT Compliance', 'Arabic Support', 'Local Integration'],
  },
  {
    icon: HeadphonesIcon,
    title: 'Fast Support',
    description: 'Quick response times with dedicated account managers and priority support channels for urgent issues.',
    gradient: 'from-primary-orange to-primary-blue',
    features: ['24/7 Support', 'Dedicated Managers', 'Priority Channels'],
  },
]

export default function WhyTriway() {
  // Badge colors matching the image
  const badgeColors = [
    'from-primary-orange to-primary-orange', // 01 - orange
    'from-primary-green to-primary-green',   // 02 - green/teal
    'from-primary-violet to-primary-violet', // 03 - violet/purple
    'from-primary-blue to-primary-blue',     // 04 - blue
    'from-primary-orange to-red-500',        // 05 - red/orange
  ]
  
  return (
    <section id="why-us" className="py-16 lg:py-24 bg-white relative border-t border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Why Choose <span className="text-primary-orange">Triway</span>?
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Your trusted partner for Zoho implementation and support in the UAE. We combine deep technical expertise with local market knowledge to deliver solutions that drive real business results.
            </p>
          </div>

          {/* Corporate Grid Layout - 3x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {usps.map((usp, index) => {
              const Icon = usp.icon
              return (
                <div
                  key={index}
                  className="group bg-white border-2 border-gray-200 rounded-lg p-6 lg:p-8 hover:border-primary-orange hover:shadow-lg transition-all duration-300 relative overflow-hidden"
                >
                  {/* Number badge */}
                  <div className="mb-5 flex items-center justify-between">
                    <div className={`inline-flex items-center justify-center w-12 h-8 bg-gradient-to-r ${badgeColors[index]} rounded px-3 shadow-sm`}>
                      <span className="text-white font-bold text-sm">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <div className={`w-12 h-12 bg-gradient-to-br ${usp.gradient} rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-orange transition-colors">
                      {usp.title}
                    </h3>
                    <p className="text-base text-gray-600 leading-relaxed mb-4">
                      {usp.description}
                    </p>
                    
                    {/* Feature List */}
                    <ul className="space-y-2">
                      {usp.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-primary-green rounded-full"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Hover gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${usp.gradient} opacity-0 group-hover:opacity-5 rounded-lg transition-opacity duration-300 pointer-events-none`}></div>
                </div>
              )
            })}
          </div>

          {/* Corporate CTA Bar */}
          <div className="bg-gradient-to-r from-gray-50 to-white border-2 border-gray-200 rounded-lg p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                  Ready to Transform Your Business?
                </h3>
                <p className="text-gray-600 text-lg">
                  Connect with our certified Zoho consultants today
                </p>
              </div>
              <a href="#contact" className="inline-flex items-center gap-2 bg-primary-orange text-white px-8 py-4 rounded-lg font-semibold hover:bg-opacity-90 transition-all shadow-lg whitespace-nowrap">
                Schedule Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

