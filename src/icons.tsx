import {
	siAnsible,
	siApachekafka,
	siApacheguacamole,
	siCmake,
	siCss,
	siDocker,
	siElasticsearch,
	siEslint,
	siExpress,
	siFastapi,
	siFlask,
	siGit,
	siGithub,
	siGithubactions,
	siGitlab,
	siGnubash,
	siGrafana,
	siHarbor,
	siHelm,
	siHibernate,
	siHtml5,
	siHuggingface,
	siJavascript,
	siJupyter,
	siK3s,
	siKeycloak,
	siKubernetes,
	siLangchain,
	siLightning,
	siLinux,
	siMongodb,
	siNeo4j,
	siNextdotjs,
	siNginx,
	siNodedotjs,
	siNumpy,
	siOdoo,
	siOllama,
	siOpenjdk,
	siOpnsense,
	siOwasp,
	siPandas,
	siPostgresql,
	siPostman,
	siPrecommit,
	siPrettier,
	siPrisma,
	siPrometheus,
	siProxmox,
	siPytest,
	siPython,
	siPytorch,
	siQdrant,
	siQuarkus,
	siRaspberrypi,
	siReact,
	siRedis,
	siRuff,
	siScikitlearn,
	siSpringboot,
	siSqlite,
	siSwagger,
	siTerraform,
	siTraefikproxy,
	siTrivy,
	siTypescript,
	siVault,
	siVite,
	siVitest,
	siWireguard,
	siFalco,
	siC,
	siCplusplus,
	siUptimekuma,
	siJunit5,
	type SimpleIcon,
} from 'simple-icons'

// Logos des outils (simple-icons, CC0), affichés en monochrome pour suivre le thème.
const brands: [string, SimpleIcon][] = [
	['ansible', siAnsible],
	['kafka', siApachekafka],
	['guacamole', siApacheguacamole],
	['cmake', siCmake],
	['css', siCss],
	['docker', siDocker],
	['elasticsearch', siElasticsearch],
	['eslint', siEslint],
	['express', siExpress],
	['fastapi', siFastapi],
	['flask', siFlask],
	['git', siGit],
	['github actions', siGithubactions],
	['gitlab ci / github actions', siGitlab],
	['github', siGithub],
	['gitlab', siGitlab],
	['bash', siGnubash],
	['grafana', siGrafana],
	['harbor', siHarbor],
	['helm', siHelm],
	['hibernate', siHibernate],
	['html', siHtml5],
	['hugging face', siHuggingface],
	['javascript', siJavascript],
	['jupyter', siJupyter],
	['k3s', siK3s],
	['keycloak', siKeycloak],
	['kubernetes', siKubernetes],
	['langchain', siLangchain],
	['langgraph', siLangchain],
	['pytorch lightning', siLightning],
	['linux', siLinux],
	['mongodb', siMongodb],
	['neo4j', siNeo4j],
	['next.js', siNextdotjs],
	['nginx', siNginx],
	['node.js', siNodedotjs],
	['numpy', siNumpy],
	['odoo', siOdoo],
	['ollama', siOllama],
	['java', siOpenjdk],
	['opnsense', siOpnsense],
	['owasp', siOwasp],
	['zap', siOwasp],
	['pandas', siPandas],
	['postgresql', siPostgresql],
	['postman', siPostman],
	['pre-commit', siPrecommit],
	['prettier', siPrettier],
	['prisma', siPrisma],
	['prometheus', siPrometheus],
	['proxmox', siProxmox],
	['pytest', siPytest],
	['python', siPython],
	['pytorch', siPytorch],
	['qdrant', siQdrant],
	['quarkus', siQuarkus],
	['raspberry pi', siRaspberrypi],
	['react', siReact],
	['redis', siRedis],
	['ruff', siRuff],
	['scikit-learn', siScikitlearn],
	['spring boot', siSpringboot],
	['sqlite', siSqlite],
	['swagger', siSwagger],
	['terraform', siTerraform],
	['traefik', siTraefikproxy],
	['trivy', siTrivy],
	['typescript', siTypescript],
	['vault', siVault],
	['vite', siVite],
	['vitest', siVitest],
	['wireguard', siWireguard],
	['falco', siFalco],
	['c++', siCplusplus],
	['uptime kuma', siUptimekuma],
	['junit', siJunit5],
]

