import { useEffect, useRef, useState, type CSSProperties } from 'react'
import './App.css'

const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gvarun69/' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/Varung69/' },
  { label: 'CodeChef', href: 'https://www.codechef.com/users/varung69' },
  { label: 'Codeforces', href: 'https://codeforces.com/profile/varun69' },
]

function SocialIcon({ label }: { label: string }) {
  if (label === 'LinkedIn') return <svg className="social-icon linkedin-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.8h14a1.2 1.2 0 0 1 1.2 1.2v14a1.2 1.2 0 0 1-1.2 1.2H5A1.2 1.2 0 0 1 3.8 19V5A1.2 1.2 0 0 1 5 3.8Z"/><path d="M7.5 10v6.5M7.5 7.4v.1M11 16.5V10h2.2v1c.5-.8 1.2-1.2 2.2-1.2 1.7 0 2.6 1.1 2.6 3v3.7"/></svg>
  const slug = label === 'LeetCode' ? 'leetcode' : label === 'CodeChef' ? 'codechef' : 'codeforces'
  return <img className="social-icon brand-icon" src={`/brands/${slug}.svg`} alt="" aria-hidden="true" />
}

const networkNotes = [
  { label: 'Curiosity', position: 'curiosity', note: 'A good question is where every learning journey starts.' },
  { label: 'Practice', position: 'practice', note: 'I keep showing up for algorithms, data structures, and new challenges.' },
  { label: 'Consistency', position: 'consistency', note: 'Small, steady efforts have earned my LeetCode 50-day and 100-day badges.' },
  { label: 'Growth', position: 'growth', note: 'I’m building a technical foundation and learning from the people around me.' },
]

const petIntroductions = {
  hero: 'Hi, I’m Varun, a second-year CSE student from the Nilgiris. I’m focused on problem solving and growing as a developer.',
  about: 'I’m building a strong foundation in data structures and algorithms, while practicing C++ and Java. I’ve completed coursework in Operating Systems, Graph Theory, DSA, Data Design, Design and Analysis of Algorithms, Advanced Algorithms, Artificial Intelligence, Java, Oracle DBMS, Discrete Mathematics, and Random Processes.',
  skills: 'Competitive programming and DSA are my strongest focus. I’m growing my skills in C++ and Java, and have completed Operating Systems coursework.',
  milestones: 'I keep showing up: I’ve earned LeetCode’s 50- and 100-day badges and completed courses and certifications.',
  leadership: 'I served as first-year President of the Student Leadership Council and now help lead Inovex and Kindle Club.',
  devfest: 'I attended Google DevFest 2026 at Kumaraguru College of Technology to learn from the developer community.',
  contact: 'I’m open to internship opportunities. You can reach me by email or find me on my coding profiles.',
}

type AIVisitor = { id: number; x: number; originX: number; y: number; character: 'chatgpt' | 'gemini' | 'claude' | 'antigravity' | 'copilot' | 'cursor' | 'deepseek'; entry: 'left' | 'right' | 'top' | 'bottom' }
type ParticleBurst = { id: number; x: number; y: number }

function NetworkMap() {
  const [activeNote, setActiveNote] = useState(networkNotes[0])
  return <div className="network-art" role="group" aria-label="Interactive learning network. Choose a node to explore a note">
    <div className="network-meta"><span>LEARNING IN PUBLIC</span></div>
    <svg viewBox="0 0 600 440" aria-hidden="true" className="network-svg">
      <defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M 28 0 L 0 0 0 28" fill="none" className="grid-line" /></pattern></defs>
      <rect width="600" height="440" fill="url(#grid)" />
      <g className="network-lines">
        <path d="M86 91L226 139L337 79L478 127L403 229L507 337L348 358L230 297L95 344L148 221L86 91M226 139L230 297M337 79L348 358M478 127L230 297M148 221L403 229L226 139M95 344L403 229" />
        <path className="line-dash" d="M86 91L337 79L403 229L348 358L95 344L86 91" />
      </g>
      <g className="network-points">
        <circle cx="86" cy="91" r="5"/><circle cx="226" cy="139" r="5"/><circle cx="337" cy="79" r="4"/><circle cx="478" cy="127" r="6"/><circle cx="148" cy="221" r="4"/><circle cx="403" cy="229" r="5"/><circle cx="95" cy="344" r="6"/><circle cx="230" cy="297" r="5"/><circle cx="348" cy="358" r="4"/><circle cx="507" cy="337" r="5"/>
      </g>
      <g className="node-labels"><text x="86" y="75" textAnchor="middle">CURIOSITY</text><text x="478" y="108" textAnchor="middle">PRACTICE</text><text x="95" y="366" textAnchor="middle">CONSISTENCY</text><text x="507" y="360" textAnchor="middle">GROWTH</text></g>
    </svg>
    {networkNotes.map((item) => <button key={item.position} type="button" className={`network-hotspot ${item.position} ${activeNote.position === item.position ? 'is-selected' : ''}`} onMouseEnter={() => setActiveNote(item)} onFocus={() => setActiveNote(item)} onClick={() => setActiveNote(item)} aria-pressed={activeNote.position === item.position} aria-label={`${item.label}: ${item.note}`} />)}
    <div className="network-center" aria-live="polite"><span>AT THE CENTER · {activeNote.label.toUpperCase()}</span><strong>Problem<br />solving</strong><p>{activeNote.note}</p></div>
    <span className="network-caption">A FOUNDATION, ALWAYS IN PROGRESS <b>↗</b></span>
  </div>
}

