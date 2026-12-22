import { Fragment } from 'react'
import { profile } from './content/profile'
import { vendit } from './content/vendit'
import { education, previousRoles, sideProjects, skills } from './content/career'
import type { CaseStudy } from './content/types'
import { Bullets, Chips, LinkButton, SectionHead } from './components/ui'

const nav = [
  { id: 'vendit', label: '벤디트' },
  { id: 'experience', label: '이전 경력' },
  { id: 'projects', label: '사이드 프로젝트' },
  { id: 'skills', label: '기술' },
  { id: 'contact', label: '연락' },
]

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-rule bg-paper/85 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="shrink-0 font-bold tracking-[-0.02em] text-ink no-underline">
          {profile.name}
        </a>
        <nav aria-label="섹션" className="-mr-2 overflow-x-auto [scrollbar-width:none]">
          <ul className="m-0 flex list-none gap-0.5 p-0">
            {nav.map((n) => (
              <li key={n.id} className="shrink-0">
                <a
                  href={`#${n.id}`}
                  className="block rounded-lg px-2.5 py-2 text-[14.5px] text-mute no-underline transition hover:bg-wash hover:text-ink"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="wrap pt-16 pb-4 lg:pt-24 lg:pb-6">
      <div className="max-w-[900px]">
        <p className="m-0 text-[15px] font-semibold text-blue">
          {profile.role}
        </p>
        <h1 className="mt-5 mb-0 text-[clamp(32px,5vw,52px)] font-bold leading-[1.22] tracking-[-0.04em]">
          {profile.headline.map((l) => (
            <span key={l} className="block lg:whitespace-nowrap">
              {l}
            </span>
          ))}
        </h1>
        <div className="mt-8 grid max-w-[760px] gap-3 text-[17.5px] text-mute text-pretty">
          {profile.intro.map((p) => (
            <p key={p} className="m-0">
              {p.split('\n').map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && <br className="max-md:hidden" />}
                  {line}{' '}
                </Fragment>
              ))}
            </p>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap gap-2">
          {profile.links.map((l, i) => (
            <LinkButton key={l.href} href={l.href} primary={i === 0}>
              {l.label}
            </LinkButton>
          ))}
        </div>
      </div>
    </section>
  )
}

const rowLabels: { key: 'problem' | 'approach' | 'result'; label: string }[] = [
  { key: 'problem', label: '문제' },
  { key: 'approach', label: '접근' },
  { key: 'result', label: '결과' },
]

function Case({ c }: { c: CaseStudy }) {
  return (
    <article id={c.id} className="grid gap-8 border-t border-rule py-12 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-14 lg:py-16">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="m-0 text-sm font-semibold text-blue">{c.tag}</p>
        <h3 className="mt-2 mb-0 text-[clamp(22px,2.6vw,27px)] font-bold leading-[1.35] tracking-[-0.03em]">{c.title}</h3>
        <p className="mt-4 mb-0 text-mute">{c.summary}</p>
        {c.flow && (
          <ol className="mt-6 mb-0 grid list-none gap-0 p-0">
            {c.flow.map((s, i) => (
              <li key={s} className="flex items-stretch gap-3">
                <span className="flex w-5 flex-col items-center">
                  <span className={`mt-[9px] size-2.5 shrink-0 rounded-full ${i === c.flow!.length - 1 ? 'bg-blue' : 'border-2 border-blue bg-paper'}`} />
                  {i < c.flow!.length - 1 && <span className="w-0.5 flex-1 bg-blue-wash" />}
                </span>
                <span className="pb-3 text-[15px] font-medium">{s}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
      <div className="grid gap-8">
        {rowLabels.map(({ key, label }) => (
          <div key={key} className={key === 'result' ? 'rounded-2xl bg-blue-wash px-5 py-5 sm:px-6' : ''}>
            <h4 className={`mt-0 mb-3 text-[15px] font-bold ${key === 'result' ? 'text-blue' : 'text-faint'}`}>{label}</h4>
            <Bullets items={c[key]} />
          </div>
        ))}
        <Chips items={c.keywords} />
      </div>
    </article>
  )
}

function Vendit() {
  return (
    <section id="vendit" aria-labelledby="vendit-title" className="wrap pt-20 lg:pt-28">
      <SectionHead
        id="vendit"
        title={vendit.title}
        lead={
          <>
            <span className="mb-3 block text-[15px] text-faint">
              <span className="font-semibold text-ink">{vendit.role}</span> · {vendit.period}
            </span>
            {vendit.lead}
          </>
        }
      />

      <nav aria-label="벤디트 사례" className="-mt-2 mb-2 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
        {vendit.cases.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className="shrink-0 rounded-full border border-rule px-4 py-2 text-[14.5px] font-semibold text-ink no-underline transition hover:border-blue hover:bg-blue-wash hover:text-blue"
          >
            {c.tag}
          </a>
        ))}
      </nav>

      {vendit.cases.map((c) => (
        <Case key={c.id} c={c} />
      ))}

      <div className="grid gap-4 border-t border-rule pt-8 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] md:gap-14">
        <h3 className="m-0 text-[15px] font-bold">맡은 범위</h3>
        <div className="grid gap-4">
          <p className="m-0 text-mute">{vendit.scopeLine}</p>
          <Chips items={vendit.stack} />
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="wrap pt-20 lg:pt-28">
      <SectionHead id="experience" title="이전 경력" />
      {previousRoles.map((r) => (
        <article key={r.company} className="grid gap-4 border-t border-rule py-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
          <div>
            <h3 className="m-0 text-xl font-bold tracking-[-0.02em]">{r.company}</h3>
            <p className="m-0 mt-1 text-[15px] text-mute">{r.role}</p>
            <p className="m-0 text-[15px] text-faint">{r.period}</p>
          </div>
          <div className="grid max-w-[760px] gap-5">
            <p className="m-0 text-[17px]">{r.summary}</p>
            <Bullets items={r.highlights} tone="mute" />
            {r.stack && <Chips items={r.stack} />}
          </div>
        </article>
      ))}
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="wrap pt-20 lg:pt-28">
      <SectionHead id="projects" title="사이드 프로젝트" lead="기획부터 구현, 배포와 운영, 유지보수까지 혼자 맡았습니다." />
      <div className={`grid gap-5 ${sideProjects.length > 1 ? 'md:grid-cols-2' : 'max-w-[760px]'}`}>
        {sideProjects.map((p) => (
          <article key={p.name} className="flex flex-col rounded-3xl bg-wash p-7 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="m-0 text-[22px] font-bold tracking-[-0.03em]">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-ink/25 underline-offset-[6px] transition-colors hover:text-blue hover:decoration-blue"
                >
                  {p.name}
                  <span aria-hidden className="ml-1 text-[0.7em] text-faint">↗</span>
                </a>
              </h3>
              <span className="text-sm text-faint">{p.period}</span>
            </div>
            <p className="mt-3 mb-5 text-mute">{p.summary}</p>
            <div className="flex-1">
              <Bullets items={p.points} />
            </div>
            <div className="mt-6">
              <Chips items={p.stack} onWash />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="wrap pt-20 lg:pt-28">
      <SectionHead id="skills" title="기술" />
      <dl className="m-0 grid gap-x-12 border-t border-rule md:grid-cols-2">
        {skills.map((g) => (
          <div key={g.group} className="grid grid-cols-[130px_minmax(0,1fr)] gap-4 border-b border-rule py-4">
            <dt className="text-[15px] font-bold">{g.group}</dt>
            <dd className="m-0 text-[15.5px] text-mute">{g.items.join(' · ')}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-16 mb-6 text-xl font-bold tracking-[-0.02em]">교육 · 학력</h3>
      <ul className="m-0 grid list-none gap-3 p-0">
        {education.map((e) => (
          <li key={e.title} className="grid gap-x-12 gap-y-0.5 md:grid-cols-[220px_minmax(0,1fr)]">
            <span className="text-[15px] text-faint">{e.period}</span>
            <span>
              <strong className="font-semibold">{e.title}</strong>
              {e.detail && <span className="ml-2 text-[15px] text-mute">{e.detail}</span>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Contact() {
  return (
    <footer id="contact" className="mt-24 bg-band text-white lg:mt-32">
      <div className="wrap py-16 lg:py-20">
        <h2 className="m-0 text-[clamp(28px,4vw,40px)] font-bold leading-[1.2] tracking-[-0.03em]">함께 이야기 나눠요</h2>
        <p className="mt-3 mb-0 text-[17px] text-white/75">{profile.contactLead}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {profile.links.map((l, i) => (
            <LinkButton key={l.href} href={l.href} primary={i === 0} inverted>
              {l.label}
            </LinkButton>
          ))}
        </div>
        <p className="mt-14 mb-0 text-sm text-white/55">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Vendit />
        <Experience />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </>
  )
}
