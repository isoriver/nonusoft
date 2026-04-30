import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const plans = [
  {
    name: 'Mailing Address',
    price: '₹799',
    period: 'per month',
    features: [
      'Professional business address',
      'Mail & courier handling',
      'Use address for communication',
      'Add-on services available',
    ],
  },
  {
    name: 'Business Registration',
    price: '₹899',
    period: 'per month',
    popular: true,
    features: [
      'Register your new business',
      'Update existing business address',
      'Use address for bank account',
      'Complementary signage',
      'Add-on services available',
    ],
  },
  {
    name: 'GST Registration',
    price: '₹899',
    period: 'per month',
    features: [
      'Use address for GST registration',
      'Rental agreement included',
      'NOC & utility bills provided',
      'GST registration assistance',
      'Add-on services available',
    ],
  },
]

export default function PricingPage() {
  return (
    <div>
      <Navbar />
      <div className="py-16 px-6 bg-gray-50 min-h-screen">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">
          Simple, Transparent Pricing
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Choose the plan that works for your business
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-xl shadow p-8 text-center ${plan.popular ? 'border-2 border-blue-600' : ''}`}
            >
              {plan.popular && (
                <span className="bg-blue-600 text-white text-sm px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h2 className="text-2xl font-bold text-gray-800 mt-4 mb-2">{plan.name}</h2>
              <p className="text-4xl font-bold text-blue-600 mb-1">{plan.price}</p>
              <p className="text-gray-500 mb-6">{plan.period}</p>
              <ul className="text-left space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-gray-600">
                    <span className="text-blue-600">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  )
}