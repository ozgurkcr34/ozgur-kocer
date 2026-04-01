import SectionLabel from '../ui/SectionLabel'
import RevealWrapper from '../ui/RevealWrapper'
import Divider from '../ui/Divider'

const PROJECTS = [
  {
    id: 'takvim',
    number: '01',
    name: 'Takvim',
    subtitle: 'Appointment Management System',
    role: 'Full-Stack · Product Design',
    stack: ['Next.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    description:
      'Built for the service industry because the tools that existed weren\'t made by people who\'d stood behind a chair. Takvim handles multi-staff scheduling, client reminders, and revenue tracking — without the bloat.',
    status: 'Personal Project',
    year: '2024',
  },
  {
    id: 'stok',
    number: '02',
    name: 'Stok',
    subtitle: 'Inventory Tracker for Independent Shops',
    role: 'Mobile Development · UX',
    stack: ['React Native', 'Supabase', 'Expo'],
    description:
      'Running out of a product mid-service teaches urgency. Stok is a lightweight real-time inventory tracker with low-stock alerts, built for independent barbershops and salons.',
    status: 'Open Source',
    year: '2023',
  },
  {
    id: 'portfolyo',
    number: '03',
    name: 'Portfolyo',
    subtitle: 'This Site — Open Source Template',
    role: 'Design Systems · Motion',
    stack: ['Next.js 16', 'Tailwind v4', 'TypeScript'],
    description:
      'A bespoke portfolio system for creative professionals who live across two disciplines. Every spacing decision, every type pairing reflects the duality of code and craft.',
    status: 'Open Source',
    year: '2025',
  },
]

export default function Forge() {
  return (
    <section id="forge" className="py-32 md:py-40">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 lg:px-20">

        <RevealWrapper>
          <SectionLabel number="03" title="The Forge" />
        </RevealWrapper>

        <RevealWrapper delay={100}>
          <div className="flex items-end justify-between mb-20 flex-wrap gap-6">
            <h2
              className="font-display font-black leading-tight text-parchment max-w-md"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
            >
              Development work.<br />Built with intent.
            </h2>
            <p className="font-serif italic text-parchment-dim max-w-xs text-sm leading-relaxed">
              Every project here solved a problem I lived personally before I wrote a single line.
            </p>
          </div>
        </RevealWrapper>

        <Divider className="mb-4" />

        {/* Project list */}
        <div className="flex flex-col divide-y divide-parchment/5">
          {PROJECTS.map((project, i) => (
            <RevealWrapper key={project.id} delay={i * 120}>
              <article className="project-card group py-12 pl-6 -ml-6 cursor-default">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">

                  {/* Index + year */}
                  <div className="lg:col-span-1 flex lg:flex-col gap-6 lg:gap-2 items-baseline lg:items-start">
                    <span className="font-mono text-xs text-cobalt">{project.number}</span>
                    <span className="font-mono text-[10px] text-parchment-dim tracking-wider hidden lg:block">
                      {project.year}
                    </span>
                  </div>

                  {/* Main content */}
                  <div className="lg:col-span-7">
                    <div className="flex items-baseline gap-4 mb-2 flex-wrap">
                      <h3 className="font-display font-black text-2xl md:text-3xl text-parchment group-hover:text-cobalt transition-colors duration-300">
                        {project.name}
                      </h3>
                      <span className="font-serif italic text-parchment-dim text-base">
                        {project.subtitle}
                      </span>
                    </div>
                    <p className="font-mono text-[10px] text-parchment-dim mb-4 tracking-widest uppercase">
                      {project.role}
                    </p>
                    <p className="text-sm text-parchment-dim leading-loose max-w-prose">
                      {project.description}
                    </p>
                  </div>

                  {/* Stack + status */}
                  <div className="lg:col-span-4 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[9px] text-cobalt border border-cobalt/25 px-2 py-1 tracking-widest uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[9px] text-parchment-dim tracking-widest uppercase">
                      ◦ {project.status}
                    </span>
                  </div>

                </div>
              </article>
            </RevealWrapper>
          ))}
        </div>

      </div>
    </section>
  )
}
