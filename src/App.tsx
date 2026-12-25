import {
	useEffect,
	useRef,
	useState,
	type CSSProperties,
	type FormEvent,
	type ReactNode,
} from 'react'
import { tr, ui, type Lang, type Text } from './i18n'
import { BrandLogo, Icon, type IconName } from './icons'
import {
	about,
	labGroups,
	layers,
	ongoing,
	pipeline,
	profile,
	projects,
	skillGroups,
	softSkills,
	spokenLanguages,
	timeline,
	type Domain,
	type Lab,
	type Project,
} from './portfolio'

type Theme = 'dark' | 'light'
type Tab = 'projects' | 'labs' | 'ongoing'

const frame =
	'mx-auto w-[calc(100%-2.5rem)] max-w-[1200px] sm:w-[calc(100%-5rem)]'
const kicker =
	'font-mono text-sm font-medium uppercase tracking-[0.105em] text-accent'
const heading =
	'font-display text-4xl leading-tight font-bold tracking-[-0.045em] sm:text-5xl'
const button =
	'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border px-4 text-sm font-semibold transition-colors sm:px-5'
const primary = `${button} border-transparent bg-accent text-on-accent hover:opacity-90`
const secondary = `${button} border-line-strong bg-panel text-ink hover:border-accent`
const card = 'rounded-2xl border border-line bg-panel'

const socials = [
	{
		key: 'github',
		label: 'GitHub',
		href: profile.links.github,
		icon: 'github',
	},
	{
		key: 'linkedin',
		label: 'LinkedIn',
		href: profile.links.linkedin,
		icon: 'linkedin',
	},
	{
		key: 'mail',
		label: 'E-mail',
		href: `mailto:${profile.email}`,
		icon: 'mail',
	},
] as const

function useStored<T extends string>(key: string, initial: () => T) {
	const [value, setValue] = useState<T>(() => {
		try {
			return (localStorage.getItem(key) as T) || initial()
		} catch {
			return initial()
		}
	})
	useEffect(() => {
		try {
			localStorage.setItem(key, value)
		} catch {
			/* stockage indisponible */
		}
	}, [key, value])
	return [value, setValue] as const
}

/* Apparition au défilement (fonctionnalité 1) */
function Reveal({
	children,
	delay = 0,
	className = '',
	as: As = 'div',
}: {
	children: ReactNode
	delay?: number
	className?: string
	as?: 'div' | 'li' | 'article'
}) {
	const ref = useRef<HTMLElement>(null)
	const [visible, setVisible] = useState(false)
	useEffect(() => {
		const el = ref.current
		if (!el || !('IntersectionObserver' in window)) return setVisible(true)
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true)
					io.disconnect()
				}
			},
			{ rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
		)
		io.observe(el)
		return () => io.disconnect()
	}, [])
	return (
		<As
			ref={ref as never}
			className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
			style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
		>
			{children}
		</As>
	)
}

function Chip({ name, small = false }: { name: string; small?: boolean }) {
	return (
		<li
			className={`inline-flex items-center gap-1.5 rounded-md border border-line bg-chip font-medium text-ink ${small ? 'px-2 py-1 text-xs' : 'px-2.5 py-1.5 text-sm'}`}
		>
			<span className="text-accent">
				<BrandLogo
					name={name}
					className={small ? 'size-3.5' : 'size-4'}
				/>
			</span>
			{name}
		</li>
	)
}

function SectionTitle({
	id,
	kick,
	title,
	intro,
}: {
	id: string
	kick?: string
	title: string
	intro?: string
}) {
	return (
		<Reveal>
			{kick && <p className={kicker}>{kick}</p>}
			<h2
				id={id}
				tabIndex={-1}
				className={`${heading} ${kick ? 'mt-2' : ''}`}
			>
				{title}
			</h2>
			{intro && (
				<p className="mt-3 max-w-[70ch] leading-relaxed text-muted">
					{intro}
				</p>
			)}
		</Reveal>
	)
}

