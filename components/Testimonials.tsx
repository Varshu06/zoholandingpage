'use client'

import ZohoProductImage from './ZohoProductImage'

const testimonials = [
  {
    name: 'Ahmed Al Mansoori',
    company: 'Tech Solutions Dubai',
    role: 'CEO',
    content: 'Triway transformed our entire business operations with Zoho. The implementation was seamless, and their ongoing support is exceptional. Our productivity has increased by 40% since going live.',
    rating: 5,
  },
  {
    name: 'Sarah Johnson',
    company: 'Gulf Trading Group',
    role: 'Operations Director',
    content: 'The team at Triway really understood our needs. They customized Zoho CRM perfectly for our sales process, and the training sessions were incredibly helpful. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Mohammed Hassan',
    company: 'Dubai Retail Co.',
    role: 'Finance Manager',
    content: 'Zoho Books integration was flawless. The VAT compliance features saved us countless hours, and the support team is always available when we need them. Best decision we made!',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-gradient-to-b from-white to-gray-50 relative">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our <span className="text-primary-orange">Clients Say</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted by businesses across the UAE
            </p>
          </div>

          {/* Product Showcase Banner */}
          <div className="mb-12 lg:mb-16 flex justify-center">
            <div className="relative">
              <ZohoProductImage 
                productName="CRM" 
                width={800} 
                height={450} 
                variant="dashboard"
                className="shadow-2xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => {
              return (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-6 lg:p-8 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden group"
                >
                  {/* Gradient accent on top */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-orange to-primary-green"></div>
                  
                  <div className="flex flex-col h-full pt-4">
                    {/* Rating stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-primary-orange text-xl">★</span>
                      ))}
                    </div>
                    
                    {/* Quote icon */}
                    <div className="absolute top-8 right-6 opacity-10">
                      <svg className="w-16 h-16 text-primary-orange" fill="currentColor" viewBox="0 0 32 32">
                        <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm16 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z" />
                      </svg>
                    </div>
                    
                    <p className="text-gray-700 leading-relaxed text-base lg:text-lg mb-6 flex-grow relative z-10">
                      "{testimonial.content}"
                    </p>
                    
                    {/* Author Info */}
                    <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-orange to-primary-green rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                        <span className="text-white font-bold text-lg">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-gray-900 text-base mb-0.5">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-gray-600 mb-0.5">{testimonial.role}</p>
                        <p className="text-sm text-primary-orange font-semibold">{testimonial.company}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

