import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { name: 'Services', path: '/services' },
    { name: 'Work', path: '/portfolio' },
    { name: 'Team', path: '/team' },
    { name: 'Insights', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <nav className="bg-white shadow-sm fixed w-full top-0 z-50 border-b border-gray-200">
      <div className="container flex justify-between items-center h-16">
        <Link to="/" className="text-2xl font-serif font-bold text-black">
          NEXTY
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-gray-700 hover:text-yellow-600 transition duration-300 font-medium text-sm uppercase tracking-wide"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button className="btn-primary hidden md:block">Start Project</button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="w-6 h-0.5 bg-black transition duration-300"></span>
          <span className="w-6 h-0.5 bg-black transition duration-300"></span>
          <span className="w-6 h-0.5 bg-black transition duration-300"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="container py-4 flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-gray-700 hover:text-yellow-600 transition duration-300 font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button className="btn-primary w-full">Start Project</button>
          </div>
        </div>
      )}
    </nav>
  )
}
