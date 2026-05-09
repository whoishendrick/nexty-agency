import Team from '../components/Team'

export default function TeamPage() {
  return (
    <div className="pt-16">
      <section className="py-16 bg-black text-white">
        <div className="container text-center">
          <h1 className="heading-lg text-white mb-6">Meet Our Team</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Strategists, creatives, and analysts dedicated to driving your growth.
          </p>
        </div>
      </section>
      <Team />
    </div>
  )
}
