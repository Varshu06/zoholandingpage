'use client'

import { ArrowRight, BarChart3, Briefcase, Building2, DollarSign, Headphones, UserCheck, Users } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import ZohoLogo from './ZohoLogo'
import ZohoProductImage from './ZohoProductImage'

const products = [
  {
    name: 'Zoho CRM',
    description: 'Streamline customer relationships and boost sales with UAE\'s most trusted CRM solution.',
    icon: Users,
    gradient: 'from-primary-orange to-primary-green',
    featured: true,
  },
  {
    name: 'Zoho Books',
    description: 'Manage finances, invoicing, and accounting compliant with UAE VAT regulations.',
    icon: DollarSign,
    gradient: 'from-primary-green to-primary-blue',
  },
  {
    name: 'Zoho People',
    description: 'HR management made simple with payroll, attendance, and employee engagement tools.',
    icon: UserCheck,
    gradient: 'from-primary-blue to-primary-violet',
  },
  {
    name: 'Zoho Projects',
    description: 'Project planning and collaboration to deliver on time, every time.',
    icon: Briefcase,
    gradient: 'from-primary-violet to-primary-orange',
  },
  {
    name: 'Zoho Analytics',
    description: 'Transform data into actionable insights for data-driven business decisions.',
    icon: BarChart3,
    gradient: 'from-primary-orange to-primary-blue',
  },
  {
    name: 'Zoho Desk',
    description: 'Exceptional customer support with ticketing, live chat, and knowledge base.',
    icon: Headphones,
    gradient: 'from-primary-green to-primary-violet',
  },
  {
    name: 'Zoho Bigin',
    description: 'CRM designed for small businesses - simple, affordable, and powerful.',
    icon: Building2,
    gradient: 'from-primary-blue to-primary-orange',
  },
]

export default function ZohoProducts() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  
  const firstRow = products.slice(0, 4)
  const secondRow = products.slice(4, 7)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])
  
  return (
    <section ref={sectionRef} id="products" className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-12 lg:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex justify-center mb-4">
              <ZohoLogo width={140} height={40} variant="icon" className="opacity-90" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Complete <span className="text-primary-orange">Zoho Product Suite</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions for every aspect of your business
            </p>
          </div>

          {/* Marketing Showcase Layout - Featured + Grid */}
          <div className="space-y-8">
            {/* Featured Product - Large Showcase */}
            <div className={`group relative bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:border-primary-orange transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Image Side */}
                <div className="relative h-64 lg:h-auto bg-gradient-to-br from-primary-orange/5 to-primary-green/5 flex items-center justify-center p-8">
                  <ZohoProductImage 
                    productName="CRM" 
                    width={500} 
                    height={320} 
                    variant="dashboard"
                    className="shadow-2xl"
                  />
                </div>
                
                {/* Content Side */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-orange/10 rounded-full mb-4 w-fit">
                    <span className="text-primary-orange font-semibold text-sm">Featured Product</span>
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    Zoho CRM
                  </h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Streamline customer relationships and boost sales with UAE's most trusted CRM solution. Manage leads, track deals, and automate your sales process.
                  </p>
                  <div className="flex flex-wrap gap-3 mb-6">
                    <span className="px-3 py-1 bg-primary-green/10 text-primary-green rounded-full text-sm font-medium">Sales Automation</span>
                    <span className="px-3 py-1 bg-primary-blue/10 text-primary-blue rounded-full text-sm font-medium">Lead Management</span>
                    <span className="px-3 py-1 bg-primary-violet/10 text-primary-violet rounded-full text-sm font-medium">Pipeline Tracking</span>
                  </div>
                  <a href="#contact" className="inline-flex items-center gap-2 text-primary-orange font-semibold hover:gap-4 transition-all group/btn">
                    Learn More <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>

            {/* Product Grid - Card Style with UI Illustrations */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.slice(1).map((product, index) => {
                const Icon = product.icon
                const delay = (index + 1) * 100
                const productNameMap: Record<string, string> = {
                  'Zoho Books': 'Books',
                  'Zoho People': 'People',
                  'Zoho Projects': 'Projects',
                  'Zoho Analytics': 'Analytics',
                  'Zoho Desk': 'Desk',
                  'Zoho Bigin': 'Bigin',
                }
                
                // Get product color for UI illustration
                const productColorMap: Record<string, string> = {
                  'Zoho Books': 'green',
                  'Zoho People': 'blue',
                  'Zoho Projects': 'violet',
                  'Zoho Analytics': 'orange',
                  'Zoho Desk': 'green',
                  'Zoho Bigin': 'blue',
                }
                
                const uiColor = productColorMap[product.name] || 'blue'
                const colorClasses = {
                  orange: { bg: 'bg-orange-500', light: 'bg-orange-200', dark: 'bg-orange-600' },
                  green: { bg: 'bg-green-500', light: 'bg-green-200', dark: 'bg-green-600' },
                  blue: { bg: 'bg-blue-500', light: 'bg-blue-200', dark: 'bg-blue-600' },
                  violet: { bg: 'bg-violet-500', light: 'bg-violet-200', dark: 'bg-violet-600' },
                }
                const colors = colorClasses[uiColor as keyof typeof colorClasses] || colorClasses.blue
                
                return (
                  <div
                    key={index + 1}
                    className={`group relative bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: `${delay}ms` }}
                  >
                    {/* UI Illustration at Top */}
                    <div className="relative h-48 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
                      {/* Abstract UI Illustration */}
                      <div className="absolute inset-0 p-4">
                        {/* Top Bar */}
                        <div className={`h-10 ${colors.bg} rounded-t-lg flex items-center px-3 mb-2`}>
                          <div className="flex gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-gray-700"></div>
                            <div className="w-2 h-2 rounded-full bg-gray-700"></div>
                            <div className="w-2 h-2 rounded-full bg-gray-700"></div>
                          </div>
                          <div className="ml-3 h-5 bg-white/30 rounded flex-1 max-w-xs"></div>
                          <div className="ml-2 w-6 h-6 rounded-full bg-white/30"></div>
                        </div>
                        
                        {/* Content Area */}
                        <div className="bg-white rounded-b-lg h-[calc(100%-3rem)] flex border border-gray-200">
                          {/* Sidebar */}
                          <div className="w-12 bg-gray-50 flex flex-col items-center py-2 gap-2 border-r border-gray-200">
                            <div className={`w-8 h-2 ${colors.light} rounded`}></div>
                            <div className={`w-8 h-2 ${colors.light} rounded`}></div>
                            <div className={`w-8 h-2 ${colors.light} rounded`}></div>
                          </div>
                          
                          {/* Main Content */}
                          <div className="flex-1 p-2">
                            <div className="grid grid-cols-2 gap-2 h-full">
                              {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="bg-gray-100 rounded"></div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Gradient Overlay on Hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6">
                      {/* Icon */}
                      <div className={`w-12 h-12 bg-gradient-to-br ${product.gradient} rounded-lg flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      
                      {/* Title */}
                      <h3 className={`text-xl font-bold mb-2 group-hover:text-primary-orange transition-colors ${product.name === 'Zoho Analytics' ? 'text-primary-orange' : 'text-gray-900'}`}>
                        {product.name}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {product.description}
                      </p>

                      {/* Explore Link */}
                      <a href="#contact" className="inline-flex items-center gap-1 text-sm font-semibold text-primary-orange hover:gap-2 transition-all group/link">
                        Explore <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                      </a>
                    </div>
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