function ProjectCard({
	project,
	lang,
	onZoom,
}: {
	project: Project
	lang: Lang
	onZoom: (src: string, alt: string) => void
}) {
	const t = ui[lang].projects
	const layer = layers.find((item) => item.id === project.domain)!
	return (
		<article
			className={`${card} flex h-full flex-col overflow-hidden transition-colors hover:border-line-strong`}
		>
			{project.image && (
				<button
					type="button"
					onClick={() =>
						onZoom(project.image!.src, tr(project.image!.alt, lang))
					}
					className="group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden border-b border-line bg-deep"
					aria-label={`${t.zoom} : ${tr(project.image.alt, lang)}`}
				>
					<img
						src={project.image.src}
						alt={tr(project.image.alt, lang)}
						loading="lazy"
						className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
					/>
				</button>
			)}
			<div className="flex flex-1 flex-col p-5 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-2">
					<span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
						<Icon name={project.domain} className="size-4" />
						{tr(layer.name, lang)}
					</span>
					{project.featured && (
						<span className="rounded-full border border-line-strong bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
							{t.featured}
						</span>
					)}
				</div>
				<h3 className="mt-4 font-display text-2xl leading-tight font-bold tracking-tight">
					{tr(project.name, lang)}
				</h3>
				<p className="mt-1 text-sm text-muted">
					{tr(project.context, lang)}
				</p>
				<p className="mt-4 leading-relaxed">
					{tr(project.description, lang)}
				</p>
				{project.role && (
					<p className="mt-3 text-sm text-muted">
						<strong className="text-ink">{t.role}</strong>{' '}
						{tr(project.role, lang)}
					</p>
				)}
				<details className="group my-3 text-sm text-muted">
					<summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold text-accent [&::-webkit-details-marker]:hidden">
						<Icon
							name="chevron"
							className="size-4 transition-transform group-open:rotate-90"
						/>{' '}
						{t.details}
					</summary>
					<ul className="list-disc space-y-1.5 pb-2 pl-5 leading-relaxed">
						{project.details.map((detail) => (
							<li key={detail.fr}>{tr(detail, lang)}</li>
						))}
					</ul>
				</details>
				<ul
					aria-label={t.tech}
					className="mt-auto flex flex-wrap gap-1.5"
				>
					{project.tags.map((tag) => (
						<Chip key={tag} name={tag} small />
					))}
				</ul>
				{project.link && (
					<a
						href={project.link}
						target="_blank"
						rel="noreferrer"
						className="mt-3 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-accent hover:underline"
					>
						<Icon name="github" className="size-4" /> {t.repo}{' '}
						<Icon name="external" className="size-4" />
					</a>
				)}
			</div>
		</article>
	)
}

function LabCard({
	lab,
	lang,
	onZoom,
}: {
	lab: Lab
	lang: Lang
	onZoom: (src: string, alt: string) => void
}) {
	return (
		<article className={`${card} flex h-full flex-col overflow-hidden`}>
			{lab.image && (
				<button
					type="button"
					onClick={() =>
						onZoom(lab.image!.src, tr(lab.image!.alt, lang))
					}
					className="group block aspect-[16/8] w-full cursor-zoom-in overflow-hidden border-b border-line bg-deep"
					aria-label={`${ui[lang].projects.zoom} : ${tr(lab.image.alt, lang)}`}
				>
					<img
						src={lab.image.src}
						alt={tr(lab.image.alt, lang)}
						loading="lazy"
						className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
					/>
				</button>
			)}
			<div className="flex flex-1 flex-col p-5">
				<h4 className="font-display text-lg leading-snug font-semibold">
					{tr(lab.title, lang)}
				</h4>
				<p className="mt-2 text-sm leading-relaxed text-muted">
					{tr(lab.description, lang)}
				</p>
				<ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
					{lab.tools.map((tool) => (
						<Chip key={tool} name={tool} small />
					))}
				</ul>
			</div>
		</article>
	)
}

