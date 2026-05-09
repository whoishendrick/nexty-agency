import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black text-gray-300">
      <div className="container py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-white mb-4">NEXTY</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Strategic marketing for ambitious brands. We deliver growth through data-driven strategy and creative excellence.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif font-bold text-white mb-6 uppercase text-sm tracking-wider">Services</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link to="/services" className="hover:text-yellow-500 transition">Strategic Planning</Link></li>
              <li><Link to="/services" className="hover:text-yellow-500 transition">Brand Development</Link></li>
              <li><Link to="/services" className="hover:text-yellow-500 transition">Performance Marketing</Link></li>
              <li><Link to="/services" className="hover:text-yellow-500 transition">Analytics & Insights</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-serif font-bold text-white mb-6 uppercase text-sm tracking-wider">Company</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-yellow-500 transition">Home</Link></li>
              <li><Link to="/portfolio" className="hover:text-yellow-500 transition">Work</Link></li>
              <li><Link to="/team" className="hover:text-yellow-500 transition">Team</Link></li>
              <li><Link to="/blog" className="hover:text-yellow-500 transition">Insights</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold text-white mb-6 uppercase text-sm tracking-wider">Connect</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="mailto:hello@nexty.com" className="hover:text-yellow-500 transition">hello@nexty.com</a></li>
              <li><a href="tel:+1234567890" className="hover:text-yellow-500 transition">+1 (234) 567-890</a></li>
              <li className="pt-2">
                <div className="flex gap-4">
                  <a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">Twitter</a>
                  <a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">LinkedIn</a>
                  <a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">Instagram</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
            <p>&copy; {currentYear} Nexty Agency. All rights reserved.</p>
            <div className="flex gap-6 mt-6 md:mt-0">
              <Link to="/privacy" className="hover:text-yellow-500 transition">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-yellow-500 transition">Terms of Service</Link>
              <a href="#" className="hover:text-yellow-500 transition">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
