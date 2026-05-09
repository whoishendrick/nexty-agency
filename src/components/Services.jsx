const services = [
  {
    id: 1,
    title: 'Strategic Planning',
    description: 'Comprehensive market analysis and competitive positioning that forms the foundation of sustainable growth.',
  },
  {
    id: 2,
    title: 'Brand Development',
    description: 'Craft a distinctive brand identity that resonates with your target audience and commands market attention.',
  },
  {
    id: 3,
    title: 'Content Strategy',
    description: 'Data-driven content creation that educates, engages, and converts your audience into loyal customers.',
  },
  {
    id: 4,
    title: 'Paid Acquisition',
    description: 'Precision-targeted advertising campaigns that maximize ROI and accelerate your growth trajectory.',
  },
  {
    id: 5,
    title: 'Performance Marketing',
    description: 'Optimization-focused strategies that drive measurable results and continuous improvement.',
  },
  {
    id: 6,
    title: 'Analytics & Insights',
    description: 'Deep-dive reporting and actionable intelligence that inform every strategic decision.',
  },
]

export default function Services() {
  return (
    <section className="section bg-light">
      <div className="container">
        <div className="text-center mb-20">
          <p className="text-yellow-600 font-semibold uppercase tracking-widest text-sm mb-4">Capabilities</p>
          <h2 className="heading-md mb-6">Comprehensive Solutions for Complex Challenges</h2>
          <div className="luxury-divider mx-auto"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We provide a full spectrum of marketing services designed to accelerate growth at every stage of your business journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="card-luxury p-8 rounded border border-gray-200"
            >
              <div className="w-12 h-1 bg-yellow-600 mb-6"></div>
              <h3 className="text-xl font-serif font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
