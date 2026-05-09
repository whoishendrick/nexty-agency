import Hero from '../components/Hero'
import Services from '../components/Services'
import Portfolio from '../components/Portfolio'
import Pricing from '../components/Pricing'
import Testimonials from '../components/Testimonials'
import Blog from '../components/Blog'
import ContactForm from '../components/ContactForm'

export default function Home() {
  return (
    <div className="pt-16">
      <Hero />
      <Services />
      <Portfolio />
      <Pricing />
      <Testimonials />
      <Blog />
      <ContactForm />
    </div>
  )
}
