import { Building2, FileText, Mail, Users, HeadphonesIcon } from 'lucide-react'

const services = [
  {
    icon: Building2,
    title: 'Company Registration',
    description: 'Get a prestigious business address in a prime location for your company registration.',
  },
  {
    icon: FileText,
    title: 'GST Registration',
    description: 'We provide rental agreements, NOCs, and utility bills to simplify your GST registration.',
  },
  {
    icon: Mail,
    title: 'Mail & Courier Handling',
    description: 'Secure and efficient management for all your mail and deliveries.',
  },
  {
    icon: Users,
    title: 'Meeting Rooms',
    description: 'Access fully equipped meeting rooms anytime for client meetings and presentations.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Dedicated Support',
    description: 'Our support team is here to help with every aspect of your virtual office setup.',
  },
]

export default function Services({ onQuoteClick }) {
  return (
    <div className="py-16 px-6 bg-white">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Virtual Office Services in Bangalore
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <div key={service.title} className="bg-gray-50 rounded-xl p-6 text-center">
              <div className="flex justify-center mb-4">
                <Icon className="text-blue-600" size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
              <button
                onClick={onQuoteClick}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              >
                Get Quote
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}