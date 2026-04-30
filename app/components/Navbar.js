import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-blue-600 text-xl font-bold">
        Virtual Office Bangalore
      </Link>
      <div className="flex gap-6">
        <Link href="/pricing" className="text-gray-600 hover:text-blue-600">Pricing</Link>
        <Link href="/reviews" className="text-gray-600 hover:text-blue-600">Reviews</Link>
        <Link href="/contact-us" className="text-gray-600 hover:text-blue-600">Contact Us</Link>
      </div>
    </nav>
  )
}