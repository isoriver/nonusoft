import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const reviews = [
  {
    name: 'Manoj Sarkar',
    company: 'World Home Design',
    review: 'Virtual Office in Bangalore is perfect for my meetings! The space is comfortable and conducive to getting work done. The affordable pricing makes it even better compared to other options!',
  },
  {
    name: 'Sunita Upadhyay',
    company: 'Haven Tech',
    review: 'I strongly recommend Virtual Office in Bangalore for your workspace requirements. They provide an excellent range of office spaces. Their sales and support team are quick to respond and very professional.',
  },
  {
    name: 'Abhi Raj',
    company: 'Nexus Exportify',
    review: 'I received my GST registration for Bangalore hassle-free. The team took full charge of securing the GST. A special shoutout to Amit Panchal for his outstanding support!',
  },
  {
    name: 'Anshika Saxena',
    company: 'Freelancer',
    review: 'Very impressed with the virtual office service. The setup was easy, the space looks professional, and the extra services like mail forwarding and meeting rooms are a great touch.',
  },
  {
    name: 'Shashank Gupta',
    company: 'Startup Founder',
    review: "Been at Virtual Office in Bangalore for over a year, and it's hands down the best co-working space in Bangalore. Excellent business facilities and vibrant community events!",
  },
]

export default function ReviewsPage() {
  return (
    <div>
      <Navbar />
      <div className="py-16 px-6 bg-gray-50 min-h-screen">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">
          Client Success Stories
        </h1>
        <p className="text-center text-gray-600 mb-12">
          What our clients say about us
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((review) => (
            <div key={review.name} className="bg-white rounded-xl shadow p-6">
              <p className="text-gray-600 mb-6">"{review.review}"</p>
              <div className="flex items-center gap-3">
                <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{review.name}</p>
                  <p className="text-gray-500 text-sm">{review.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  )
}