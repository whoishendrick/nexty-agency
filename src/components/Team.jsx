const team = [
  {
    id: 1,
    name: 'Alexander Reid',
    role: 'Founder & Chief Strategist',
    bio: '15+ years building and scaling brands. Former VP Marketing at Series B SaaS company.',
  },
  {
    id: 2,
    name: 'Jessica Cross',
    role: 'Creative Director',
    bio: 'Award-winning creative with expertise in brand positioning and campaign strategy.',
  },
  {
    id: 3,
    name: 'Marcus Johnson',
    role: 'Growth Specialist',
    bio: 'Data scientist focused on performance optimization and scalable growth systems.',
  },
  {
    id: 4,
    name: 'Sarah Chen',
    role: 'Research & Strategy',
    bio: 'Market intelligence expert. Deep expertise in competitive positioning and insights.',
  },
]

export default function Team() {
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="text-center mb-20">
          <p className="text-yellow-600 font-semibold uppercase tracking-widest text-sm mb-4">Our Team</p>
          <h2 className="heading-md mb-6">Strategists & Creatives</h2>
          <div className="luxury-divider mx-auto"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            A team of seasoned strategists, creatives, and analysts focused on delivering measurable results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div
              key={member.id}
              className="card-luxury rounded p-8 text-center"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-full mx-auto mb-6"></div>
              <h3 className="text-lg font-serif font-bold mb-1">{member.name}</h3>
              <p className="text-yellow-600 font-semibold text-sm uppercase tracking-wide mb-4">{member.role}</p>
              <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
