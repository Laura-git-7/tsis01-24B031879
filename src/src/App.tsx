import { useEffect, useState } from 'react';
import {
  Award,
  BadgeCheck,
  Braces,
  ChefHat,
  Briefcase,
  Building2,
  Code,
  ExternalLink,
  Github,
  GraduationCap,
  Languages,
  Mail,
  Menu,
  Mountain,
  Palette,
  Plane,
  School,
  Shield,
  ShoppingCart,
  Sparkles,
  Tv,
  Users,
  X,
} from 'lucide-react';
import LangSwitcher from './components/LangSwitcher';
import { LangContext } from './i18n/LangContext';
import {
  getInitialLang,
  pageTitle,
  saveLang,
  translations,
  Lang,
} from './i18n/translations';

const NAV_IDS = ['intro', 'education', 'subjects', 'activities', 'projects', 'plans', 'contact'] as const;

const activityIcons = [Sparkles, Users, Palette, Mountain, Tv, Award, ChefHat];
const activityImages: ({ src: string; alt: string; objectPosition: 'object-top' | 'object-center' } | null)[] = [
  { src: '/theatre.jpg', alt: 'Laura Maratkyzy at a theater event', objectPosition: 'object-top' },
  { src: '/kairat.jpg', alt: 'Volunteering at FC Kairat', objectPosition: 'object-top' },
  { src: '/painting.jpg', alt: "Laura Maratkyzy's flower painting", objectPosition: 'object-center' },
  { src: '/nature.jpg', alt: 'Mountain and nature view', objectPosition: 'object-center' },
  null,
  null,
  { src: '/cooking.jpg', alt: 'Homemade raspberry sour cream pie', objectPosition: 'object-center' },
];
const projectIcons = [GraduationCap, Code, Braces];
const planIcons = [Plane, GraduationCap, ShoppingCart, Languages, Briefcase];

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => getInitialLang());
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSemester, setActiveSemester] = useState(0); // 0 = all

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = pageTitle[lang];
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    saveLang(l);
  };

  const value = { lang, setLang, t };

  const semesters = [1, 2, 3, 4, 5];
  const visibleSemesterIndexes = activeSemester === 0 ? [0, 1, 2, 3, 4] : [activeSemester - 1];

  return (
    <LangContext.Provider value={value}>
      <div className="sakura-page min-h-screen text-slate-800 antialiased">
        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-pink-100 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <a href="#intro" className="flex items-center gap-2 text-sm font-bold text-slate-900 sm:text-base">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-600 text-sm font-bold text-white">
                LM
              </span>
              <span className="hidden sm:inline">Laura Maratkyzy</span>
            </a>

            <div className="flex items-center gap-2">
              <div className="hidden md:block">
                <LangSwitcher lang={lang} setLang={setLang} />
              </div>
              <button
                type="button"
                data-testid="menu"
                className="rounded-lg border border-pink-200 p-2 text-slate-700 md:hidden"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? t.menuClose : t.menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="border-t border-pink-100 bg-white px-4 pb-4 pt-2 md:hidden">
              <ul className="flex flex-col gap-1">
                {NAV_IDS.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-pink-50"
                    >
                      {t.nav[id]}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-3 border-t border-pink-50 pt-3">
                <LangSwitcher lang={lang} setLang={setLang} />
              </div>
            </nav>
          )}

          <nav className="hidden border-t border-pink-50 bg-white md:block">
            <ul className="mx-auto flex max-w-6xl items-center gap-1 px-4 py-1.5 sm:px-6">
              {NAV_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-pink-50 hover:text-slate-900"
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main>
          {/* Intro */}
          <section id="intro" data-section="intro" className="border-b border-pink-100 bg-white/70">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <div className="grid items-center gap-8 md:grid-cols-[1fr_280px]">
                <div>
                  <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                    <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                    {t.heroRole}
                  </p>
                  <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    Laura Maratkyzy
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    {t.studentId}: 24B031879 · {t.since}
                  </p>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                    {t.heroTagline}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="#contact"
                      className="rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700"
                    >
                      {t.ctaContact}
                    </a>
                    <a
                      href="#subjects"
                      className="rounded-full border border-pink-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-pink-50"
                    >
                      {t.ctaSubjects}
                    </a>
                  </div>
                </div>
                <figure className="h-72 w-full sm:h-80 md:h-72">
                  <img
                    src="/intro.jpg"
                    alt="Laura Maratkyzy portrait"
                    className="h-full w-full rounded-3xl object-cover object-top shadow-lg"
                  />
                </figure>
              </div>
            </div>
          </section>

          {/* Education */}
          <section id="education" data-section="education" className="bg-white/55">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t.education.heading}
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <article className="rounded-2xl border border-pink-100 bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-700">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-900">{t.education.university}</h3>
                      <p className="mt-1 text-sm text-slate-600">{t.education.faculty}</p>
                      <p className="mt-1 text-sm font-medium text-rose-700">{t.education.program}</p>
                      <p className="mt-2 text-sm text-slate-500">
                        {t.education.admitted} · {t.education.fullGrant}
                      </p>
                    </div>
                  </div>
                </article>

                <article className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-700">
                      <School className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-900">{t.education.school}</h3>
                      <p className="mt-1 text-sm text-slate-600">{t.education.schoolPeriod}</p>
                      <p className="mt-2 text-sm font-medium text-[#a4612b]">{t.education.medal}</p>
                    </div>
                  </div>
                </article>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#f2d4b3] bg-[#fff4e6] p-4">
                <Award className="h-6 w-6 shrink-0 text-[#a4612b]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#7d481f]">{t.education.badge}</p>
                  <p className="text-sm text-[#8d5528]">{t.education.badgeText}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Subjects */}
          <section id="subjects" data-section="subjects" className="bg-white/75">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t.subjects.heading}
              </h2>
              <p className="mt-2 text-sm text-slate-500">{t.subjects.subtitle}</p>

              <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t.subjects.label}>
                <button
                  type="button"
                  onClick={() => setActiveSemester(0)}
                  aria-pressed={activeSemester === 0}
                  className={
                    'rounded-full px-4 py-2 text-sm font-semibold transition-colors ' +
                    (activeSemester === 0
                      ? 'bg-rose-600 text-white'
                      : 'border border-pink-200 bg-white text-slate-700 hover:bg-pink-50')
                  }
                >
                  {t.subjects.all}
                </button>
                {semesters.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setActiveSemester(s)}
                    aria-pressed={activeSemester === s}
                    className={
                      'rounded-full px-4 py-2 text-sm font-semibold transition-colors ' +
                      (activeSemester === s
                        ? 'bg-rose-600 text-white'
                        : 'border border-pink-200 bg-white text-slate-700 hover:bg-pink-50')
                    }
                  >
                    {t.subjects.semester} {s}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {visibleSemesterIndexes.map((idx) => (
                  <div key={idx} className="rounded-2xl border border-pink-100 bg-white/70 p-5">
                    <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-rose-700">
                      {t.subjects.semester} {idx + 1}
                    </h3>
                    <ul className="space-y-2">
                      {t.semesterData[idx].map((course) => (
                        <li
                          key={course.code + course.name}
                          className="rounded-lg border border-pink-100 bg-white px-3 py-2"
                        >
                          <p className="text-sm font-medium text-slate-800">{course.name}</p>
                          <p className="text-xs text-slate-400">{course.code}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Activities */}
          <section id="activities" data-section="activities" className="bg-white/55">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t.activities.heading}
              </h2>
              <p className="mt-2 text-sm text-slate-500">{t.activities.subtitle}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {t.activityItems.map((item, i) => {
                  const Icon = activityIcons[i];
                  const image = activityImages[i];
                  return (
                    <article key={item.title} className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
                      {image && (
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={image.src}
                            alt={image.alt}
                            className={`h-full w-full object-cover ${image.objectPosition}`}
                          />
                        </div>
                      )}
                      <div className="p-5">
                        <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4eb] text-[#41644b]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="font-semibold text-slate-900">{item.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" data-section="projects" className="bg-white/75">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t.projects.heading}
              </h2>
              <p className="mt-2 text-sm text-slate-500">{t.projects.subtitle}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {t.projectItems.map((item, i) => {
                  const Icon = projectIcons[i];
                  return (
                    <article key={item.title} className="rounded-2xl border border-pink-100 bg-white/70 p-5">
                      <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-rose-50 text-rose-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-semibold text-slate-900">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                      <a
                        href="https://github.com/Laura-git-7"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-rose-700 hover:text-rose-800"
                      >
                        {t.projects.view}
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </article>
                  );
                })}
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <Shield className="h-4 w-4" aria-hidden="true" />
                {t.projects.note}
              </p>
            </div>
          </section>

          {/* Plans */}
          <section id="plans" data-section="plans" className="bg-indigo-50/35">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t.plans.heading}
              </h2>
              <p className="mt-2 text-sm text-slate-500">{t.plans.subtitle}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {t.planItems.map((item, i) => {
                  const Icon = planIcons[i];
                  return (
                    <article key={item.title} className="flex items-start gap-3 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-semibold text-slate-900">{item.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" data-section="contact" className="bg-white/75">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t.contact.heading}
              </h2>
              <p className="mt-2 text-sm text-slate-500">{t.contact.subtitle}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <a
                  href="mailto:lauramaratkyzy07@gmail.com"
                  className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-white/70 p-5 transition-colors hover:border-rose-300 hover:bg-rose-50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-600 text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900">
                      {t.contact.emailLabel} · Gmail
                    </p>
                    <p className="break-all text-sm text-slate-600">lauramaratkyzy07@gmail.com</p>
                  </div>
                </a>
                <a
                  href="mailto:l_maratkyzy@kbtu.kz"
                  className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-white/70 p-5 transition-colors hover:border-rose-300 hover:bg-rose-50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-600 text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900">
                      {t.contact.emailLabel} · KBTU
                    </p>
                    <p className="break-all text-sm text-slate-600">l_maratkyzy@kbtu.kz</p>
                  </div>
                </a>
                <a
                  href="https://github.com/Laura-git-7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-white/70 p-5 transition-colors hover:border-rose-300 hover:bg-rose-50 sm:col-span-2"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">GitHub — Laura-git-7</p>
                    <p className="break-all text-sm text-slate-600">github.com/Laura-git-7</p>
                  </div>
                </a>
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <Shield className="h-4 w-4" aria-hidden="true" />
                {t.contact.note}
              </p>
            </div>
          </section>

          {/* Privacy */}
          <section id="privacy" data-section="privacy" className="border-t border-pink-100 bg-white/55">
            <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
              <h2 className="text-lg font-bold text-slate-900">{t.privacy.heading}</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">{t.privacy.body}</p>
            </div>
          </section>
        </main>

        <footer className="border-t border-pink-100 bg-white/75">
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <p className="text-sm text-slate-500">
                © {new Date().getFullYear()} Laura Maratkyzy · {t.footer}
              </p>
              <div className="sm:hidden">
                <LangSwitcher lang={lang} setLang={setLang} />
              </div>
            </div>
          </div>
        </footer>
      </div>
    </LangContext.Provider>
  );
}