export default function App() {
	const [lang, setLang] = useStored<Lang>('lang', () => 'fr')
	const [theme, setTheme] = useStored<Theme>(
		'theme',
		() => (document.documentElement.dataset.theme as Theme) || 'dark',
	)
	const [filter, setFilter] = useState<Domain | 'all'>('all')
	const [tab, setTab] = useState<Tab>('projects')
	const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null)
	const workTitle = useRef<HTMLHeadingElement>(null)
	const t = ui[lang]

	useEffect(() => {
		document.documentElement.dataset.theme = theme
	}, [theme])
	useEffect(() => {
		document.documentElement.lang = lang
		document.title = t.meta.title
		document
			.querySelector('meta[name="description"]')
			?.setAttribute('content', t.meta.description)
	}, [lang, t])
	useEffect(() => {
		if (!zoom) return
		const close = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(null)
		window.addEventListener('keydown', close)
		return () => window.removeEventListener('keydown', close)
	}, [zoom])

	const visibleProjects = projects.filter(
		({ domain }) => filter === 'all' || filter === domain,
	)
	const pickLayer = (domain: Domain) => {
		setFilter(domain)
		setTab('projects')
		document.getElementById('projets')?.scrollIntoView()
		workTitle.current?.focus({ preventScroll: true })
	}
	const onZoom = (src: string, alt: string) => setZoom({ src, alt })

	const sendMail = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		const data = new FormData(e.currentTarget)
		const name = String(data.get('name') || '').trim()
		const email = String(data.get('email') || '').trim()
		const company = String(data.get('company') || '').trim()
		const message = String(data.get('message') || '').trim()
		const body = `${message}\n\n--\n${t.contact.from}${name} <${email}>${company ? `\n${t.contact.company}${company}` : ''}`
		window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(t.contact.subject + name)}&body=${encodeURIComponent(body)}`
	}

	const navLinks: [string, string][] = [
		['a-propos', t.nav.about],
		['outils', t.nav.tools],
		['projets', t.nav.projects],
		['competences', t.nav.skills],
		['parcours', t.nav.journey],
		['contact', t.nav.contact],
	]
	const tabs: { id: Tab; label: string; icon: IconName }[] = [
		{ id: 'projects', label: t.projects.tabs.projects, icon: 'folder' },
		{ id: 'labs', label: t.projects.tabs.labs, icon: 'flask' },
		{ id: 'ongoing', label: t.projects.tabs.ongoing, icon: 'clock' },
	]

	return (
		<div
			id="haut"
			className="min-h-screen bg-night text-ink transition-colors"
		>
			<a
				href="#contenu"
				className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
			>
				{t.skip}
			</a>

			<header className="relative z-20 border-b border-line bg-night/90 backdrop-blur md:sticky md:top-0">
				<div
					className={`${frame} flex min-h-[73px] flex-wrap items-center justify-between gap-x-5 gap-y-1 py-2`}
				>
					<a
						href="#haut"
						className="flex min-h-11 items-center gap-3 font-display text-lg font-bold tracking-tight"
					>
						<span
							aria-hidden="true"
							className="grid size-9 place-items-center rounded-lg border border-line-strong bg-accent-soft font-mono text-sm text-accent"
						>
							{profile.initials}
						</span>
						{profile.firstName} {profile.lastName}
					</a>
					<nav
						aria-label="Navigation"
						className="order-3 flex w-full min-w-0 flex-wrap items-center gap-x-4 lg:order-none lg:w-auto lg:gap-x-6"
					>
						{navLinks.map(([id, label]) => (
							<a
								key={id}
								href={`#${id}`}
								className="inline-flex min-h-10 items-center text-sm font-semibold text-muted transition-colors hover:text-ink"
							>
								{label}
							</a>
						))}
					</nav>
					<div className="flex items-center gap-2">
						<div
							role="group"
							aria-label={t.switchLang}
							className="flex rounded-full border border-line bg-panel p-1"
						>
							{(['fr', 'en'] as const).map((code) => (
								<button
									key={code}
									type="button"
									aria-pressed={lang === code}
									onClick={() => setLang(code)}
									className={`min-h-8 min-w-10 cursor-pointer rounded-full px-2.5 text-xs font-bold uppercase transition-colors ${lang === code ? 'bg-accent text-on-accent' : 'text-muted hover:text-ink'}`}
								>
									{code}
								</button>
							))}
						</div>
						<button
							type="button"
							onClick={() =>
								setTheme(theme === 'dark' ? 'light' : 'dark')
							}
							aria-label={
								theme === 'dark' ? t.themeLight : t.themeDark
							}
							title={
								theme === 'dark' ? t.themeLight : t.themeDark
							}
							className="grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-panel text-accent transition-colors hover:border-accent"
						>
							<Icon
								name={theme === 'dark' ? 'sun' : 'moon'}
								className="size-[18px]"
							/>
						</button>
					</div>
				</div>
			</header>

			<main id="contenu">
				{/* ——— Accueil ——— */}
				<section
					aria-labelledby="intro-title"
					className="relative isolate overflow-hidden border-b border-line"
				>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_79%_35%,var(--color-accent-soft)_0%,transparent_61%)]"
					/>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--color-accent)_9%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--color-accent)_9%,transparent)_1px,transparent_1px)] bg-size-[44px_44px] mask-[radial-gradient(ellipse_at_72%_38%,black,transparent_71%)]"
					/>
					<div
						className={`${frame} grid gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:py-14`}
					>
						<Reveal className="min-w-0">
							<div className="inline-flex flex-col gap-2 rounded-2xl border border-ok-line bg-ok-bg px-4 py-3 shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-ok)_10%,transparent)] sm:flex-row sm:items-center sm:gap-4">
								<span className="inline-flex items-center gap-2 font-mono text-sm font-bold tracking-wider text-ok uppercase">
									<span
										aria-hidden="true"
										className="relative flex size-2.5"
									>
										<span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60" />
										<span className="relative inline-flex size-2.5 rounded-full bg-ok" />
									</span>
									{t.hero.available}
								</span>
								<span className="text-base font-semibold text-ok-ink">
									<strong className="text-ink">
										{tr(profile.availability.title, lang)}
									</strong>{' '}
									{tr(profile.availability.from, lang)}
								</span>
							</div>
							<ul
								className="mt-3 flex flex-wrap gap-2"
								aria-label={
									lang === 'fr'
										? 'Postes visés'
										: 'Target roles'
								}
							>
								{profile.availability.roles.map((role) => (
									<li
										key={tr(role, 'fr')}
										className="rounded-full border border-line-strong bg-panel px-3 py-1 text-sm font-semibold text-accent"
									>
										{tr(role, lang)}
									</li>
								))}
							</ul>

							<div className="mt-7 flex items-center gap-3 sm:gap-5">
								<div
									aria-hidden="true"
									className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-accent bg-accent-soft font-display text-2xl font-bold text-accent ring-4 ring-line min-[400px]:size-[88px] sm:size-[99px]"
								>
									{profile.initials}
								</div>
								<div className="min-w-0">
									<h1
										id="intro-title"
										className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] leading-[1.05] font-bold tracking-[-0.06em]"
									>
										{profile.firstName}{' '}
										<span className="text-accent">
											{profile.lastName}
										</span>
									</h1>
									<p className="mt-1.5 text-sm leading-snug font-medium text-muted sm:text-lg">
										{tr(profile.title, lang)}
									</p>
								</div>
							</div>
							<p className="mt-6 max-w-[56ch] text-base leading-[1.75] text-muted">
								{tr(profile.intro, lang)}
							</p>

							<div className="mt-6 flex flex-wrap gap-3">
								<a href="#projets" className={primary}>
									{t.hero.projects}{' '}
									<Icon name="arrow" className="size-4" />
								</a>
								<a href="#contact" className={secondary}>
									<Icon
										name="mail"
										className="size-[18px] text-accent"
									/>{' '}
									{t.hero.contact}
								</a>
								<a
									href={profile.cv}
									download
									className={secondary}
								>
									<Icon
										name="download"
										className="size-[18px] text-accent"
									/>{' '}
									{t.hero.cv}
								</a>
							</div>

							<div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
								<ul className="flex items-center gap-2">
									{socials.map(
										({ key, label, href, icon }) => (
											<li key={key}>
												<a
													href={href}
													target={
														key === 'mail'
															? undefined
															: '_blank'
													}
													rel="noreferrer"
													aria-label={label}
													title={label}
													className="grid size-11 place-items-center rounded-full border border-line bg-panel text-accent transition-colors hover:border-accent"
												>
													<Icon
														name={icon}
														className="size-5"
													/>
												</a>
											</li>
										),
									)}
								</ul>
								<a
									href={profile.phoneHref}
									className="inline-flex min-h-11 items-center gap-2 font-medium hover:text-ink"
								>
									<Icon
										name="phone"
										className="size-4 text-accent"
									/>
									{profile.phone}
								</a>
								<span className="inline-flex min-h-11 items-center gap-2 font-medium">
									<Icon
										name="pin"
										className="size-4 text-accent"
									/>
									{tr(profile.location, lang)}
								</span>
							</div>
						</Reveal>

						<Reveal delay={150} className="min-w-0">
							<section
								aria-labelledby="stack-title"
								className="rounded-[22px] border border-line-strong bg-panel p-4 shadow-[0_18px_52px_color-mix(in_srgb,var(--color-night)_60%,transparent)] sm:p-6"
							>
								<div className="flex items-start gap-3.5">
									<span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line-strong bg-accent-soft text-accent">
										<Icon
											name="layers"
											className="size-6"
										/>
									</span>
									<div>
										<p className={kicker}>
											{t.hero.mapKicker}
										</p>
										<h2
											id="stack-title"
											className="mt-1 font-display text-2xl leading-tight font-bold tracking-[-0.035em]"
										>
											{t.hero.mapTitle}
										</h2>
									</div>
								</div>
								<p className="mt-3 mb-4 text-sm leading-relaxed text-muted">
									{t.hero.mapHint}
								</p>
								<div
									className="grid gap-2"
									role="group"
									aria-label={t.hero.filterLabel}
								>
									{layers.map((layer) => {
										const active = filter === layer.id
										return (
											<button
												key={layer.id}
												type="button"
												aria-pressed={active}
												aria-controls="project-results"
												onClick={() =>
													pickLayer(layer.id)
												}
												className={`group flex min-h-[57px] w-full cursor-pointer items-center gap-3 rounded-xl border px-2.5 py-2 text-left transition-colors sm:px-3 ${active ? 'border-accent bg-accent-soft' : 'border-line bg-raised hover:border-accent'}`}
											>
												<span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
													<Icon
														name={layer.id}
														className="size-[18px]"
													/>
												</span>
												<span className="min-w-0 flex-1 text-sm font-semibold sm:grid sm:grid-cols-[8.75rem_minmax(0,1fr)] sm:items-center sm:gap-3">
													<span className="block whitespace-nowrap">
														{tr(layer.name, lang)}
													</span>
													<span className="block text-sm leading-normal font-normal text-muted">
														{tr(
															layer.summary,
															lang,
														)}
													</span>
												</span>
												<Icon
													name="chevron"
													className="size-4 text-accent transition-transform group-hover:translate-x-0.5"
												/>
											</button>
										)
									})}
								</div>
							</section>
						</Reveal>
					</div>
				</section>

				{/* ——— Outils : du commit à la supervision ——— */}
				<section
					id="outils"
					aria-labelledby="pipeline-title"
					className={`${frame} scroll-mt-28 py-14`}
				>
					<SectionTitle
						id="pipeline-title"
						kick={t.pipeline.kicker}
						title={t.pipeline.title}
						intro={t.pipeline.intro}
					/>
					<ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
						{pipeline.map((stage, i) => (
							<Reveal
								as="li"
								key={stage.name.fr}
								delay={i * 70}
								className={`${card} relative flex flex-col p-4`}
							>
								<div className="flex items-center gap-3">
									<span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent font-mono text-sm font-bold text-on-accent">
										{i + 1}
									</span>
									<h3 className="font-display text-lg font-semibold">
										{tr(stage.name, lang)}
									</h3>
									{i < pipeline.length - 1 && (
										<Icon
											name="arrow"
											className="ml-auto hidden size-4 text-accent lg:block"
										/>
									)}
								</div>
								<ul className="mt-3 flex flex-wrap gap-1.5">
									{stage.tools.map((tool) => (
										<Chip key={tool} name={tool} small />
									))}
								</ul>
							</Reveal>
						))}
					</ol>
				</section>

				{/* ——— À propos ——— */}
				<section
					id="a-propos"
					aria-labelledby="about-title"
					className="scroll-mt-28 border-y border-line bg-deep py-16"
				>
					<div
						className={`${frame} grid gap-10 lg:grid-cols-[1.15fr_0.85fr]`}
					>
						<div>
							<SectionTitle
								id="about-title"
								title={t.about.title}
							/>
							<Reveal
								delay={80}
								className="mt-5 space-y-4 leading-[1.8] text-muted"
							>
								{about.paragraphs.map((p) => (
									<p key={p.fr}>{tr(p, lang)}</p>
								))}
							</Reveal>
							<Reveal
								delay={140}
								className="mt-6 rounded-2xl border border-ok-line bg-ok-bg p-5"
							>
								<p className="font-mono text-sm font-semibold tracking-wider text-ok uppercase">
									{t.about.looking}
								</p>
								<p className="mt-2 leading-relaxed text-ink">
									{tr(about.looking, lang)}
								</p>
							</Reveal>
						</div>
						<div>
							<Reveal>
								<h3 className="font-display text-2xl font-semibold">
									{t.about.summary}
								</h3>
							</Reveal>
							<ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
								{about.highlights.map((h, i) => (
									<Reveal
										as="li"
										key={h.title.fr}
										delay={i * 80}
										className={`${card} p-5`}
									>
										<p className={kicker}>
											{tr(h.title, lang)}
										</p>
										<p className="mt-2 font-display text-lg leading-snug font-semibold">
											{h.value}
										</p>
										<p className="mt-1.5 text-sm leading-relaxed text-muted">
											{tr(h.detail, lang)}
										</p>
									</Reveal>
								))}
							</ul>
						</div>
					</div>
				</section>

				{/* ——— Projets (fonctionnalité 4 : onglets et captures) ——— */}
				<section
					id="projets"
					aria-labelledby="work-title"
					className={`${frame} scroll-mt-28 py-16`}
				>
					<Reveal>
						<h2
							ref={workTitle}
							tabIndex={-1}
							id="work-title"
							className={heading}
						>
							{t.projects.title}
						</h2>
						<p className="mt-3 max-w-[70ch] leading-relaxed text-muted">
							{t.projects.intro}
						</p>
					</Reveal>
					<div
						role="tablist"
						aria-label={t.projects.tabsLabel}
						className="mt-6 inline-flex flex-wrap gap-1 rounded-xl border border-line bg-panel p-1"
					>
						{tabs.map(({ id, label, icon }) => (
							<button
								key={id}
								role="tab"
								type="button"
								id={`tab-${id}`}
								aria-selected={tab === id}
								aria-controls={`panel-${id}`}
								onClick={() => setTab(id)}
								className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors ${tab === id ? 'bg-accent text-on-accent' : 'text-muted hover:text-ink'}`}
							>
								<Icon name={icon} className="size-4" />
								{label}
							</button>
						))}
					</div>

					{tab === 'projects' && (
						<div
							role="tabpanel"
							id="panel-projects"
							aria-labelledby="tab-projects"
						>
							<div className="mt-5 mb-5 flex flex-wrap items-center justify-between gap-3">
								<div
									role="group"
									aria-label={t.projects.filter}
									className="flex flex-wrap gap-2"
								>
									{[
										{
											id: 'all' as const,
											name: t.projects.all as Text,
										},
										...layers,
									].map(({ id, name }) => (
										<button
											key={id}
											type="button"
											aria-pressed={filter === id}
											aria-controls="project-results"
											onClick={() => setFilter(id)}
											className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors ${filter === id ? 'border-accent bg-accent text-on-accent' : 'border-line bg-panel text-muted hover:border-accent hover:text-ink'}`}
										>
											{tr(name, lang)}
										</button>
									))}
								</div>
								<p
									aria-live="polite"
									className="text-sm text-muted"
								>
									{t.projects.count(visibleProjects.length)}
								</p>
							</div>
							<div
								id="project-results"
								className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
							>
								{visibleProjects.map((project, i) => (
									<Reveal
										key={`${filter}-${tr(project.name, 'fr')}`}
										delay={(i % 3) * 80}
									>
										<ProjectCard
											project={project}
											lang={lang}
											onZoom={onZoom}
										/>
									</Reveal>
								))}
							</div>
						</div>
					)}

					{tab === 'labs' && (
						<div
							role="tabpanel"
							id="panel-labs"
							aria-labelledby="tab-labs"
							className="mt-6 space-y-10"
						>
							<p className="text-muted">{t.projects.labsIntro}</p>
							{labGroups.map((group) => (
								<div key={group.course.fr}>
									<Reveal className="flex flex-wrap items-baseline gap-x-3">
										<h3 className="font-display text-2xl font-semibold">
											{tr(group.course, lang)}
										</h3>
										<p className="text-sm text-muted">
											{tr(group.context, lang)}
										</p>
									</Reveal>
									<div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
										{group.labs.map((lab, i) => (
											<Reveal
												key={lab.title.fr}
												delay={(i % 3) * 80}
											>
												<LabCard
													lab={lab}
													lang={lang}
													onZoom={onZoom}
												/>
											</Reveal>
										))}
									</div>
								</div>
							))}
						</div>
					)}

					{tab === 'ongoing' && (
						<div
							role="tabpanel"
							id="panel-ongoing"
							aria-labelledby="tab-ongoing"
							className="mt-6"
						>
							<p className="text-muted">
								{t.projects.ongoingIntro}
							</p>
							<div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
								{ongoing.map((item, i) => (
									<Reveal
										key={item.title.fr}
										delay={i * 80}
										as="article"
										className={`${card} flex h-full flex-col p-5 sm:p-6`}
									>
										<span className="self-start rounded-full bg-warn-bg px-2.5 py-1 text-xs font-semibold text-warn-ink">
											{tr(item.status, lang)}
										</span>
										<h3 className="mt-3 font-display text-xl font-bold">
											{tr(item.title, lang)}
										</h3>
										<p className="mt-2 text-sm leading-relaxed text-muted">
											{tr(item.description, lang)}
										</p>
										<ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
											{item.tools.map((tool) => (
												<Chip
													key={tool}
													name={tool}
													small
												/>
											))}
										</ul>
									</Reveal>
								))}
							</div>
						</div>
					)}
				</section>

				{/* ——— Compétences ——— */}
				<section
					id="competences"
					aria-labelledby="skills-title"
					className="scroll-mt-28 border-y border-line bg-deep py-16"
				>
					<div className={frame}>
						<SectionTitle
							id="skills-title"
							title={t.skills.title}
							intro={t.skills.intro}
						/>
						<Reveal
							delay={60}
							className="mt-6 rounded-2xl border-2 border-accent bg-panel p-5 sm:p-6"
						>
							<h3 className="flex items-center gap-2 font-display text-xl font-semibold">
								<span aria-hidden="true">🌐</span>
								{t.skills.languages}
							</h3>
							<ul className="mt-4 grid gap-4 sm:grid-cols-2">
								{spokenLanguages.map((sl) => (
									<li
										key={sl.name.fr}
										className="rounded-xl border border-line bg-raised p-4"
									>
										<div className="flex flex-wrap items-baseline justify-between gap-2">
											<p className="font-display text-lg font-semibold">
												{tr(sl.name, lang)}
											</p>
											<p className="text-sm font-semibold text-accent">
												{tr(sl.level, lang)}
											</p>
										</div>
										<div
											className="mt-3 flex gap-1.5"
											aria-hidden="true"
										>
											{[1, 2, 3, 4, 5].map((n) => (
												<span
													key={n}
													className={`h-2 flex-1 rounded-full ${n <= sl.score ? 'bg-accent' : 'bg-line'}`}
												/>
											))}
										</div>
									</li>
								))}
							</ul>
						</Reveal>
						<div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
							{skillGroups.map((group, i) => (
								<Reveal
									key={group.label.fr}
									delay={(i % 3) * 70}
									className={`${card} h-full p-5`}
								>
									<h3 className="font-display text-lg font-semibold text-accent">
										{tr(group.label, lang)}
									</h3>
									<ul className="mt-3 flex flex-wrap gap-1.5">
										{group.items.map((item) => {
											const name = tr(item.name, lang)
											return (
												<li
													key={name}
													className="inline-flex items-center gap-1.5 rounded-md border border-line bg-chip px-2.5 py-1.5 text-sm font-medium"
												>
													<span className="text-accent">
														<BrandLogo
															name={name}
															className="size-4"
														/>
													</span>
													{name}
													{item.learning && (
														<span className="rounded bg-warn-bg px-1.5 py-0.5 text-[0.7rem] font-semibold text-warn-ink">
															{t.skills.learning}
														</span>
													)}
												</li>
											)
										})}
									</ul>
								</Reveal>
							))}
						</div>
						<Reveal>
							<h3 className="mt-10 font-display text-xl font-semibold">
								{t.skills.soft}
							</h3>
						</Reveal>
						<ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
							{softSkills.map(([title, text], i) => (
								<Reveal
									as="li"
									key={title.fr}
									delay={(i % 3) * 70}
									className="rounded-lg border border-line border-l-4 border-l-accent bg-panel px-4 py-3"
								>
									<p className="font-semibold">
										{tr(title, lang)}
									</p>
									<p className="mt-1 text-sm leading-relaxed text-muted">
										{tr(text, lang)}
									</p>
								</Reveal>
							))}
						</ul>
					</div>
				</section>

				{/* ——— Parcours (fonctionnalité 5 : frise) et CV (fonctionnalité 6) ——— */}
				<section
					id="parcours"
					aria-labelledby="timeline-title"
					className={`${frame} scroll-mt-28 py-16`}
				>
					<SectionTitle id="timeline-title" title={t.journey.title} />
					<div className="mt-8 grid gap-10 lg:grid-cols-3">
						{timeline.map((col) => (
							<div key={col.key}>
								<Reveal>
									<h3 className="font-display text-2xl font-semibold">
										{t.journey[col.key]}
									</h3>
								</Reveal>
								<ol className="mt-5 border-l-2 border-line pl-6">
									{col.events.map((ev, i) => (
										<Reveal
											as="li"
											key={ev.title.fr}
											delay={i * 90}
											className="relative pb-7 last:pb-0"
										>
											<span
												aria-hidden="true"
												className={`absolute top-1 -left-[33px] size-4 rounded-full border-[3px] border-night ${ev.current ? 'bg-ok' : 'bg-accent'}`}
											/>
											<p className="font-mono text-sm text-accent">
												{tr(ev.date, lang)}
											</p>
											<p className="mt-1 text-lg leading-snug font-semibold">
												{tr(ev.title, lang)}
											</p>
											<p className="mt-0.5 text-sm text-muted">
												{tr(ev.place, lang)}
											</p>
											{ev.detail && (
												<p className="mt-2 text-sm leading-relaxed text-muted">
													{tr(ev.detail, lang)}
												</p>
											)}
										</Reveal>
									))}
								</ol>
							</div>
						))}
					</div>

					<Reveal className={`${card} mt-12 p-5 sm:p-6`}>
						<div className="flex flex-wrap items-center justify-between gap-4">
							<div>
								<h3 className="font-display text-2xl font-semibold">
									{t.journey.cvTitle}
								</h3>
								<p className="mt-1 text-sm text-muted">
									{t.journey.cvIntro}
								</p>
							</div>
							<div className="flex flex-wrap gap-2">
								<a
									href={profile.cv}
									download
									className={primary}
								>
									<Icon name="download" className="size-4" />{' '}
									{t.hero.cv}
								</a>
								<a
									href={profile.cv}
									target="_blank"
									rel="noreferrer"
									className={secondary}
								>
									<Icon
										name="external"
										className="size-4 text-accent"
									/>{' '}
									{t.journey.cvOpen}
								</a>
							</div>
						</div>
						<div className="mt-5 overflow-hidden rounded-xl border border-line bg-deep">
							<iframe
								src={`${profile.cv}#view=FitH`}
								title={t.journey.cvFrame}
								loading="lazy"
								className="block h-[min(1100px,80vh)] w-full"
							/>
						</div>
					</Reveal>
				</section>

				{/* ——— Contact ——— */}
				<section
					id="contact"
					aria-labelledby="contact-title"
					className="scroll-mt-28 border-t border-line bg-deep py-16"
				>
					<div
						className={`${frame} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}
					>
						<div>
							<SectionTitle
								id="contact-title"
								title={t.contact.title}
								intro={t.contact.intro}
							/>
							<Reveal delay={80}>
								<dl className="mt-6 space-y-5">
									<div>
										<dt className="text-sm text-muted">
											{t.contact.email}
										</dt>
										<dd>
											<a
												href={`mailto:${profile.email}`}
												className="text-lg font-medium text-accent underline-offset-4 hover:underline"
											>
												{profile.email}
											</a>
										</dd>
									</div>
									<div>
										<dt className="text-sm text-muted">
											{t.contact.phone}
										</dt>
										<dd>
											<a
												href={profile.phoneHref}
												className="text-lg font-medium text-accent underline-offset-4 hover:underline"
											>
												{profile.phone}
											</a>
										</dd>
									</div>
									<div>
										<dt className="text-sm text-muted">
											{t.contact.location}
										</dt>
										<dd className="text-lg font-medium">
											{tr(profile.location, lang)}
										</dd>
									</div>
								</dl>
								<ul className="mt-6 flex gap-2">
									{socials.map(
										({ key, label, href, icon }) => (
											<li key={key}>
												<a
													href={href}
													target={
														key === 'mail'
															? undefined
															: '_blank'
													}
													rel="noreferrer"
													aria-label={label}
													className="grid size-11 place-items-center rounded-full border border-line bg-panel text-accent hover:border-accent"
												>
													<Icon
														name={icon}
														className="size-5"
													/>
												</a>
											</li>
										),
									)}
								</ul>
							</Reveal>
						</div>
						<Reveal delay={120}>
							<form
								onSubmit={sendMail}
								className={`${card} grid gap-4 p-5 sm:grid-cols-2 sm:p-7`}
							>
								<label className="grid gap-1.5 text-sm font-semibold">
									{t.contact.formName}
									<input
										required
										name="name"
										autoComplete="name"
										className="min-h-12 rounded-lg border border-line bg-night px-3 text-base font-normal text-ink outline-none focus:border-accent"
									/>
								</label>
								<label className="grid gap-1.5 text-sm font-semibold">
									{t.contact.formEmail}
									<input
										required
										type="email"
										name="email"
										autoComplete="email"
										className="min-h-12 rounded-lg border border-line bg-night px-3 text-base font-normal text-ink outline-none focus:border-accent"
									/>
								</label>
								<label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
									{t.contact.formCompany}
									<input
										name="company"
										autoComplete="organization"
										className="min-h-12 rounded-lg border border-line bg-night px-3 text-base font-normal text-ink outline-none focus:border-accent"
									/>
								</label>
								<label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
									{t.contact.formMessage}
									<textarea
										required
										name="message"
										rows={6}
										className="rounded-lg border border-line bg-night px-3 py-2.5 text-base font-normal text-ink outline-none focus:border-accent"
									/>
								</label>
								<div className="flex flex-wrap items-center gap-4 sm:col-span-2">
									<button
										type="submit"
										className={`${primary} cursor-pointer rounded-full`}
									>
										<Icon name="send" className="size-4" />{' '}
										{t.contact.prepare}
									</button>
									<p className="text-sm text-muted">
										{t.contact.prepareHint}
									</p>
								</div>
							</form>
						</Reveal>
					</div>
				</section>
			</main>

			<footer className="border-t border-line">
				<div
					className={`${frame} flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4 text-sm text-muted`}
				>
					<p>
						© {new Date().getFullYear()} {profile.firstName}{' '}
						{profile.lastName}. {t.footer.rights}
					</p>
					<div className="flex items-center gap-2">
						{socials.map(({ key, label, href, icon }) => (
							<a
								key={key}
								href={href}
								target={key === 'mail' ? undefined : '_blank'}
								rel="noreferrer"
								aria-label={label}
								className="grid size-10 place-items-center rounded-full text-accent hover:bg-panel"
							>
								<Icon name={icon} className="size-[18px]" />
							</a>
						))}
						<a
							href="#haut"
							className="ml-2 inline-flex min-h-10 items-center gap-2 text-accent hover:underline"
						>
							{t.footer.top}{' '}
							<Icon name="arrow" className="size-4 -rotate-90" />
						</a>
					</div>
				</div>
			</footer>

			{zoom && (
				<div
					role="dialog"
					aria-modal="true"
					aria-label={zoom.alt}
					onClick={() => setZoom(null)}
					className="fixed inset-0 z-50 grid cursor-zoom-out place-items-center bg-black/80 p-4 backdrop-blur-sm"
				>
					<figure className="max-h-full max-w-5xl">
						<img
							src={zoom.src}
							alt={zoom.alt}
							className="max-h-[85vh] w-auto rounded-xl border border-line object-contain"
						/>
						<figcaption className="mt-3 text-center text-sm text-white/80">
							{zoom.alt}
						</figcaption>
					</figure>
				</div>
			)}
		</div>
	)
}
