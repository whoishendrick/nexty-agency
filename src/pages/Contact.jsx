import ContactForm from '../components/ContactForm'

export default function ContactPage() {
  return (
    <div className="pt-16">
      <section className="py-16 bg-black text-white">
        <div className="container text-center">
          <h1 className="heading-lg text-white mb-6">Let's Work Together</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ready to accelerate growth? Let's explore how we can transform your marketing.
          </p>
        </div>
      </section>
      <ContactForm />
    </div>
  )
}
