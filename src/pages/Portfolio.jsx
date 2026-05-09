import Portfolio from '../components/Portfolio'

export default function PortfolioPage() {
  return (
    <div className="pt-16">
      <section className="py-16 bg-black text-white">
        <div className="container text-center">
          <h1 className="heading-lg text-white mb-6">Our Work</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Strategic projects that delivered measurable results and transformed businesses.
          </p>
        </div>
      </section>
      <Portfolio />
    </div>
  )
}
