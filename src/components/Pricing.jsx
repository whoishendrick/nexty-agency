const plans = [
  {
    id: 1,
    name: 'Essential',
    price: '$4,500',
    period: '/month',
    description: 'Foundation services for growing companies',
    features: [
      'Strategic Planning',
      'Monthly Performance Reports',
      'Quarterly Strategy Review',
      'Email Support',
      'Up to 5 Marketing Channels',
      'Basic Analytics Dashboard',
    ],
    highlighted: false,
  },
  {
    id: 2,
    name: 'Premium',
    price: '$12,000',
    period: '/month',
    description: 'Comprehensive marketing solution',
    features: [
      'Full Strategic Management',
      'Multi-Channel Campaign Management',
      'Weekly Performance Reports',
      'Dedicated Account Manager',
      'Advanced Analytics & Insights',
      'Conversion Rate Optimization',
      'Priority Support',
      'Unlimited Marketing Channels',
    ],
    highlighted: true,
  },
  {
    id: 3,
    name: 'Enterprise',
    price: 'Custom',
    period: 'pricing',
    description: 'Tailored solutions for ambitious scale',
    features: [
      'Complete Digital Transformation',
      'Dedicated Team Assignment',
      'Custom Strategy & Analytics',
      'Monthly Executive Reports',
      '24/7 Premium Support',
      'Market Research & Competitive Analysis',
      'Full Brand Development',
      'Unlimited Everything',
    ],
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="text-center mb-20">
          <p className="text-yellow-600 font-semibold uppercase tracking-widest text-sm mb-4">Investment</p>
          <h2 className="heading-md mb-6">Simple, Transparent Pricing</h2>
          <div className="luxury-divider mx-auto"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Flexible plans designed for businesses at every scale. All plans include our proven methodology and dedicated support.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded p-8 transition duration-300 ${
                plan.highlighted
                  ? 'bg-black text-white shadow-2xl scale-105 ring-2 ring-yellow-500'
                  : 'bg-light text-gray-900 border border-gray-200'
              }`}
            >
              <h3 className={`text-2xl font-serif font-bold mb-2 ${plan.highlighted ? 'text-white' : ''}`}>{plan.name}</h3>
              <p className={plan.highlighted ? 'text-gray-300' : 'text-gray-600'}>
                {plan.description}
              </p>
              <div className="my-8">
                <div className={`text-4xl font-bold ${plan.highlighted ? 'text-yellow-500' : ''}`}>{plan.price}</div>
                <div className={plan.highlighted ? 'text-gray-300 text-sm' : 'text-gray-600 text-sm'}>
                  {plan.period}
                </div>
              </div>
              <button
                className={`w-full py-3 rounded font-semibold transition duration-300 mb-8 uppercase tracking-wide text-sm ${
                  plan.highlighted
                    ? 'bg-yellow-500 text-black hover:bg-yellow-400'
                    : 'border border-yellow-600 text-yellow-600 hover:bg-yellow-50'
                }`}
              >
                Schedule Call
              </button>
              <ul className={`space-y-3 text-sm ${plan.highlighted ? 'text-gray-200' : 'text-gray-700'}`}>
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className={`font-bold text-lg flex-shrink-0 ${plan.highlighted ? 'text-yellow-500' : 'text-yellow-600'}`}>✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
