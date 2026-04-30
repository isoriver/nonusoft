'use client'
import { useState } from 'react'

const faqs = [
  { question: 'What is a virtual office in Bangalore?', answer: 'A virtual office provides a physical business address, mail handling, and meeting room access without the need for an actual workspace.' },
  { question: 'How much does a virtual office in Bangalore cost?', answer: 'Prices range from ₹1000 to ₹10,000 per month based on services and locations.' },
  { question: 'Can I use a virtual office for GST registration?', answer: 'Yes, virtual offices are fully compliant for GST registration in Bangalore.' },
  { question: 'Are virtual offices legal in Bangalore?', answer: 'Absolutely. Virtual offices are legal and recognized for business and registration purposes.' },
  { question: 'What documents are provided with a virtual office?', answer: 'Rental agreements, NOCs, and utility bills are provided for legal and registration purposes.' },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="py-16 px-6 bg-gray-50">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Frequently Asked Questions
      </h2>
      <div className="max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <div key={index} className="mb-4 bg-white rounded-xl shadow">
            <button
              className="w-full text-left px-6 py-4 font-semibold text-gray-800 flex justify-between items-center"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              {faq.question}
              <span>{openIndex === index ? '−' : '+'}</span>
            </button>
            {openIndex === index && (
              <div className="px-6 pb-4 text-gray-600">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}