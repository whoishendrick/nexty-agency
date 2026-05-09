const blogPosts = [
  {
    id: 1,
    title: 'The Strategy-Execution Gap: Why Most Campaigns Fail',
    category: 'Strategy',
    date: 'May 8, 2024',
    excerpt: 'Explore why 60% of marketing campaigns underperform and the framework we use to bridge strategy and execution.',
  },
  {
    id: 2,
    title: 'Data-Driven Positioning: Winning in Crowded Markets',
    category: 'Market Analysis',
    date: 'May 5, 2024',
    excerpt: 'Discover how to use competitive intelligence and market data to carve out a defensible brand position.',
  },
  {
    id: 3,
    title: 'The Modern CMO Playbook: Building High-Performance Teams',
    category: 'Leadership',
    date: 'May 1, 2024',
    excerpt: 'Essential insights for modern marketing leaders on building teams that drive measurable business impact.',
  },
]

export default function Blog() {
  return (
    <section className="section bg-light">
      <div className="container">
        <div className="text-center mb-20">
          <p className="text-yellow-600 font-semibold uppercase tracking-widest text-sm mb-4">Industry Insights</p>
          <h2 className="heading-md mb-6">Strategic Perspectives & Insights</h2>
          <div className="luxury-divider mx-auto"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Deep dives into marketing strategy, market dynamics, and growth best practices.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="card-luxury rounded p-8 cursor-pointer flex flex-col"
            >
              <div className="mb-6">
                <p className="text-yellow-600 font-semibold text-xs uppercase tracking-widest mb-3">{post.category}</p>
                <h3 className="text-lg font-serif font-bold mb-3">{post.title}</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed flex-grow mb-6">{post.excerpt}</p>
              <div className="text-xs text-gray-500">{post.date}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
