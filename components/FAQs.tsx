'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    question: 'Is my data secure with Zoho?',
    answer: 'Absolutely. Zoho employs enterprise-grade security measures including SSL encryption, regular security audits, and compliance with international standards. All data is stored in secure, redundant data centers with 99.9% uptime guarantee. We also ensure compliance with UAE data protection regulations.',
  },
  {
    question: 'How long does onboarding take?',
    answer: 'The onboarding process typically takes 2-4 weeks, depending on your business size and requirements. This includes discovery, configuration, integration, training, and go-live phases. We work closely with you to ensure a smooth transition without disrupting your operations.',
  },
  {
    question: 'Can Zoho be customized for my business?',
    answer: 'Yes! Zoho offers extensive customization options. Our certified consultants work with you to tailor workflows, fields, modules, and integrations to match your specific business processes. We can also create custom applications using Zoho Creator if needed.',
  },
  {
    question: 'What about UAE data policy compliance?',
    answer: 'Zoho complies with UAE data residency requirements and international data protection standards. We ensure all configurations meet local regulations including VAT compliance, data localization preferences, and Arabic language support as needed.',
  },
  {
    question: 'What kind of support do you provide?',
    answer: 'We offer 24/7 support through multiple channels including email, phone, and chat. Our support includes troubleshooting, feature guidance, system optimization, and regular check-ins. Premium support packages include dedicated account managers and priority response times.',
  },
]

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-primary-orange">Questions</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to know about Zoho and our services
            </p>
          </div>

          {/* Minimalist FAQ List */}
          <div className="space-y-0">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index
              const isLast = index === faqs.length - 1
              
              return (
                <div key={index}>
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full text-left py-5 flex items-start gap-4 hover:bg-gray-50/50 transition-colors group"
                  >
                    {/* Plus/Minus Icon */}
                    <div className="flex-shrink-0 mt-0.5">
                      {isOpen ? (
                        <Minus className="w-5 h-5 text-primary-blue" />
                      ) : (
                        <Plus className="w-5 h-5 text-primary-blue" />
                      )}
                    </div>
                    
                    {/* Question and Answer */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-0">
                        {faq.question}
                      </h3>
                      
                      {/* Answer - Animated */}
                      <div className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
                      }`}>
                        <p className="text-base text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </button>
                  
                  {/* Divider */}
                  {!isLast && (
                    <div className="h-px bg-gray-200"></div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

