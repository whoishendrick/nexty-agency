import Blog from '../components/Blog'

export default function BlogPage() {
  return (
    <div className="pt-16">
      <section className="py-16 bg-black text-white">
        <div className="container text-center">
          <h1 className="heading-lg text-white mb-6">Strategic Insights</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Deep dives into marketing strategy, market dynamics, and growth best practices.
          </p>
        </div>
      </section>
      <Blog />
    </div>
  )
}