// Snapshot from Varun's public LeetCode calendar, retrieved on Dec 17, 2026.
// Each entry is a UTC day timestamp followed by the number of submissions.
const leetcodeActivity = Object.fromEntries('1782172800:1 1782259200:11 1782345600:7 1782432000:1 1782518400:4 1782604800:4 1782691200:4 1782777600:1 1782864000:1 1782950400:2 1783036800:1 1783123200:1 1783209600:4 1783296000:2 1783382400:2 1783468800:1 1783555200:2 1783641600:1 1783728000:2 1783814400:5 1783900800:1 1783987200:1 1784073600:1 1784160000:3 1784246400:3 1784332800:1 1784419200:2 1784505600:1 1784592000:1 1784678400:2 1784764800:2 1784851200:1 1784937600:1 1785024000:3 1785110400:1 1785196800:1 1785369600:1 1785456000:1 1785542400:1 1785628800:1 1785715200:1 1785801600:3 1785888000:1 1785974400:1 1786060800:1 1786147200:4 1786233600:3 1786320000:1 1786406400:1 1786492800:3 1786579200:1 1786665600:2 1786752000:2 1786838400:4 1786924800:2 1787011200:1 1787097600:1 1787184000:1 1787270400:2 1787356800:1 1787529600:1 1787616000:2 1787702400:1 1787788800:1 1787875200:1 1787961600:1 1788048000:1 1788134400:1 1788220800:1 1788307200:1 1788393600:1 1788480000:1 1788566400:1 1788652800:2 1788739200:1 1788825600:1 1788912000:1 1788998400:1 1789084800:1 1789171200:3 1789257600:1 1789603200:1 1789776000:1 1789948800:1 1790035200:1 1791072000:1 1791158400:2 1791244800:1 1791331200:1 1791504000:1 1791676800:1 1791763200:3 1791849600:1 1791936000:1 1792022400:1 1792108800:1 1792195200:1 1792281600:1 1792368000:1 1792454400:1 1792540800:2 1792627200:1 1792713600:1 1792800000:1 1793059200:1 1794182400:1 1794268800:1 1795046400:2 1795651200:1 1795737600:1 1795910400:1 1796515200:4 1796601600:1 1796688000:5 1797292800:1 1797379200:1 1797465600:1'.split(' ').map((entry) => {
  const [timestamp, submissions] = entry.split(':').map(Number)
  return [new Date(timestamp * 1000).toISOString().slice(0, 10), submissions]
})) as Record<string, number>

