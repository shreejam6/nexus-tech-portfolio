import SectionHeading from '../components/SectionHeading'
import Section from '../components/ui/Section'
import ProcessTimeline from '../components/ProcessTimeline'
import Icon from '../components/icons/Icon'
import Glow from '../components/ui/Glow'
import { Stagger, StaggerItem, Tilt } from '../components/fx/Motion'
import { iconTile, panel, panelHover } from '../components/ui/styles'

const reasons = [
  { icon: 'Target', title: 'Business-First Approach', text: 'We start by understanding your goals, processes and constraints before recommending any technology.' },
  { icon: 'Puzzle', title: 'Custom-Built Solutions', text: 'Software designed around how your business works, rather than forcing your team into a generic tool.' },
  { icon: 'Layers', title: 'Scalable Architecture', text: 'Clean, modular foundations that grow with your users, data and ambitions.' },
  { icon: 'Workflow', title: 'Automation-Focused', text: 'We look for repetitive work in every project and design it out wherever it makes sense.' },
  { icon: 'Network', title: 'Seamless Integrations', text: 'New systems that connect to the tools you already use, so data flows instead of being re-typed.' },
  { icon: 'Handshake', title: 'Long-Term Partnership', text: 'Support, improvements and new capabilities long after launch — we are invested in your progress.' },
]

/** Why Nexus Tech + development process, flowing as one chapter. */
export default function WhyUs() {
  return (
    <Section id="why-us">
      <Glow className="top-1/3 -right-72" color="bg-sky/10" />
      <SectionHeading
        align="center"
        eyebrow="05 · Why Nexus Tech"
        title="More Than Technology. A Partner in Progress."
        description="We don't just build software. We build solutions that move businesses forward."
      />

      <Stagger as="ul" className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
        {reasons.map((r, i) => (
          <StaggerItem as="li" key={r.title}>
            <Tilt className={`group relative h-full overflow-hidden p-7 ${panel} ${panelHover}`}>
              <span className="pointer-events-none absolute -top-4 right-4 font-display text-[5.5rem] leading-none font-extrabold text-white/[0.03] transition-colors duration-500 select-none group-hover:text-sky/[0.08]" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={iconTile}><Icon name={r.icon} className="h-5 w-5" /></span>
              <h3 className="mt-6 text-lg font-bold text-white">{r.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{r.text}</p>
            </Tilt>
          </StaggerItem>
        ))}
      </Stagger>

      <div id="process" className="mt-36 scroll-mt-28">
        <SectionHeading
          align="center"
          eyebrow="06 · How we work"
          title="From Idea to Implementation."
          description="A clear, collaborative process that keeps you informed at every stage."
        />
        <ProcessTimeline />
      </div>
    </Section>
  )
}
