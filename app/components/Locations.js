const locations = [
  { name: 'Koramangala', price: '₹1,000/month' },
  { name: 'Indiranagar', price: '₹1,000/month' },
  { name: 'Whitefield', price: '₹1,500/month' },
  { name: 'Electronic City', price: '₹1,500/month' },
  { name: 'Marathahalli', price: '₹1,500/month' },
  { name: 'MG Road', price: '₹1,500/month' },
]

export default function Locations({ onQuoteClick }) {
  return (
    <div className="py-16 px-6 bg-gray-50">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Top Virtual Office Locations in Bangalore
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {locations.map((location) => (
          <div key={location.name} className="bg-white rounded-xl shadow p-6 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{location.name}</h3>
            <p className="text-blue-600 font-semibold">{location.price}</p>
            <button
              onClick={onQuoteClick}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Get Quote
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}