import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Contact, CodeXml, Database, Mail, MapPin, Moon, Phone, Sun } from 'lucide-react'
import {
  siReact, siNodedotjs, siExpress, siPostgresql, siMongodb, siCplusplus, siGit,
} from 'simple-icons'
import '@fontsource-variable/plus-jakarta-sans/index.css'
import './styles.css'

const skills = [
  ['React.js', siReact, 'text-sky-500'],
  ['Node.js', siNodedotjs, 'text-green-600'],
  ['Express.js', siExpress, 'text-current'],
  ['PostgreSQL', siPostgresql, 'text-[#36668f] dark:text-blue-300'],
  ['MongoDB', siMongodb, 'text-green-600'],
  ['C++', siCplusplus, 'text-blue-600 dark:text-blue-400'],
  ['Git & GitHub', siGit, 'text-[#ef5134]'],
  ['SQL', null, 'text-violet-600 dark:text-violet-400'],
]

function ThemeSwitch() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    setDark(!dark)
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Keep the in-memory choice when storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-label="Dark mode"
      aria-checked={dark}
      onClick={toggleTheme}
      className="theme-switch relative flex h-11 w-21 cursor-pointer items-center justify-around rounded-full focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
    >
      <Sun aria-hidden="true" size={20} className="relative text-white dark:text-stone-300" />
      <Moon aria-hidden="true" size={19} className="relative text-stone-600 dark:text-white" />
    </button>
  )
}

function Skills() {
  return (
    <section aria-labelledby="skills" className="mt-6 border-t border-stone-200 pt-6 dark:border-stone-700">
      <h2 id="skills" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
        <CodeXml aria-hidden="true" size={23} className="text-orange-600 dark:text-orange-400" />
        Technical Skills
      </h2>
      <ul role="list" className="mt-4 flex flex-wrap gap-2 min-[700px]:gap-3">
        {skills.map(([label, icon, color]) => (
          <li key={label} className="flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-2 py-2.5 text-[13px] font-semibold min-[360px]:px-3 min-[360px]:text-sm min-[700px]:px-4 dark:border-stone-700 dark:bg-stone-800">
            {icon ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-5 fill-current ${color}`}>
                <path d={icon.path} />
              </svg>
            ) : (
              <Database aria-hidden="true" size={20} className={color} />
            )}
            {label}
          </li>
        ))}
      </ul>
    </section>
  )
}

function ContactDetails() {
  const email = 'sarveshkumbharde@gmail.com'
  const phone = '+91 9175991442'
  const linkStyle = 'flex min-h-11 min-w-0 items-center gap-2 rounded-md hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500'

  return (
    <section aria-labelledby="contact" className="mt-6 border-t border-stone-200 pt-6 dark:border-stone-700">
      <h2 id="contact" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
        <Contact aria-hidden="true" size={23} className="text-orange-600 dark:text-orange-400" />
        Contact
      </h2>
      <address className="mt-2 flex flex-col gap-x-8 text-sm font-medium text-stone-700 not-italic sm:flex-row sm:flex-wrap sm:justify-between sm:text-[15px] dark:text-stone-200">
        <a href={`mailto:${email}`} className={linkStyle}>
          <Mail aria-hidden="true" size={18} className="shrink-0" />
          <span><span className="sr-only">Email </span>{email}</span>
        </a>
        <a href={`tel:${phone.replaceAll(' ', '')}`} className={linkStyle}>
          <Phone aria-hidden="true" size={18} className="shrink-0" />
          <span><span className="sr-only">Phone </span>{phone}</span>
        </a>
      </address>
    </section>
  )
}

function Profile() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-3 py-6 sm:p-8">
      <article className="profile w-full max-w-[680px] overflow-hidden rounded-3xl bg-white text-stone-900 sm:rounded-[32px] dark:bg-[#201f1f] dark:text-stone-50">
        <img src="/cover.png" alt="Software Developer. Node.js, Express.js, REST APIs, PostgreSQL, MongoDB, Redis. Building scalable APIs and real-time systems." className="w-full h-auto" />
        <div className="px-5 pb-7 sm:px-10 sm:pb-10">
          <div className="relative flex items-end justify-between">
            <img src="/profile.png" alt="Sarvesh Revanath Kumbharde" className="-mt-[7%] size-28 rounded-full object-cover object-top border-5 border-white shadow-sm sm:size-36 dark:border-[#201f1f]" />
            <ThemeSwitch />
          </div>
          <h1 className="mt-5 text-[clamp(1.55rem,4.7vw,2.125rem)] leading-tight font-extrabold tracking-[-0.04em]">
            Sarvesh Revanath Kumbharde
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 font-medium">
            <p className="font-bold text-[#b74510] sm:text-lg dark:text-orange-400">Software Developer</p>
            <span aria-hidden="true" className="hidden h-4 w-px bg-stone-300 sm:block dark:bg-stone-600" />
            <p className="flex items-center gap-1.5 text-[15px] text-stone-600 dark:text-stone-300">
              <MapPin aria-hidden="true" size={17} /> Pune, Maharashtra
            </p>
          </div>
          <p className="mt-5 leading-[1.75] text-stone-600 dark:text-stone-300">
            I'm a passionate software developer interested in building scalable, reliable, and user-friendly web applications. I enjoy solving complex problems and developing efficient full-stack solutions.
          </p>
          <Skills />
          <ContactDetails />
        </div>
      </article>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<Profile />)