function LeetCodeHeatmap() {
  const today = new Date(Date.UTC(2026, 11, 17))
  const firstActivity = new Date(Date.UTC(2026, 5, 23))
  const start = new Date(firstActivity)
  start.setUTCDate(start.getUTCDate() - ((start.getUTCDay() + 6) % 7))
  const days: { date: string; count: number; month: string }[] = []
  for (const cursor = new Date(start); cursor <= today; cursor.setUTCDate(cursor.getUTCDate() + 1)) {
    const date = cursor.toISOString().slice(0, 10)
    days.push({ date, count: leetcodeActivity[date] ?? 0, month: cursor.getUTCDate() === 1 ? cursor.toLocaleString('en', { month: 'short', timeZone: 'UTC' }) : '' })
  }
  const activeDays = Object.keys(leetcodeActivity).length
  const weeks = Array.from({ length: Math.ceil(days.length / 7) }, (_, week) => days.slice(week * 7, week * 7 + 7))
  return <article className="heatmap-card" aria-label="LeetCode submission activity in 2026">
    <div className="heatmap-header"><div><span className="proof-type">LEETCODE · 2026</span><h3>Practice, day by day.</h3></div><a href="https://leetcode.com/u/Varung69/" target="_blank" rel="noreferrer" aria-label="Open Varun's LeetCode profile">↗</a></div>
    <div className="heatmap-stats"><strong>{activeDays}</strong><span>active days this year</span><strong>36</strong><span>day streak</span></div>
    <div className="heatmap-scroll"><div className="heatmap-months" aria-hidden="true">{weeks.map((week, index) => <span key={index}>{week.find((day) => day.month)?.month ?? ''}</span>)}</div><div className="heatmap-body"><div className="heatmap-weekdays" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div><div className="heatmap-grid" role="img" aria-label={`LeetCode submissions: ${activeDays} active days in 2026 through December 17`}>{weeks.map((week, weekIndex) => <div className="heatmap-week" key={weekIndex}>{week.map((day) => <span key={day.date} className={`heatmap-day level-${day.count === 0 ? 0 : day.count < 3 ? 1 : day.count < 6 ? 2 : 3}`} title={`${day.date}: ${day.count} ${day.count === 1 ? 'submission' : 'submissions'}`} aria-label={`${day.date}: ${day.count} ${day.count === 1 ? 'submission' : 'submissions'}`} />)}</div>)}</div></div></div>
    <div className="heatmap-footer"><span>Jun 23 — Dec 17, 2026</span><span className="heatmap-legend">Less <i className="level-0"/><i className="level-1"/><i className="level-2"/><i className="level-3"/> More</span></div>
  </article>
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try { return localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light' } catch { return 'light' }
  })
  const [emailCopied, setEmailCopied] = useState(false)
  const [petOpen, setPetOpen] = useState(false)
  const [petText, setPetText] = useState(petIntroductions.hero)
  const [aiVisitors, setAiVisitors] = useState<AIVisitor[]>([])
  const [activeAIId, setActiveAIId] = useState<number | null>(null)
  const [particleBursts, setParticleBursts] = useState<ParticleBurst[]>([])
  const [aiMessage, setAiMessage] = useState('')
  const brainPetRef = useRef<HTMLButtonElement>(null)
  const themeToggleRef = useRef<HTMLButtonElement>(null)
  const mouseXRef = useRef(typeof window === 'undefined' ? 0 : window.innerWidth / 2)
  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    const toggleBounds = themeToggleRef.current?.getBoundingClientRect()
    if (toggleBounds) {
      document.documentElement.style.setProperty('--theme-origin-x', `${toggleBounds.left + toggleBounds.width / 2}px`)
      document.documentElement.style.setProperty('--theme-origin-y', `${toggleBounds.top + toggleBounds.height / 2}px`)
    }
    const transitionDocument = document as Document & { startViewTransition?: (update: () => void) => { finished: Promise<void> } }
    if (transitionDocument.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      transitionDocument.startViewTransition(() => {
        document.documentElement.dataset.theme = nextTheme
        setTheme(nextTheme)
      })
    } else setTheme(nextTheme)
  }
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Theme still works when storage is unavailable. */ }
  }, [theme])
  useEffect(() => {
    const root = document.documentElement
    const originalScrollBehavior = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    let frame = 0
    const stopScroll = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
    }
    const scrollKey = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) stopScroll()
    }
    const followAnchor = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (!(event.target instanceof Element)) return
      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]')
      const href = anchor?.getAttribute('href')
      if (!anchor || !href || href === '#' || anchor.target === '_blank' || anchor.hasAttribute('download')) return
      const destination = document.getElementById(decodeURIComponent(href.slice(1)))
      if (!destination) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      event.preventDefault()
      stopScroll()
      if (window.location.hash !== href) window.history.pushState({}, '', href)
      const startY = window.scrollY
      const endY = Math.max(0, destination.getBoundingClientRect().top + startY - 24)
      const distance = endY - startY
      const duration = Math.max(700, Math.min(1400, Math.abs(distance) * 0.42))
      const startedAt = performance.now()
      const step = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration)
        const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - ((-2 * progress + 2) ** 3) / 2
        window.scrollTo(0, startY + distance * eased)
        if (progress < 1) frame = window.requestAnimationFrame(step)
        else { window.scrollTo(0, endY); frame = 0 }
      }
      frame = window.requestAnimationFrame(step)
    }
    document.addEventListener('click', followAnchor)
    window.addEventListener('wheel', stopScroll, { passive: true })
    window.addEventListener('touchstart', stopScroll, { passive: true })
    window.addEventListener('keydown', scrollKey)
    return () => {
      stopScroll()
      root.style.scrollBehavior = originalScrollBehavior
      document.removeEventListener('click', followAnchor)
      window.removeEventListener('wheel', stopScroll)
      window.removeEventListener('touchstart', stopScroll)
      window.removeEventListener('keydown', scrollKey)
    }
  }, [])
  useEffect(() => {
    if (!emailCopied) return
    const timeout = window.setTimeout(() => setEmailCopied(false), 1800)
    return () => window.clearTimeout(timeout)
  }, [emailCopied])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const targets = Array.from(document.querySelectorAll<HTMLElement>(
      '.intro-strip > *, .skills-section > *, .skill-row, .proof-title, .proof-card, .experience-heading, .timeline-item, .field-note > *, .contact-section > *, .contact-main > *, .social-links a',
    ))
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-scroll-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.14, rootMargin: '0px 0px -7% 0px' })
    targets.forEach((target, index) => {
      target.classList.add('scroll-reveal')
      target.style.setProperty('--reveal-delay', `${(index % 3) * 75}ms`)
      observer.observe(target)
    })
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-pet-section]'))
    let frame = 0
    const updateIntroduction = () => {
      const marker = window.innerHeight * 0.42
      const active = sections.find((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= marker && bounds.bottom > marker
      })
      const sectionKey = active?.dataset.petSection as keyof typeof petIntroductions | undefined
      if (sectionKey && petIntroductions[sectionKey]) setPetText(petIntroductions[sectionKey])
    }
    const onScroll = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(updateIntroduction)
    }
    updateIntroduction()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.cancelAnimationFrame(frame)
    }
  }, [])
  useEffect(() => {
    const pet = brainPetRef.current
    if (!pet) return
    let walkTimer = 0
    let lastX = window.innerWidth / 2
    let nextX = lastX
    if (pet.parentElement) {
      const stage = pet.parentElement
      stage.style.left = `${window.innerWidth / 2}px`
      stage.style.top = ''
    }
    pet.style.left = ''
    pet.style.top = ''
    const movePet = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const edgePadding = pet.offsetWidth / 2 + 12
      nextX = Math.max(edgePadding, Math.min(window.innerWidth - edgePadding, event.clientX))
      mouseXRef.current = nextX
      pet.dataset.direction = nextX >= lastX ? 'right' : 'left'
      if (pet.parentElement) {
        const stage = pet.parentElement
        stage.dataset.edge = nextX < 120 ? 'left' : nextX > window.innerWidth - 120 ? 'right' : 'center'
        stage.style.left = `${nextX}px`
      }
      lastX = nextX
      pet.classList.add('is-walking')
      window.clearTimeout(walkTimer)
      walkTimer = window.setTimeout(() => pet.classList.remove('is-walking'), 180)
    }
    window.addEventListener('pointermove', movePet, { passive: true })
    return () => {
      window.removeEventListener('pointermove', movePet)
      window.clearTimeout(walkTimer)
    }
  }, [])
  useEffect(() => {
    const pet = brainPetRef.current
    if (!pet || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let idleTimer = 0
    let gestureTimer = 0
    let scrollTimer = 0
    let engaged = false
    let nextIdleGesture: 'wave' | 'yawn' = 'wave'
    const runGesture = (gesture: 'jump' | 'wave' | 'yawn' | 'welcome' | 'blink' | 'surprised' | 'backflip', duration = 1050) => {
      if (pet.dataset.aiState && pet.dataset.aiState !== 'NORMAL') return
      window.clearTimeout(gestureTimer)
      pet.dataset.gesture = gesture
      gestureTimer = window.setTimeout(() => {
        if (pet.dataset.gesture === gesture) delete pet.dataset.gesture
      }, duration)
    }
    const scheduleIdleGesture = (delay = 8000 + Math.random() * 10000) => {
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => {
        if (!engaged && (!pet.dataset.aiState || pet.dataset.aiState === 'NORMAL')) {
          const roll = Math.random()
          if (roll < .12) runGesture('backflip', 1250)
          else if (roll < .34) runGesture('surprised', 900)
          else if (roll < .54) runGesture('blink', 550)
          else if (roll < .77) runGesture('jump', 750)
          else {
            runGesture(nextIdleGesture, 1300)
            nextIdleGesture = nextIdleGesture === 'wave' ? 'yawn' : 'wave'
          }
        }
        scheduleIdleGesture()
      }, delay)
    }
    const wake = () => {
      engaged = true
      window.clearTimeout(idleTimer)
    }
    const rest = () => {
      engaged = false
      scheduleIdleGesture()
    }
    const onPointerEnter = () => wake()
    const onPointerLeave = () => { if (!pet.matches(':focus')) rest() }
    const onFocus = () => wake()
    const onBlur = () => { if (!pet.matches(':hover')) rest() }
    const reactToScroll = () => {
      window.clearTimeout(scrollTimer)
      scrollTimer = window.setTimeout(() => { if (!engaged && (!pet.dataset.aiState || pet.dataset.aiState === 'NORMAL')) runGesture(Math.random() < 0.5 ? 'jump' : 'wave') }, 180)
    }
    pet.addEventListener('pointerenter', onPointerEnter)
    pet.addEventListener('pointerleave', onPointerLeave)
    pet.addEventListener('focus', onFocus)
    pet.addEventListener('blur', onBlur)
    runGesture('welcome', 1550)
    scheduleIdleGesture()
    window.addEventListener('scroll', reactToScroll, { passive: true })
    return () => {
      pet.removeEventListener('pointerenter', onPointerEnter)
      pet.removeEventListener('pointerleave', onPointerLeave)
      pet.removeEventListener('focus', onFocus)
      pet.removeEventListener('blur', onBlur)
      window.removeEventListener('scroll', reactToScroll)
      window.clearTimeout(idleTimer)
      window.clearTimeout(gestureTimer)
      window.clearTimeout(scrollTimer)
      delete pet.dataset.gesture
    }
  }, [])
  useEffect(() => {
    const pet = brainPetRef.current
    const stage = pet?.parentElement
    if (!pet || !stage) return
    type InteractionMode = 'NORMAL' | 'AI_DETECTION' | 'ATTACK' | 'CELEBRATION'
    let mode: InteractionMode = 'NORMAL'
    let activeId: number | null = null
    let visitors: AIVisitor[] = []
    let nextId = 0
    let detectionAt = 0
    let celebrationAt = 0
    let frame = 0
    let previousFrameAt = performance.now()
    let messageTimer = 0
    let burstId = 0
    let spawnTimer = 0
    const models: AIVisitor['character'][] = ['chatgpt', 'gemini', 'claude', 'antigravity', 'copilot', 'cursor', 'deepseek']
    const victoryLines = [
      'Human Intelligence Wins!',
      'Outcoded by a brain with a pulse.',
      'Nice try, silicon sidekick.',
      'Creativity: still human-powered.',
      'That idea needed a human touch.',
      'Brains: 1. Bots: back to the prompt.',
      'The carbon-based coder takes this round.',
      'Plot twist: intuition compiled first.',
      'Another byte-sized victory!',
      'Original thinking remains undefeated.',
    ]
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const setMode = (next: InteractionMode) => {
      mode = next
      pet.dataset.aiState = next
    }
    const renderVisitors = () => setAiVisitors([...visitors])
    const spawn = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      const direction = (['left', 'right', 'top', 'bottom'] as const)[Math.floor(Math.random() * 4)]
      const edge = Math.min(100, width / 3)
      const x = Math.max(edge, Math.min(width - edge, edge + Math.random() * Math.max(1, width - edge * 2)))
      visitors.push({ id: ++nextId, x, originX: x, y: height - 48, character: models[Math.floor(Math.random() * models.length)], entry: direction })
      renderVisitors()
    }
    const tick = (now: number) => {
      const frameSeconds = Math.min((now - previousFrameAt) / 1000, .04)
      previousFrameAt = now
      if (mode === 'NORMAL' && visitors.length) {
        activeId = visitors[0].id
        setActiveAIId(activeId)
        pet.classList.remove('is-walking')
        delete pet.dataset.gesture
        setMode('AI_DETECTION')
        detectionAt = now + 700
      } else if (mode === 'AI_DETECTION' && now >= detectionAt) {
        setMode('ATTACK')
      } else if (mode === 'ATTACK' && activeId !== null) {
        const target = visitors.find((visitor) => visitor.id === activeId)
        if (!target) {
          setMode('CELEBRATION')
          celebrationAt = now + 900
        } else {
          const brainX = Number.parseFloat(stage.style.left) || window.innerWidth / 2
          const distance = brainX - target.x
          if (Math.abs(distance) <= 22) {
            visitors = visitors.filter((visitor) => visitor.id !== target.id)
            renderVisitors()
            const nextBurst = { id: ++burstId, x: target.x, y: target.y }
            setParticleBursts((bursts) => [...bursts, nextBurst])
            pet.dataset.gesture = 'kick'
            window.setTimeout(() => { if (pet.dataset.gesture === 'kick') delete pet.dataset.gesture }, 520)
            window.setTimeout(() => setParticleBursts((bursts) => bursts.filter((burst) => burst.id !== nextBurst.id)), 720)
            setAiMessage(victoryLines[Math.floor(Math.random() * victoryLines.length)])
            window.clearTimeout(messageTimer)
            messageTimer = window.setTimeout(() => setAiMessage(''), 1850)
            setMode('CELEBRATION')
            celebrationAt = now + 1250
          } else {
            target.x += Math.sign(distance) * Math.min(Math.abs(distance), (reducedMotion ? 520 : 290) * frameSeconds)
            const targetElement = document.querySelector<HTMLElement>(`.ai-character[data-ai-id="${target.id}"]`)
            if (targetElement) targetElement.style.translate = `${target.x - target.originX}px 0`
          }
        }
      } else if (mode === 'CELEBRATION' && now >= celebrationAt) {
        activeId = null
        setActiveAIId(null)
        setMode('NORMAL')
      }
      frame = window.requestAnimationFrame(tick)
    }
    pet.dataset.aiState = 'NORMAL'
    if (!reducedMotion) spawnTimer = window.setInterval(spawn, 20000)
    frame = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearInterval(spawnTimer)
      window.clearTimeout(messageTimer)
      delete pet.dataset.aiState
    }
  }, [])

  return <>
  <div className="site-shell" id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Varun G, home"><span className="brand-mark">VG<span>.</span></span><span className="brand-note">PERSONAL PORTFOLIO<br />THE NILGIRIS, INDIA</span></a>
      <nav aria-label="Main navigation" className="main-nav"><a href="#about">ABOUT <span>01</span></a><a href="#experience">EXPERIENCE <span>02</span></a><a href="#contact">CONTACT <span>03</span></a></nav>
      <button ref={themeToggleRef} className="theme-toggle" onClick={toggleTheme} type="button" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}><span aria-hidden="true">{theme === 'light' ? '◐' : '☼'}</span><span className="theme-label">{theme === 'light' ? 'DARK' : 'LIGHT'}</span></button>
    </header>

    <main id="main">
      <section className="hero" data-pet-section="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-star" aria-hidden="true">✦</span> COMPUTER SCIENCE &amp; ENGINEERING <span className="eyebrow-year">· YEAR 02</span></p>
          <h1 id="hero-title">Curious by<br />nature. <em>Built</em><br /><em>by practice.</em></h1>
          <p className="hero-intro">I’m <strong>Varun G</strong>, a second-year CSE student from the Nilgiris. I enjoy turning hard problems into clear steps—and getting a little better with every attempt.</p>
          <div className="hero-actions"><a className="button-primary" href="#about">GET TO KNOW ME <span>↓</span></a><a className="quiet-link" href="mailto:varungopal888@gmail.com">SAY HELLO <span>↗</span></a></div>
          <div className="hero-index"><span>01 / A WORK IN PROGRESS</span></div>
        </div>
        <NetworkMap />
      </section>

      <section className="intro-strip" data-pet-section="about" id="about"><p className="section-kicker">01 — A LITTLE ABOUT ME</p><div><h2>Strong foundations.<br /><em>Room to grow.</em></h2><p>I’m currently focused on data structures, algorithms, and competitive programming. Problem solving is where I feel most at home; I’m building my programming fundamentals in C++ and Java while learning from people and experiences around me.</p><p>Completed coursework includes Operating Systems, Graph Theory, Data Structures and Algorithms (DSA), Data Design, Design and Analysis of Algorithms, Advanced Algorithms, Artificial Intelligence, Java, Oracle Database Management Systems, Discrete Mathematics, and Random Processes.</p><p>I’m looking for an internship where I can contribute thoughtfully, learn from a team, and keep growing as an engineer.</p></div><span className="strip-mark" aria-hidden="true">↘</span></section>

      <section className="skills-section" data-pet-section="skills" aria-labelledby="skills-heading"><div className="section-heading"><p className="section-kicker">02 — WHAT I’M BUILDING</p><h2 id="skills-heading">A foundation in<br /><em>problem solving.</em></h2><p className="section-summary">Skills grow through practice. Here’s where I’m putting in the work.</p></div><div className="skill-list">
        <article className="skill-row"><span className="row-number">01</span><div><h3>Competitive programming &amp; DSA</h3><p>My strongest focus. I enjoy breaking down problems and practicing clear, efficient solutions.</p></div><span className="skill-tag featured">PRIMARY FOCUS</span></article>
        <article className="skill-row"><span className="row-number">02</span><div><h3>C++</h3><p>My main language for data structures, algorithms, and problem solving.</p></div><span className="skill-tag">PRACTICING</span></article>
        <article className="skill-row"><span className="row-number">03</span><div><h3>Java</h3><p>Developing a solid programming foundation and broadening my toolkit.</p></div><span className="skill-tag">LEARNING</span></article>
      </div></section>

      <section className="proof-section" data-pet-section="milestones" aria-labelledby="proof-heading"><div className="proof-title"><p className="section-kicker">03 — MILESTONES</p><h2 id="proof-heading">Small steps,<br /><em>kept going.</em></h2></div><div className="proof-grid">
        <article className="proof-card"><span className="proof-type">LEETCODE</span><strong>50 &amp; 100</strong><span className="proof-label">day badges earned</span></article>
        <article className="proof-card"><span className="proof-type">CODECHEF</span><strong>1 star</strong><span className="proof-label">current rating milestone</span></article>
        <article className="proof-card"><span className="proof-type">HACKERRANK</span><strong>Problem Solving</strong><span className="proof-label">Basic certification</span></article>
        <article className="proof-card"><span className="proof-type">NPTEL</span><strong>73%</strong><span className="proof-label">IoT course completed</span></article>
        <article className="proof-card wide-card"><span className="proof-type">LEARNING</span><strong>DSA course completed</strong><span className="proof-label">Building consistency, one problem at a time.</span></article>
        <LeetCodeHeatmap />
      </div></section>

      <section className="experience-section" data-pet-section="leadership" id="experience" aria-labelledby="experience-heading"><div className="experience-heading"><p className="section-kicker">04 — PEOPLE &amp; INITIATIVE</p><h2 id="experience-heading">Learning to<br /><em>lead together.</em></h2><p>Clubs and campus life have given me ways to take responsibility, collaborate, and help create space for others.</p></div><div className="timeline">
        <article className="timeline-item"><span className="timeline-date">FIRST YEAR</span><div><h3>President <span>· Student Leadership Council</span></h3><p>Served as president during my first year.</p></div><span className="timeline-arrow">↗</span></article>
        <article className="timeline-item"><span className="timeline-date">CAMPUS COMMUNITY</span><div><h3>Event Manager <span>· Inovex Club</span></h3><p>Supporting an entrepreneurship-focused student club.</p></div><span className="timeline-arrow">↗</span></article>
        <article className="timeline-item"><span className="timeline-date">INAUGURATION · DEC 23, 2026</span><div><h3>Technical Lead <span>· Kindle Club</span></h3><p>Preparing for the club’s upcoming inauguration.</p></div><span className="timeline-arrow">↗</span></article>
      </div></section>

      <section className="field-note" data-pet-section="devfest"><div className="field-note-label">FIELD NOTE / 01</div><div><span className="section-kicker">OUTSIDE THE EDITOR</span><h2>Always learning<br />from the room.</h2><p>Attended Google DevFest 2026 at Kumaraguru College of Technology, Coimbatore—an opportunity to hear from the developer community and bring new questions back with me.</p></div><span className="field-note-stamp">COIMBATORE<br />2026</span></section>

      <section className="contact-section" data-pet-section="contact" id="contact"><p className="section-kicker">05 — FIND ME ELSEWHERE</p><div className="contact-main"><h2>Let’s make<br /><em>good things.</em></h2><div><p>I’m open to internship opportunities and conversations with people who enjoy solving problems together.</p><div className="email-actions"><a className="email-link" href="mailto:varungopal888@gmail.com">varungopal888@gmail.com <span>↗</span></a><button className="email-copy" type="button" onClick={async () => { try { await navigator.clipboard.writeText('varungopal888@gmail.com'); setEmailCopied(true) } catch { setEmailCopied(false) } }} aria-label="Copy email address">{emailCopied ? 'COPIED ✓' : 'COPY EMAIL'}</button><span className="copy-status" aria-live="polite">{emailCopied ? 'Email copied to clipboard.' : ''}</span></div></div></div><div className="social-links">{links.map((link, index) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer"><span className="social-label"><SocialIcon label={link.label} /><span>0{index + 1} / {link.label}</span></span><span aria-hidden="true">↗</span></a>)}</div></section>
    </main>
    <footer className="footer"><a className="footer-brand" href="#top">VG<span>.</span></a><span>MADE WITH CURIOSITY · THE NILGIRIS, INDIA</span><a href="#top">BACK TO TOP ↑</a><span>© 2026 VARUN G</span></footer>
  </div>
    <div className="ai-visitors" aria-hidden="true">{aiVisitors.map((visitor) => <span key={visitor.id} data-ai-id={visitor.id} className={`ai-character ${visitor.character}`} data-entry={visitor.entry} data-target={activeAIId === visitor.id ? 'true' : 'false'} style={{ left: `${visitor.x}px`, top: `${visitor.y}px` }}><i>{visitor.character === 'chatgpt' ? '✳' : visitor.character === 'gemini' ? '✦' : visitor.character === 'claude' ? '◉' : visitor.character === 'antigravity' ? '⌁' : visitor.character === 'copilot' ? '⊕' : visitor.character === 'cursor' ? '⌖' : '◈'}</i><b>{visitor.character === 'chatgpt' ? 'ChatGPT' : visitor.character === 'gemini' ? 'Gemini' : visitor.character === 'claude' ? 'Claude' : visitor.character === 'antigravity' ? 'Antigravity' : visitor.character === 'copilot' ? 'Copilot' : visitor.character === 'cursor' ? 'Cursor' : 'DeepSeek'}</b></span>)}</div>
    <div className="ai-particles" aria-hidden="true">{particleBursts.map((burst) => <span key={burst.id} className="ai-particle-burst" style={{ left: `${burst.x}px`, top: `${burst.y}px` }}>{Array.from({ length: 6 }, (_, index) => <i key={index} style={{ '--particle-angle': `${index * 60}deg` } as CSSProperties} />)}</span>)}</div>
    <aside className="brain-pet-wrap" data-edge="center" aria-label="Interactive brain companion">
      {aiMessage && <div className="ai-victory-message" role="status">{aiMessage}</div>}
      <div className="brain-message" id="brain-message" role="status" hidden={!petOpen}>{petText}<span className="thought-tail" aria-hidden="true" /></div>
      <button ref={brainPetRef} className="brain-pet" type="button" aria-label="Brain companion; hover or focus to meet Varun" aria-expanded={petOpen} aria-controls="brain-message" onPointerEnter={() => setPetOpen(true)} onPointerLeave={() => setPetOpen(false)} onFocus={() => setPetOpen(true)} onBlur={() => setPetOpen(false)} onClick={() => setPetOpen(true)}>
        <svg className="brain-svg" viewBox="0 0 72 72" aria-hidden="true">
          <defs><clipPath id="brainClip"><path d="M35 8c-4-4-10-2-11 3-6-3-12 1-12 7-7 1-9 9-5 14-4 6-1 12 5 14 0 6 6 9 11 6 3 5 9 5 12 1 4 4 10 2 11-3 6 1 10-4 8-9 6-4 6-12 0-16 2-6-2-12-8-12-1-6-7-9-12-5Z"/></clipPath></defs>
          <g className="brain-arms"><path className="brain-arm-left" d="M11 38c-4 0-6 3-8 6m1 0-2 3m4-2-1 4m4-6 1 4"/><path className="brain-arm-right" d="M57 38c4 0 6 3 8 6m-1 0 2 3m-4-2 1 4m-4-6-1 4"/></g>
          <g className="brain-body">
            <path className="brain-shape" d="M35 8c-4-4-10-2-11 3-6-3-12 1-12 7-7 1-9 9-5 14-4 6-1 12 5 14 0 6 6 9 11 6 3 5 9 5 12 1 4 4 10 2 11-3 6 1 10-4 8-9 6-4 6-12 0-16 2-6-2-12-8-12-1-6-7-9-12-5Z"/>
            <g className="brain-folds" clipPath="url(#brainClip)">
              <path d="M34 8c-3 5-2 11 1 15s2 7-1 10 0 8 2 10-1 8 0 13"/>
              <path d="M11 17c5-2 9 0 10 4s-1 6-5 7-5 6-1 8 8 1 9 5-2 7-5 9"/>
              <path d="M23 11c-2 3-1 6 2 8s3 5 0 7-3 5 0 7 4 6 1 9"/>
              <path d="M12 15c3 1 5 3 5 6m-8 11c4-2 7-1 9 2m-3 10c3-2 7-1 9 2"/>
              <path d="M41 10c-2 3-1 6 2 8s3 6 0 8-4 5-1 8 5 5 3 9"/>
              <path d="M53 16c-5-1-8 2-7 6s4 5 7 6 3 5 0 7-5 5-2 9"/>
              <path d="M43 39c-3 3-2 7 2 9s4 5 2 8m10-26c-3-1-5 0-6 2"/>
            </g>
            <path className="brain-cerebellum" d="M46 43c4-4 11-2 12 3 3 1 4 5 1 7 0 4-5 6-8 3-4 2-8-2-6-6-3-2-2-6 1-7Z"/>
            <path className="brain-cerebellum-folds" d="M47 47c3-2 7-1 9 1m-10 2c4-1 8 0 11 2m-10 1c2 0 4 1 6 2"/>
            <path className="brain-stem" d="M31 53c3 1 6 1 9 0l-1 7c0 2-2 3-4 3s-4-1-4-3Z"/>
            <g className="brain-face"><ellipse cx="27" cy="32" rx="3" ry="3.7"/><ellipse cx="42" cy="32" rx="3" ry="3.7"/><circle className="brain-pupil" cx="28" cy="32" r="1.4"/><circle className="brain-pupil" cx="43" cy="32" r="1.4"/><ellipse className="brain-mouth-open" cx="35" cy="42" rx="2.6" ry="1.1"/><path className="brain-mouth-smile" d="M31 41q4 4 8 0"/></g>
          </g>
          <path className="brain-leg leg-left" d="M30 62v5"/><path className="brain-leg leg-right" d="M39 62v5"/>
          <path className="brain-foot" d="M28 68h4m6 0h4"/>
        </svg>
        <span className="brain-sparkle" aria-hidden="true">✦</span>
      </button>
    </aside>
  </>
}

export default App
