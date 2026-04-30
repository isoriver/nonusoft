import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Virtual Office Bangalore</h3>
          <p className="text-gray-400">
            India's #1 platform for finding and booking virtual offices in Bangalore.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/pricing" className="text-gray-400 hover:text-white">Pricing</Link></li>
            <li><Link href="/reviews" className="text-gray-400 hover:text-white">Reviews</Link></li>
            <li><Link href="/contact-us" className="text-gray-400 hover:text-white">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4">Contact Us</h3>
          <ul className="space-y-2 text-gray-400">
            <li>📞 8882735038</li>
            <li>✉️ contact@virtualofficebangalore.in</li>
          </ul>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-8">
        © 2025 Virtual Office Bangalore. All rights reserved.
      </div>
    </footer>
  )
}