export function brandFor(name: string): SimpleIcon | undefined {
	const n = name.toLowerCase()
	if (n === 'c' || n === 'c99') return siC
	// correspondance exacte d'abord, puis par début de nom (ex. « Wazuh (SIEM) »)
	return (
		brands.find(([k]) => n === k)?.[1] ??
		brands.find(
			([k]) =>
				n.startsWith(k + ' ') ||
				n.startsWith(k + ' /') ||
				n.startsWith(k + '('),
		)?.[1]
	)
}

export function BrandLogo({
	name,
	className = 'size-4',
}: {
	name: string
	className?: string
}) {
	const icon = brandFor(name)
	if (!icon)
		return (
			<span
				aria-hidden="true"
				className={`${className} grid shrink-0 place-items-center`}
			>
				<span className="size-1.5 rounded-full bg-current opacity-70" />
			</span>
		)
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			fill="currentColor"
			className={`${className} shrink-0`}
		>
			<path d={icon.path} />
		</svg>
	)
}

const paths = {
	devsecops: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3ZM9 12l2 2 4-4',
	infra: 'M10 3h4v4h-4zM3 17h4v4H3zM17 17h4v4h-4zM12 7v5m-7 5v-5h14v5',
	ia: 'M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3M12 6l1.5 4.5L18 12l-4.5 1.5L12 18l-1.5-4.5L6 12l4.5-1.5L12 6Z',
	gouv: 'M9 3h6v3H9zM9 4.5H6V21h12V4.5h-3M9 13l2 2 4-4',
	dev: 'm8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16',
	sys: 'M4 5h16v14H4zM8 9l3 3-3 3m5 0h3',
	layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
	arrow: 'M4 12h15m-6-6 6 6-6 6',
	external: 'M6 18 18 6M8 6h10v10',
	chevron: 'm9 6 6 6-6 6',
	mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
	phone: 'M7 3H4c-1 0-1 1-1 2a16 16 0 0 0 16 16c1 0 2 0 2-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z',
	linkedin: 'M4 9v11m0-16v.1M9 20V9m0 4a4 4 0 0 1 8 0v7',
	github: 'M9 20c-4 1-4-2-6-2m15 4v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.7A5.2 5.2 0 0 0 22 5.3 4.8 4.8 0 0 0 22 2s-1.1-.3-3.7 1.3a13 13 0 0 0-7 0C8.7 1.7 7.6 2 7.6 2a4.8 4.8 0 0 0-.1 3.3 5.2 5.2 0 0 0-1.4 3.6c0 5.1 3.1 6.3 6.1 6.7a3.4 3.4 0 0 0-.9 2.6V22',
	download: 'M12 4v11m-5-5 5 5 5-5M5 20h14',
	pin: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
	sun: 'M12 4V2m0 20v-2M4 12H2m20 0h-2M5.6 5.6 4.2 4.2m15.6 15.6-1.4-1.4m0-12.8 1.4-1.4M4.2 19.8l1.4-1.4M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z',
	moon: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z',
	send: 'M4 12 20 4l-6 16-3-7-7-1Z',
	flask: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3',
	clock: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z',
	folder: 'M3 6h6l2 2h10v11H3z',
}

export type IconName = keyof typeof paths

export function Icon({
	name,
	className = 'size-5',
}: {
	name: IconName
	className?: string
}) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.65"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={`${className} shrink-0`}
		>
			<path d={paths[name]} />
		</svg>
	)
}
