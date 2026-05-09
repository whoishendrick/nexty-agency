const testimonials = [
  {
    id: 1,
    name: 'Rachel Sterling',
    title: 'Chief Marketing Officer, Momentum Labs',
    text: 'Nexty transformed our marketing approach from reactive to strategic. Their insights and execution elevated our brand positioning and our revenue by 40% in year one.',
  },
  {
    id: 2,
    name: 'David Park',
    title: 'Founder & CEO, Ascend Capital',
    text: 'Working with Nexty was the best business decision we made. They understood our market better than we did and built a strategy that delivered $3M in incremental revenue.',
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    title: 'VP Marketing, Premier Goods Co.',
    text: 'Their strategic depth and creative excellence are unmatched. They don\'t just execute—they think strategically about your business and market positioning.',
  },
  {
    id: 4,
    name: 'Michael Zhang',
    title: 'President, CloudSync Technologies',
    text: 'Exceptional team. They brought rigor and professionalism to our growth strategy. The results speak for themselves—10x growth in qualified leads.',
  },
]

export default function Testimonials() {
  return (
    <section className="section bg-light">
      <div className="container">
        <div className="text-center mb-20">
          <p className="text-yellow-600 font-semibold uppercase tracking-widest text-sm mb-4">Client Success</p>
          <h2 className="heading-md mb-6">Trusted by Industry Leaders</h2>
          <div className="luxury-divider mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="card-luxury p-8 rounded flex flex-col"
            >
              <p className="text-gray-700 italic text-lg leading-relaxed mb-6 flex-grow">
                "{testimonial.text}"
              </p>
              <div className="border-t border-gray-200 pt-6">
                <p className="font-serif font-bold text-black">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
