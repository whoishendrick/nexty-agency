import Services from '../components/Services'

export default function ServicesPage() {
  return (
    <div className="pt-16">
      <section className="py-16 bg-black text-white">
        <div className="container text-center">
          <h1 className="heading-lg text-white mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Comprehensive marketing solutions designed to accelerate growth and drive measurable business impact.
          </p>
        </div>
      </section>
      <Services />
    </div>
  )
}
