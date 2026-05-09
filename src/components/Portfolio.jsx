const caseStudies = [
  {
    id: 1,
    title: 'Luxury E-Commerce Expansion',
    category: 'Strategy & Branding',
    result: '+$4.2M Revenue',
    metrics: '312% ROI',
    description: 'Led comprehensive rebranding and digital expansion for premium fashion retailer, resulting in $4.2M additional annual revenue.',
  },
  {
    id: 2,
    title: 'SaaS Market Penetration',
    category: 'Paid Acquisition',
    result: '10x Lead Growth',
    metrics: '38% CAC Reduction',
    description: 'Architected multi-channel acquisition strategy for enterprise software, generating 847 qualified leads monthly.',
  },
  {
    id: 3,
    title: 'Content-Driven Growth',
    category: 'Content & SEO',
    result: '2.1M Organic Visits',
    metrics: '#1 Rankings',
    description: 'Developed editorial strategy and content system that captured 45 high-value keyword positions in 18 months.',
  },
  {
    id: 4,
    title: 'Brand Positioning Campaign',
    category: 'Strategy & Creative',
    result: '89% Brand Lift',
    metrics: '420% Engagement',
    description: 'Executed integrated brand campaign that increased market perception and drove industry recognition.',
  },
  {
    id: 5,
    title: 'Conversion Rate Optimization',
    category: 'Analytics & UX',
    result: '156% Conversion Lift',
    metrics: '$8.7M Incremental',
    description: 'Systematic CRO program that improved website conversion rate through data-driven testing and design refinement.',
  },
  {
    id: 6,
    title: 'Market Launch Strategy',
    category: 'Go-To-Market',
    result: '6 Months to $2M ARR',
    metrics: '250% YoY Growth',
    description: 'Developed complete go-to-market strategy and execution plan for Series A startup entry into new market vertical.',
  },
]

export default function Portfolio() {
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="text-center mb-20">
          <p className="text-yellow-600 font-semibold uppercase tracking-widest text-sm mb-4">Case Studies</p>
          <h2 className="heading-md mb-6">Proven Results Across Industries</h2>
          <div className="luxury-divider mx-auto"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Discover how we've delivered transformative results for industry-leading brands.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="card-luxury rounded p-8 flex flex-col"
            >
              <div className="mb-6">
                <p className="text-yellow-600 font-semibold text-xs uppercase tracking-widest mb-2">{study.category}</p>
                <h3 className="text-lg font-serif font-bold mb-3">{study.title}</h3>
              </div>
              <div className="mb-6 pb-6 border-b border-gray-200">
                <p className="text-2xl font-bold text-black mb-1">{study.result}</p>
                <p className="text-sm text-yellow-600 font-semibold">{study.metrics}</p>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed flex-grow">{study.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
