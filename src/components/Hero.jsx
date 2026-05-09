import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="pt-32 pb-24 gradient-luxury text-white">
      <div className="container text-center">
        <div className="mb-8">
          <p className="text-yellow-500 font-semibold uppercase tracking-widest text-sm mb-4">Premium Digital Solutions</p>
          <h1 className="heading-lg text-white mb-8">
            Strategic Marketing That Drives Real Growth
          </h1>
        </div>
        <p className="text-xl mb-12 text-gray-300 max-w-3xl mx-auto leading-relaxed">
          We're a boutique digital agency specializing in transforming ambitious brands into market leaders. Through data-driven strategy and creative excellence, we deliver measurable results that impact your bottom line.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="px-8 py-3 rounded font-semibold text-black bg-yellow-500 hover:bg-yellow-400 transition duration-300 uppercase tracking-wide">
            Schedule Consultation
          </button>
          <Link to="/portfolio" className="px-8 py-3 rounded font-semibold text-yellow-500 border-2 border-yellow-500 hover:bg-yellow-500 hover:text-black transition duration-300 uppercase tracking-wide">
            View Case Studies
          </Link>
        </div>
      </div>
    </section>
  )
}
