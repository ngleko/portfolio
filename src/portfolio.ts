import { l, type L, type Text } from './i18n'
import pipelineShot from './assets/projects/pipeline-devsecops.png'
import trivyShot from './assets/projects/trivy-image.png'

export const profile = {
	firstName: 'Léonce',
	lastName: 'Koman',
	initials: 'LK',
	title: l(
		'Élève ingénieur en cybersécurité · DevSecOps',
		'Cybersecurity engineering student · DevSecOps',
	),
	intro: l(
		'En dernière année à l’EPITA (majeure Cybersécurité BuildSec), je conçois des infrastructures sécurisées décrites en code, des pipelines CI/CD qui bloquent les failles avant la production, et des applications IA sécurisées (LLM, RAG, agents) mises en production.',
		'In my final year at EPITA (BuildSec cybersecurity major), I design secure infrastructure as code, CI/CD pipelines that stop vulnerabilities before production, and secure, production-ready AI applications (LLMs, RAG, agents).',
	),
	availability: {
		title: l('Stage de 5-6 mois', '5-6 month internship'),
		from: l('à partir de février 2027', 'from February 2027'),
		roles: [
			'DevOps / DevSecOps',
			l('Applications IA sécurisées', 'Secure AI applications'),
		] as Text[],
	},
	location: l(
		'France (Paris ou Rennes de préférence)',
		'France (Paris or Rennes preferred)',
	),
	email: 'leoncekoman113@gmail.com',
	phone: '+33 7 43 78 83 89',
	phoneHref: 'tel:+33743788389',
	cv: `${import.meta.env.BASE_URL}Leonce_Koman_CV_DevSecOps_1p.pdf`,
	links: {
		github: 'https://github.com/ngleko',
		linkedin: 'https://www.linkedin.com/in/ng-leonce-koman',
	},
}

export const about = {
	paragraphs: [
		l(
			'Élève ingénieur en dernière année à l’EPITA, en majeure Cybersécurité BuildSec (DevSecOps), je m’intéresse à toute la vie d’une application : son infrastructure, sa chaîne de livraison, sa sécurité et sa supervision.',
			'I am a final-year engineering student at EPITA, majoring in BuildSec cybersecurity (DevSecOps). I care about the whole life of an application: its infrastructure, its delivery pipeline, its security and its monitoring.',
		),
		l(
			'Mon parcours couvre l’architecture d’entreprise (Proxmox, OPNsense, Active Directory, PCA/PRA, IaC avec Terraform et Ansible), la sécurité CI/CD et de la chaîne d’approvisionnement, la détection et la réponse (Wazuh, Shuffle, Zabbix, Prometheus), l’analyse de risques selon les référentiels ANSSI et le développement backend et distribué.',
			'My background covers enterprise architecture (Proxmox, OPNsense, Active Directory, BCP/DRP, IaC with Terraform and Ansible), CI/CD and supply-chain security, detection and response (Wazuh, Shuffle, Zabbix, Prometheus), risk analysis following ANSSI guidelines, and backend and distributed development.',
		),
		l(
			'J’applique aussi l’IA à la cybersécurité : détection d’intrusion et de malware par machine learning, RAG, et agents LLM locaux qui restent sous contrôle humain.',
			'I also apply AI to cybersecurity: machine-learning intrusion and malware detection, RAG, and local LLM agents that stay under human control.',
		),
	],
	looking: l(
		'Je recherche un stage de 5 à 6 mois à partir de février 2027 en DevOps / DevSecOps, avec une ouverture vers les applications IA sécurisées (LLM, RAG, agents) et l’IA appliquée à la cybersécurité. Mobile dans toute la France, je privilégie Paris ou Rennes, en présentiel ou en hybride.',
		'I am looking for a 5- to 6-month internship in DevOps / DevSecOps starting in February 2027, open to secure AI applications (LLMs, RAG, agents) and AI for cybersecurity. Open to relocation anywhere in France, I primarily target Paris or Rennes, on-site or hybrid.',
	),
	highlights: [
		{
			title: l('Infrastructure', 'Infrastructure'),
			value: 'Proxmox, OPNsense, Terraform, Ansible',
			detail: l(
				'SI complet et souverain d’EpitaCorp : 26 VM, 8 VLAN, aucun port exposé',
				'EpitaCorp’s full sovereign IT: 26 VMs, 8 VLANs, no exposed port',
			),
		},
		{
			title: l('Pipelines', 'Pipelines'),
			value: 'Semgrep, Trivy, cosign, ZAP',
			detail: l(
				'CI GitLab en 7 étapes, signée et bloquante, 17 vulnérabilités corrigées',
				'7-stage GitLab CI, signed and blocking, 17 vulnerabilities fixed',
			),
		},
		{
			title: l('Détection', 'Detection'),
			value: 'Wazuh, Shuffle, Zabbix, Prometheus',
			detail: l(
				'SIEM, SOAR et supervision, scénarios d’attaque rejouables',
				'SIEM, SOAR and monitoring, replayable attack scenarios',
			),
		},
		{
			title: l('IA & cyber', 'AI & cyber'),
			value: 'LangGraph, XGBoost, RAG, Ollama',
			detail: l(
				'IDS par ML, copilote SOC et agents LLM sous validation humaine',
				'ML-based IDS, SOC copilot and human-validated LLM agents',
			),
		},
	],
}

export const layers = [
	{
		id: 'devsecops',
		name: 'DevSecOps',
		summary: l(
			'CI/CD sécurisée, AppSec et supply chain',
			'Secure CI/CD, AppSec and supply chain',
		),
	},
	{
		id: 'infra',
		name: l('Infra & réseau', 'Infra & network'),
		summary: l(
			'SI d’entreprise, segmentation, radio LoRa',
			'Enterprise IT, segmentation, LoRa radio',
		),
	},
	{
		id: 'ia',
		name: l('IA & cyber', 'AI & cyber'),
		summary: l(
			'Agents LLM, SOC et détection d’intrusion',
			'LLM agents, SOC and intrusion detection',
		),
	},
	{
		id: 'gouv',
		name: l('Audit & risques', 'Audit & risk'),
		summary: l(
			'EBIOS RM, Zero Trust, ISO 27001',
			'EBIOS RM, Zero Trust, ISO 27001',
		),
	},
	{
		id: 'dev',
		name: l('Développement', 'Development'),
		summary: l(
			'Microservices Java et web temps réel',
			'Java microservices and real-time web',
		),
	},
	{
		id: 'sys',
		name: l('Systèmes', 'Systems'),
		summary: l(
			'Compilateur, shell, HTTP et mémoire',
			'Compiler, shell, HTTP and memory',
		),
	},
] as const satisfies readonly { id: string; name: Text; summary: L }[]

export type Domain = (typeof layers)[number]['id']

export type Project = {
	domain: Domain
	name: Text
	context: L
	description: L
	details: L[]
	tags: string[]
	featured?: boolean
	role?: L
	link?: string
	image?: { src: string; alt: L }
}

export const projects: Project[] = [
	{
		domain: 'infra',
		name: 'EpitaCorp',
		context: l(
			'EPITA · Équipe de 3 · Mars – Déc. 2026',
			'EPITA · Team of 3 · Mar – Dec 2026',
		),
		description: l(
			'Le système d’information complet et souverain d’une entreprise fictive de 44 personnes, sur serveur physique, entièrement décrit en code.',
			'The full, sovereign IT system of a fictional 44-person company, on a physical server, entirely described as code.',
		),
		details: [
			l(
				'Dell PowerEdge sous Proxmox VE : 26 VM, 8 VLAN filtrés par un pare-feu OPNsense en refus par défaut.',
				'Dell PowerEdge running Proxmox VE: 26 VMs, 8 VLANs filtered by a default-deny OPNsense firewall.',
			),
			l(
				'Aucun port entrant exposé : accès distant par WireGuard (NetBird), administration par bastion Guacamole avec MFA.',
				'No inbound port exposed: remote access through WireGuard (NetBird), administration through a Guacamole bastion with MFA.',
			),
			l(
				'Supervision Zabbix, SIEM Wazuh, sauvegardes Proxmox Backup Server ; provisionnement Terraform et Ansible ; assistant IA interne cloisonné.',
				'Zabbix monitoring, Wazuh SIEM, Proxmox Backup Server backups; provisioning with Terraform and Ansible; isolated internal AI assistant.',
			),
		],
		tags: [
			'Proxmox',
			'OPNsense',
			'Terraform',
			'Ansible',
			'Wazuh',
			'Keycloak',
		],
		link: 'https://github.com/ngleko/epitacorp',
		featured: true,
	},
	{
		domain: 'infra',
		name: 'EpiMesh',
		context: l(
			'PFE EPITA Rennes · Équipe de 2 · Pour un client · Depuis Juin 2026',
			'Final-year project, EPITA Rennes · Team of 2 · For a client · Since June 2026',
		),
		description: l(
			'Un réseau radio hors-grid qui permet d’échanger des messages chiffrés de bout en bout, sans Internet ni réseau mobile.',
			'An off-grid radio network for end-to-end encrypted messaging, with no Internet or mobile network.',
		),
		details: [
			l(
				'Cohabitation de Reticulum et MeshCore sur une même radio LoRa, avec un temps d’émission plafonné sous la limite légale ETSI.',
				'Reticulum and MeshCore sharing a single LoRa radio, with airtime capped below the ETSI legal limit.',
			),
			l(
				'Chiffrement hybride post-quantique (ML-KEM-768 + X25519).',
				'Hybrid post-quantum encryption (ML-KEM-768 + X25519).',
			),
			l(
				'Analyse du réseau du point de vue d’un attaquant passif : clé codée en dur découverte dans un composant open source, puis remplacée.',
				'Network analysed from a passive attacker’s viewpoint: a hard-coded key found in an open-source component, then replaced.',
			),
		],
		tags: ['LoRa', 'MeshCore', 'Reticulum', 'Post-quantum', 'Raspberry Pi'],
		role: l(
			'Architecture logicielle des nœuds, audit de sécurité et outil de déploiement Reticore.',
			'Node software architecture, security audit and the Reticore deployment tool.',
		),
		featured: true,
	},
	{
		domain: 'devsecops',
		name: 'Reticore',
		context: l(
			'Projet open source (GPL-3.0) · Seul · Depuis Nov. 2026',
			'Open-source project (GPL-3.0) · Solo · Since Nov 2026',
		),
		description: l(
			'Installe, lance et supervise en une commande toute la pile MeshCore + Reticulum d’un nœud radio.',
			'Installs, starts and supervises a radio node’s whole MeshCore + Reticulum stack in one command.',
		),
		details: [
			l(
				'Installation sans droits administrateur, versions figées et intégrité vérifiée par empreinte SHA256.',
				'Installs without admin rights, with pinned versions and SHA256-verified integrity.',
			),
			l(
				'Mises à jour sans perte de configuration, avec migration automatique.',
				'Upgrades without losing configuration, with automatic migration.',
			),
			l(
				'Démarrage ordonné, contrôles de disponibilité et reprise automatique après panne (systemd).',
				'Ordered start-up, health checks and automatic recovery (systemd).',
			),
		],
		tags: ['Bash', 'Python', 'systemd', 'Supply chain', 'Open source'],
		link: 'https://github.com/ngleko/reticore',
		featured: true,
	},
	{
		domain: 'ia',
		name: 'SRE/SOC Assistant',
		context: l(
			"Projet individuel · Issu d'un hackathon OVHcloud · Depuis Déc. 2026",
			'Solo project · Born from an OVHcloud hackathon · Since Dec 2026',
		),
		description: l(
			'Un copilote de réponse à incident pour SOC, avec un LLM local et une validation humaine obligatoire avant toute action.',
			'An incident-response copilot for SOC teams, with a local LLM and mandatory human approval before any action.',
		),
		details: [
			l(
				'Laboratoire Docker supervisé par Wazuh, avec des scénarios d’attaque rejouables et leur vérité terrain.',
				'Docker lab monitored by Wazuh, with replayable attack scenarios and their ground truth.',
			),
			l(
				'Règles Wazuh personnalisées, honeytokens et correspondance MITRE ATT&CK.',
				'Custom Wazuh rules, honeytokens and MITRE ATT&CK mapping.',
			),
			l(
				'Agent LangGraph sur Ollama, avec validation humaine et journal d’audit.',
				'LangGraph agent on Ollama, with human approval and an audit log.',
			),
			l(
				'CI/CD GitHub Actions : tests sur Python 3.12 et 3.13, quality gate SonarQube Cloud sans secret stocké (OIDC), releases signées avec cosign et provenance SLSA.',
				'GitHub Actions CI/CD: tests on Python 3.12 and 3.13, SonarQube Cloud quality gate with no stored secret (OIDC), releases signed with cosign and SLSA provenance.',
			),
		],
		tags: ['Wazuh', 'LangGraph', 'Ollama', 'MITRE ATT&CK', 'Python'],
		link: 'https://github.com/ngleko/sre-soc-assistant',
		featured: true,
	},
	{
		domain: 'devsecops',
		name: l('Conseil DevSecOps', 'DevSecOps consulting'),
		context: l(
			'EPITA · Équipe de 3 · Juin 2026',
			'EPITA · Team of 3 · June 2026',
		),
		description: l(
			'Audit, correction et chaîne CI/CD sécurisée pour une application web Flask, dans une mission de conseil simulée.',
			'Audit, remediation and a secure CI/CD pipeline for a Flask web app, in a simulated consulting engagement.',
		),
		details: [
			l(
				'Modélisation STRIDE avec Threat Dragon : 25 menaces reliées au code source.',
				'STRIDE threat model with Threat Dragon: 25 threats tied to the source code.',
			),
			l(
				'Correction de 17 vulnérabilités : injection SQL, désérialisation YAML, IDOR, CSRF, secrets en dur.',
				'17 vulnerabilities fixed: SQL injection, YAML deserialisation, IDOR, CSRF, hard-coded secrets.',
			),
			l(
				'Pipeline GitLab CI en 7 étapes : SAST, SCA, SBOM, scan d’image, signature cosign (SLSA), DAST ZAP bloquant.',
				'7-stage GitLab CI: SAST, SCA, SBOM, image scan, cosign signing (SLSA), blocking ZAP DAST.',
			),
		],
		tags: ['GitLab CI', 'Semgrep', 'Trivy', 'cosign', 'ZAP', 'STRIDE'],
		featured: true,
		image: {
			src: pipelineShot,
			alt: l(
				'Pipeline GitLab au vert : hadolint, Semgrep, Syft, Grype et gitleaks',
				'Green GitLab pipeline: hadolint, Semgrep, Syft, Grype and gitleaks',
			),
		},
	},
	{
		domain: 'devsecops',
		name: 'EpiTrix',
		context: l(
			'EPITA · Équipe Sécurité (4 équipes) · Avr. – Juin 2026',
			'EPITA · Security team (4 teams) · Apr – June 2026',
		),
		description: l(
			'Sécurisation d’une messagerie Matrix/Synapse auto-hébergée, de l’analyse de risques à la CI.',
			'Securing a self-hosted Matrix/Synapse messaging platform, from risk analysis to CI.',
		),
		details: [
			l(
				'Analyse EBIOS Risk Manager en cinq ateliers : six événements redoutés, dont trois critiques.',
				'EBIOS Risk Manager analysis in five workshops: six feared events, three of them critical.',
			),
			l(
				'gitleaks et Trivy en CI, avec une politique claire de ce qui bloque et de ce qui est suivi.',
				'gitleaks and Trivy in CI, with a clear policy on what blocks and what is tracked.',
			),
			l(
				'Rôles Ansible de durcissement (Fail2ban, UFW) et secrets dans Ansible Vault.',
				'Ansible hardening roles (Fail2ban, UFW) and secrets in Ansible Vault.',
			),
		],
		tags: ['EBIOS RM', 'Ansible', 'Trivy', 'gitleaks', 'Matrix'],
	},
	{
		domain: 'ia',
		name: 'Agentic Chat Moderation',
		context: l(
			'« IA pour la cybersécurité » · Seul · Déc. 2026',
			'“AI for cybersecurity” · Solo · Dec 2026',
		),
		description: l(
			'Un agent LLM de modération de chat, protégé contre l’injection de prompt, avec validation humaine des sanctions.',
			'An LLM chat-moderation agent, hardened against prompt injection, with human approval of sanctions.',
		),
		details: [
			l(
				'Graphe LangGraph de neuf nœuds, de la détection des injections à l’exécution de la sanction.',
				'Nine-node LangGraph graph, from injection detection to enforcing the sanction.',
			),
			l(
				'Le LLM juge seulement le message ; contexte et sanction restent déterministes et testables.',
				'The LLM only judges the message; context and sanction stay deterministic and testable.',
			),
			l(
				'Politique de sanction graduée selon la gravité et la récidive.',
				'Sanctions graded by severity and repeat offences.',
			),
		],
		tags: ['LangGraph', 'Guardrails AI', 'Pydantic', 'Ollama', 'pytest'],
		link: 'https://github.com/ngleko/agentic-chat-moderation',
	},
	{
		domain: 'ia',
		name: l('Détection d’intrusion par ML', 'ML intrusion detection'),
		context: l(
			'« Architectures IA » · Équipe de 3 · Oct. 2026',
			'“AI architectures” · Team of 3 · Oct 2026',
		),
		description: l(
			'Un IDS en deux étapes : détecter un flux malveillant, puis nommer l’attaque parmi 13 types.',
			'A two-stage IDS: detect a malicious flow, then name the attack among 13 types.',
		),
		details: [
			l(
				'Deux modèles XGBoost entraînés sur CICIDS2017.',
				'Two XGBoost models trained on CICIDS2017.',
			),
			l(
				'Fuite de données mise en évidence, puis évitée par un découpage chronologique.',
				'Data leakage uncovered, then avoided with a chronological split.',
			),
			l(
				'API d’inférence FastAPI conteneurisée et testée.',
				'Containerised, tested FastAPI inference API.',
			),
		],
		tags: ['XGBoost', 'scikit-learn', 'FastAPI', 'Docker'],
		link: 'https://github.com/ngleko/network-intrusion-detection-ml',
	},
	{
		domain: 'ia',
		name: l(
			'Assistant IA interne d’EpitaCorp',
			'EpitaCorp internal AI assistant',
		),
		context: l(
			'EPITA · Équipe de 3 · Mars – Déc. 2026',
			'EPITA · Team of 3 · Mar – Dec 2026',
		),
		description: l(
			'Un assistant IA auto-hébergé pour les 44 employés d’EpitaCorp, sans qu’aucune donnée ne quitte l’entreprise.',
			'A self-hosted AI assistant for EpitaCorp’s 44 employees, with no data leaving the company.',
		),
		details: [
			l(
				'LLM local (Llama 3.2) servi par Ollama, interface Open WebUI et passerelle LiteLLM.',
				'Local LLM (Llama 3.2) served by Ollama, Open WebUI front end and LiteLLM gateway.',
			),
			l(
				'Garde-fou Llama Guard 3 sur chaque message : contenu dangereux refusé avec sa catégorie de risque ; refus par défaut si le filtre est indisponible.',
				'Llama Guard 3 guardrail on every message: unsafe content is blocked with its risk category; fail-closed if the filter is unavailable.',
			),
			l(
				'Moteur isolé dans un VLAN sans accès Internet, joignable uniquement depuis l’interface, derrière le pare-feu OPNsense.',
				'Engine isolated in a VLAN with no Internet access, reachable only from the front end, behind the OPNsense firewall.',
			),
			l(
				'Accès par SSO Keycloak avec MFA, rôles utilisateur et administrateur selon les groupes Active Directory ; HTTPS par la PKI interne.',
				'Access through Keycloak SSO with MFA, user and admin roles mapped from Active Directory groups; HTTPS from the internal PKI.',
			),
			l(
				'Clés LiteLLM à périmètre restreint, versions des conteneurs figées, fonctionnement sur processeur seul.',
				'Scoped LiteLLM keys, pinned container versions, CPU-only inference.',
			),
		],
		tags: [
			'Ollama',
			'Llama Guard',
			'Open WebUI',
			'LiteLLM',
			'Keycloak',
			'Active Directory',
			'OPNsense',
			'Docker',
		],
		role: l(
			'Conception et déploiement de l’assistant, de son garde-fou et de son cloisonnement réseau.',
			'Designed and deployed the assistant, its guardrail and its network isolation.',
		),
		link: 'https://github.com/ngleko/epitacorp',
	},
	{
		domain: 'gouv',
		name: 'Architecture Zero Trust',
		context: l(
			'EPITA · Équipe de 4 · Mai – Juin 2026',
			'EPITA · Team of 4 · May – June 2026',
		),
		description: l(
			'L’architecture cible d’une entreprise de 230 personnes qui migre son SI vers un prestataire de services managés.',
			'Target architecture for a 230-person company moving its IT to a managed service provider.',
		),
		details: [
			l(
				'Dossiers HLD et LLD, de l’utilisateur jusqu’au datacenter du prestataire.',
				'HLD and LLD documents, from the user to the provider’s datacenter.',
			),
			l(
				'IAM, MFA, accès conditionnel, segmentation et haute disponibilité.',
				'IAM, MFA, conditional access, segmentation and high availability.',
			),
		],
		tags: ['Zero Trust', 'IAM', 'HLD/LLD', 'MFA'],
	},
	{
		domain: 'gouv',
		name: l('Audit de cybersécurité', 'Cybersecurity audit'),
		context: l(
			'EPITA · Équipe de 4 · Mai 2026',
			'EPITA · Team of 4 · May 2026',
		),
		description: l(
			'L’audit d’un éditeur SaaS de santé après une fuite de données patients, restitué devant un comité de direction.',
			'Audit of a healthcare SaaS vendor after a patient-data leak, presented to an executive committee.',
		),
		details: [
			l(
				'Analyse technique et organisationnelle, hiérarchisation des risques.',
				'Technical and organisational analysis, risk prioritisation.',
			),
			l(
				'Plan d’action aligné sur ISO 27001, le RGPD et NIS2.',
				'Action plan aligned with ISO 27001, GDPR and NIS2.',
			),
		],
		tags: ['ISO 27001', 'RGPD / GDPR', 'NIS2', 'ANSSI'],
	},
	{
		domain: 'dev',
		name: 'TinyX (Epitweet)',
		context: l(
			'EPITA · Équipe de 12 · Mars – Mai 2026',
			'EPITA · Team of 12 · Mar – May 2026',
		),
		description: l(
			'Un réseau social de micro-blogging en six microservices Quarkus, chacun avec sa propre base NoSQL.',
			'A micro-blogging social network built as six Quarkus microservices, each with its own NoSQL store.',
		),
		details: [
			l(
				'MongoDB, Neo4j et Elasticsearch selon le besoin de chaque service, événements via Redis Pub/Sub.',
				'MongoDB, Neo4j and Elasticsearch as each service needs, events over Redis Pub/Sub.',
			),
			l(
				'Déploiement Kubernetes (K3S, Kustomize, Traefik) et GitLab CI.',
				'Kubernetes deployment (K3S, Kustomize, Traefik) and GitLab CI.',
			),
		],
		tags: ['Java 21', 'Quarkus', 'Kubernetes', 'MongoDB', 'Neo4j'],
		role: l(
			'Service des fils d’actualité : architecture hexagonale, CQRS, API REST paginée.',
			'Timeline service: hexagonal architecture, CQRS, paginated REST API.',
		),
	},
	{
		domain: 'dev',
		name: 'PING',
		context: l(
			'EPITA · Équipe de 5 · Mars – Juil. 2025',
			'EPITA · Team of 5 · Mar – July 2025',
		),
		description: l(
			'Un IDE web pensé pour les développeurs tétraplégiques, de l’analyse des besoins au produit fonctionnel.',
			'A web IDE designed for quadriplegic developers, from needs analysis to a working product.',
		),
		details: [
			l(
				'API Quarkus : authentification JWT signée RSA, contrôle d’accès par rôles.',
				'Quarkus API: RSA-signed JWT authentication, role-based access control.',
			),
			l(
				'Protection contre la traversée de répertoires sur le système de fichiers des projets.',
				'Path-traversal protection on the projects’ file system.',
			),
		],
		tags: ['Java', 'Quarkus', 'React', 'TypeScript', 'Docker'],
		role: l(
			'Analyse des besoins, maquette et développement du backend.',
			'Needs analysis, mock-ups and backend development.',
		),
	},
	{
		domain: 'dev',
		name: 'EpiBazaar',
		context: l(
			'EPITA · Seul · Fév. – Avr. 2025',
			'EPITA · Solo · Feb – Apr 2025',
		),
		description: l(
			'Le backend d’un jeu de gestion de ressources, en trois microservices Java reliés par Kafka.',
			'The backend of a resource-management game, as three Java microservices linked by Kafka.',
		),
		details: [
			l(
				'Architecture en couches, Quarkus et Hibernate.',
				'Layered architecture, Quarkus and Hibernate.',
			),
			l(
				'Échanges asynchrones par Apache Kafka, persistance PostgreSQL.',
				'Asynchronous messaging with Apache Kafka, PostgreSQL persistence.',
			),
		],
		tags: ['Java', 'Quarkus', 'Kafka', 'PostgreSQL'],
	},
	{
		domain: 'dev',
		name: 'E/place',
		context: l('EPITA · Seul · Avr. 2025', 'EPITA · Solo · Apr 2025'),
		description: l(
			'Un client web de dessin collaboratif en temps réel, inspiré de r/place.',
			'A real-time collaborative drawing web client, inspired by r/place.',
		),
		details: [
			l('WebSockets et API REST.', 'WebSockets and REST API.'),
			l(
				'Authentification OpenID Connect avec renouvellement automatique des jetons JWT.',
				'OpenID Connect authentication with automatic JWT refresh.',
			),
		],
		tags: ['JavaScript', 'WebSockets', 'OIDC', 'JWT'],
	},
	{
		domain: 'dev',
		name: l(
			'ERO1 : déneigement de Montréal',
			'ERO1: Montreal snow removal',
		),
		context: l(
			'EPITA · Équipe de 5 · Mai – Juin 2025',
			'EPITA · Team of 5 · May – June 2025',
		),
		description: l(
			'Optimisation des tournées de drones et de déneigeuses par la théorie des graphes.',
			'Optimising drone and snowplough routes with graph theory.',
		),
		details: [
			l(
				'Problème du postier chinois, couplage de Blossom, circuits eulériens.',
				'Chinese postman problem, Blossom matching, Eulerian circuits.',
			),
			l(
				'Modèle de coût et scénarios recommandés.',
				'Cost model and recommended scenarios.',
			),
		],
		tags: ['Python', 'NetworkX', 'OSMnx'],
	},
	{
		domain: 'sys',
		name: 'Tiger',
		context: l(
			'EPITA · Équipe de 4 · Mars – Avr. 2025',
			'EPITA · Team of 4 · Mar – Apr 2025',
		),
		description: l(
			'Un compilateur en C++20 pour le langage Tiger, d’environ 21 000 lignes.',
			'A C++20 compiler for the Tiger language, about 21,000 lines.',
		),
		details: [
			l(
				'Lexer et parser Flex/Bison, AST, liaison des noms et vérification des types.',
				'Flex/Bison lexer and parser, AST, name binding and type checking.',
			),
			l(
				'Tables de symboles à portées et patron visiteur.',
				'Scoped symbol tables and the visitor pattern.',
			),
		],
		tags: ['C++20', 'Flex', 'Bison', 'AST'],
	},
	{
		domain: 'sys',
		name: '42sh',
		context: l(
			'EPITA · Équipe de 4 · Janv. – Mars 2026',
			'EPITA · Team of 4 · Jan – Mar 2026',
		),
		description: l(
			'Un shell compatible POSIX en C, testé contre le comportement de Bash.',
			'A POSIX-compliant shell in C, tested against Bash behaviour.',
		),
		details: [
			l(
				'Pipelines, redirections, conditions, boucles, fonctions et sous-shells.',
				'Pipelines, redirections, conditionals, loops, functions and subshells.',
			),
		],
		tags: ['C', 'POSIX', 'Parsing'],
		role: l(
			'Architecture du parseur (environ 2 300 lignes).',
			'Parser architecture (about 2,300 lines).',
		),
	},
	{
		domain: 'sys',
		name: 'HTTPd',
		context: l('EPITA · Seul · Nov. 2025', 'EPITA · Solo · Nov 2025'),
		description: l(
			'Un serveur HTTP/1.1 en C écrit en neuf jours, qui tourne en démon.',
			'An HTTP/1.1 server in C written in nine days, running as a daemon.',
		),
		details: [
			l(
				'Sockets non bloquants, méthodes GET et HEAD.',
				'Non-blocking sockets, GET and HEAD methods.',
			),
			l(
				'Validation stricte des requêtes et codes de réponse adaptés.',
				'Strict request validation and proper status codes.',
			),
		],
		tags: ['C', 'HTTP/1.1', 'Sockets'],
	},
	{
		domain: 'sys',
		name: 'Malloc',
		context: l('EPITA · Seul · Nov. 2025', 'EPITA · Solo · Nov 2025'),
		description: l(
			'Une bibliothèque d’allocation mémoire qui remplace celle du système dans de vrais programmes.',
			'A memory allocator that replaces the system one in real programs.',
		),
		details: [
			l(
				'Classes de tailles en puissances de deux, pages obtenues par mmap.',
				'Power-of-two size classes, pages obtained with mmap.',
			),
			l('Sûre en environnement multithread.', 'Thread-safe.'),
		],
		tags: ['C', 'mmap', 'pthread'],
	},
	{
		domain: 'sys',
		name: 'Minimake',
		context: l('EPITA · Seul · Oct. 2025', 'EPITA · Solo · Oct 2025'),
		description: l(
			'Une réimplémentation en C99 d’un sous-ensemble de GNU Make, écrite en sept jours.',
			'A C99 reimplementation of a subset of GNU Make, written in seven days.',
		),
		details: [
			l(
				'Analyse des Makefile et expansion des variables.',
				'Makefile parsing and variable expansion.',
			),
			l(
				'Résolution des dépendances et reconstruction minimale.',
				'Dependency resolution and minimal rebuilds.',
			),
		],
		tags: ['C99', 'Parsing', 'Graph'],
	},
]

export type Lab = {
	title: L
	description: L
	tools: string[]
	image?: { src: string; alt: L }
}
export type LabGroup = { course: L; context: L; labs: Lab[] }

export const labGroups: LabGroup[] = [
	{
		course: l('DevSecOps', 'DevSecOps'),
		context: l(
			'GitLab auto-hébergé · Juin 2026',
			'Self-hosted GitLab · June 2026',
		),
		labs: [
			{
				title: l(
					'GitLab auto-hébergé et premier filet de sécurité',
					'Self-hosted GitLab and a first safety net',
				),
				description: l(
					'Installation de GitLab CE et d’un runner Docker, hooks pre-commit avec gitleaks contre les fuites de secrets.',
					'GitLab CE and a Docker runner, pre-commit hooks with gitleaks against secret leaks.',
				),
				tools: ['GitLab', 'Docker', 'pre-commit', 'gitleaks'],
			},
			{
				title: l(
					'Threat modeling de Juice Shop',
					'Threat modelling OWASP Juice Shop',
				),
				description: l(
					'DFD global avec frontières de confiance, puis analyse STRIDE d’une fonctionnalité métier.',
					'Global DFD with trust boundaries, then a STRIDE analysis of one business feature.',
				),
				tools: ['Threat Dragon', 'STRIDE', 'OWASP Top 10'],
			},
			{
				title: l('Gates de sécurité en CI', 'Security gates in CI'),
				description: l(
					'Jobs bloquants gitleaks, hadolint, SBOM Syft, SCA Grype et SAST Semgrep, avec gestion documentée des exceptions.',
					'Blocking jobs for gitleaks, hadolint, Syft SBOM, Grype SCA and Semgrep SAST, with documented exceptions.',
				),
				tools: [
					'gitleaks',
					'hadolint',
					'Syft',
					'Grype',
					'Semgrep',
					'CycloneDX',
				],
			},
			{
				title: l(
					'Build d’image et scan post-build',
					'Image build and post-build scan',
				),
				description: l(
					'Build Docker-in-Docker, push vers la registry GitLab et scan Trivy de l’image par digest, rapport SARIF.',
					'Docker-in-Docker build, push to the GitLab registry and Trivy scan of the image by digest, SARIF report.',
				),
				tools: ['Docker', 'Trivy', 'GitLab Registry', 'SARIF'],
				image: {
					src: trivyShot,
					alt: l(
						'Job trivy:image réussi dans GitLab CI',
						'Successful trivy:image job in GitLab CI',
					),
				},
			},
			{
				title: l(
					'Déploiement continu et DAST',
					'Continuous deployment and DAST',
				),
				description: l(
					'Déploiement SSH + Docker Compose en staging puis en production, scans dynamiques OWASP ZAP et Nuclei.',
					'SSH + Docker Compose deployment to staging then production, OWASP ZAP and Nuclei dynamic scans.',
				),
				tools: ['Docker Compose', 'OWASP ZAP', 'Nuclei', 'SSH'],
			},
			{
				title: l(
					'Supply chain : signature et provenance',
					'Supply chain: signing and provenance',
				),
				description: l(
					'Signature keyless cosign, provenance SLSA, politiques d’admission et détection au runtime.',
					'Keyless cosign signing, SLSA provenance, admission policies and runtime detection.',
				),
				tools: [
					'cosign',
					'Sigstore',
					'SLSA',
					'Harbor',
					'Kyverno',
					'Falco',
				],
			},
		],
	},
	{
		course: l('DevOps', 'DevOps'),
		context: l(
			'Cours DevOps · EPITA · 2026',
			'DevOps course · EPITA · 2026',
		),
		labs: [
			{
				title: l('Un conteneur à la main', 'A container by hand'),
				description: l(
					'Micro-conteneur en Bash avec cgroups, namespaces et rootfs overlayfs, puis image PostgreSQL non-root avec healthcheck.',
					'A Bash micro-container with cgroups, namespaces and an overlayfs rootfs, then a non-root PostgreSQL image with a health check.',
				),
				tools: [
					'Bash',
					'cgroups',
					'namespaces',
					'Docker',
					'PostgreSQL',
				],
			},
			{
				title: l(
					'Intégration continue d’une bibliothèque C',
					'Continuous integration for a C library',
				),
				description: l(
					'Build CMake, tests CTest avec AddressSanitizer, lint clang-format, cppcheck et clang-tidy, packaging sur tag.',
					'CMake build, CTest tests with AddressSanitizer, clang-format, cppcheck and clang-tidy linting, packaging on tag.',
				),
				tools: ['GitLab CI', 'CMake', 'ASan', 'clang-tidy', 'cppcheck'],
			},
			{
				title: l(
					'Infrastructure as code avec Ansible',
					'Infrastructure as code with Ansible',
				),
				description: l(
					'Inventaire, playbooks idempotents et tags pour une flotte web derrière un répartiteur Nginx.',
					'Inventory, idempotent playbooks and tags for a web fleet behind an Nginx load balancer.',
				),
				tools: ['Ansible', 'Nginx', 'Docker'],
			},
			{
				title: l(
					'Supervision et observabilité',
					'Monitoring and observability',
				),
				description: l(
					'Métriques node_exporter dans Prometheus, tableaux de bord Grafana, logs Loki et alertes Alertmanager.',
					'node_exporter metrics in Prometheus, Grafana dashboards, Loki logs and Alertmanager alerts.',
				),
				tools: ['Prometheus', 'Grafana', 'Loki', 'Alertmanager'],
			},
		],
	},
	{
		course: l('Architectures IA', 'AI architectures'),
		context: l(
			'Cours Archi-IA · 7 séances · EPITA · 2026',
			'AI architecture course · 7 sessions · EPITA · 2026',
		),
		labs: [
			{
				title: l(
					'Détection de fraude et de malware',
					'Fraud and malware detection',
				),
				description: l(
					'Métriques pour données déséquilibrées, validation croisée, GridSearch et réglage du seuil sur EMBER.',
					'Metrics for imbalanced data, cross-validation, GridSearch and threshold tuning on EMBER.',
				),
				tools: ['scikit-learn', 'XGBoost', 'LightGBM', 'pandas'],
			},
			{
				title: l(
					'Réseaux de neurones et CNN',
					'Neural networks and CNNs',
				),
				description: l(
					'MLP en PyTorch sans fuite de données, puis CNN de classification d’images avec PyTorch Lightning.',
					'A leak-free PyTorch MLP, then an image-classification CNN with PyTorch Lightning.',
				),
				tools: ['PyTorch', 'PyTorch Lightning', 'torchvision'],
			},
			{
				title: l(
					'Transformers et embeddings',
					'Transformers and embeddings',
				),
				description: l(
					'Tokenizers BERT, RoBERTa et GPT-2, Transformer encoder construit brique par brique, recherche sémantique.',
					'BERT, RoBERTa and GPT-2 tokenizers, a Transformer encoder built from scratch, semantic search.',
				),
				tools: ['Hugging Face', 'sentence-transformers', 'PyTorch'],
			},
			{
				title: l('Assistant LLM et RAG', 'LLM assistant and RAG'),
				description: l(
					'Assistant avec mémoire sur un LLM local, puis RAG mesuré : chunking, Qdrant, BM25 et observabilité Langfuse.',
					'Assistant with memory on a local LLM, then a measured RAG: chunking, Qdrant, BM25 and Langfuse observability.',
				),
				tools: ['Ollama', 'OpenAI SDK', 'Qdrant', 'BM25', 'Langfuse'],
			},
			{
				title: l(
					'Agent d’astreinte sous contrôle',
					'A controlled on-call agent',
				),
				description: l(
					'Agents LangGraph séquentiels, if-then et ReAct ; outils de lecture séparés des actions, validées par un humain.',
					'Sequential, if-then and ReAct LangGraph agents; read tools separated from actions, which a human approves.',
				),
				tools: ['LangGraph', 'LangChain', 'Ollama', 'Qwen'],
			},
		],
	},
]

export const ongoing = [
	{
		title: l(
			'AWS Academy Cloud Foundations',
			'AWS Academy Cloud Foundations',
		),
		description: l(
			'Concepts du cloud, services AWS, sécurité, architecture et tarification. Prépare à la certification AWS Certified Cloud Practitioner.',
			'Cloud concepts, AWS services, security, architecture and pricing. Prepares for the AWS Certified Cloud Practitioner exam.',
		),
		status: l(
			'En cours · avec certification',
			'In progress · with certification',
		),
		tools: ['AWS', 'IAM', 'EC2', 'S3', 'VPC'],
	},
	{
		title: l('AWS Academy Learner Lab', 'AWS Academy Learner Lab'),
		description: l(
			'Pratique dans une sandbox AWS : déploiement et sécurisation de ressources en conditions réelles.',
			'Hands-on practice in an AWS sandbox: deploying and securing real resources.',
		),
		status: l('En cours', 'In progress'),
		tools: ['AWS', 'EC2', 'RDS', 'Elastic Load Balancing'],
	},
	{
		title: l('Mini-projet Kubernetes', 'Kubernetes mini-project'),
		description: l(
			'Déploiement d’une application sur un cluster Kubernetes, prolongement du cours DevSecOps.',
			'Deploying an application on a Kubernetes cluster, following on from the DevSecOps course.',
		),
		status: l('À venir', 'Coming soon'),
		tools: ['Kubernetes', 'Helm', 'Kyverno'],
	},
]

export const pipeline: { name: L; tools: string[] }[] = [
	{
		name: l('Commit', 'Commit'),
		tools: ['Git', 'GitLab', 'GitHub', 'pre-commit'],
	},
	{
		name: l('Analyse', 'Analysis'),
		tools: [
			'gitleaks',
			'Semgrep',
			'SonarQube',
			'hadolint',
			'Checkov',
			'ESLint',
			'cppcheck',
		],
	},
	{
		name: l('Build et tests', 'Build & test'),
		tools: [
			'GitLab CI',
			'GitHub Actions',
			'Docker',
			'pytest',
			'Vitest',
			'googletest',
		],
	},
	{
		name: l('Supply chain', 'Supply chain'),
		tools: ['Syft', 'Grype', 'Trivy', 'CycloneDX', 'Harbor'],
	},
	{ name: l('Signature', 'Signing'), tools: ['cosign', 'Sigstore', 'SLSA'] },
	{
		name: l('Déploiement', 'Deploy'),
		tools: [
			'Terraform',
			'Ansible',
			'Docker Compose',
			'Kubernetes',
			'Helm',
			'Kyverno',
		],
	},
	{
		name: l('Test dynamique', 'Dynamic testing'),
		tools: ['OWASP ZAP', 'Nuclei'],
	},
	{
		name: l('Supervision et réponse', 'Monitor & respond'),
		tools: [
			'Prometheus',
			'Grafana',
			'Loki',
			'Zabbix',
			'Wazuh',
			'Shuffle',
			'Falco',
		],
	},
]

export type SkillItem = { name: Text; learning?: boolean }
const s = (name: Text, learning = false): SkillItem => ({ name, learning })

export const skillGroups: { label: L; items: SkillItem[] }[] = [
	{
		label: l('DevSecOps et cloud', 'DevSecOps & cloud'),
		items: [
			'Docker',
			'Docker Compose',
			'Kubernetes (K3S)',
			'Helm',
			'Terraform',
			'Ansible',
			'GitLab CI / GitHub Actions',
			'Harbor',
			'pre-commit',
			'Microsoft Azure',
		]
			.map((x) => s(x))
			.concat([s('AWS', true)]),
	},
	{
		label: l(
			'Sécurité CI/CD et supply chain',
			'CI/CD & supply-chain security',
		),
		items: [
			'Semgrep',
			'gitleaks',
			'hadolint',
			'Trivy',
			'Syft',
			'Grype',
			'cosign / Sigstore',
			'SBOM CycloneDX',
			'SLSA',
			'OWASP ZAP',
			'Nuclei',
			'Checkov',
			'Kyverno',
			'HashiCorp Vault',
			'Ansible Vault',
		].map((x) => s(x)),
	},
	{
		label: l('Infrastructure et réseau', 'Infrastructure & network'),
		items: [
			s('Proxmox VE'),
			s('OPNsense'),
			s(l('VLAN et segmentation', 'VLANs & segmentation')),
			s('WireGuard / NetBird'),
			s(l('Apache Guacamole (bastion)', 'Apache Guacamole (bastion)')),
			s('Nginx'),
			s('Traefik'),
			s('Active Directory / GPO'),
			s('Keycloak (OIDC)'),
			s(l('PKI step-ca', 'step-ca PKI')),
			s('Proxmox Backup Server'),
			s('LoRa / MeshCore'),
			s('Reticulum'),
			s('Odoo'),
			s(l('PCA / PRA', 'BCP / DRP')),
		],
	},
	{
		label: l('Supervision, SOC et réponse', 'Monitoring, SOC & response'),
		items: [
			s(l('Zabbix (supervision)', 'Zabbix (monitoring)')),
			s('Prometheus'),
			s('Grafana'),
			s('Loki'),
			s('Alertmanager'),
			s('Wazuh (SIEM)'),
			s('Shuffle (SOAR)'),
			s('Falco'),
			s('MITRE ATT&CK'),
			s('Uptime Kuma'),
		],
	},
	{
		label: l('Gouvernance et risques', 'Governance & risk'),
		items: [
			s(l('Référentiels ANSSI', 'ANSSI guidelines')),
			s('EBIOS RM'),
			s('STRIDE / Threat Dragon'),
			s('OWASP Top 10'),
			s('ISO 27001'),
			s(l('RGPD', 'GDPR')),
			s('NIS2'),
			s('Zero Trust'),
		],
	},
	{
		label: l('IA et machine learning', 'AI & machine learning'),
		items: [
			'scikit-learn',
			'XGBoost',
			'LightGBM',
			'Random Forest',
			'PyTorch',
			'PyTorch Lightning',
			'Hugging Face Transformers',
			'sentence-transformers',
			'RAG',
			'Qdrant',
			'BM25',
			'LangChain',
			'LangGraph',
			'Ollama',
			'Open WebUI',
			'LiteLLM',
			'Llama Guard',
			'Langfuse',
			'Captum',
			'pandas',
			'NumPy',
			'Jupyter',
		].map((x) => s(x)),
	},
	{
		label: l('Backend', 'Backend'),
		items: [
			'Java',
			'Spring Boot',
			'Quarkus',
			'Hibernate',
			'Node.js',
			'Express',
			'Prisma',
			'FastAPI',
			'Flask',
			'REST / Swagger',
			'Kafka',
			'Redis',
		].map((x) => s(x)),
	},
	{
		label: l('Frontend', 'Frontend'),
		items: [
			'JavaScript',
			'TypeScript',
			'React',
			'Next.js',
			'Vite',
			'HTML',
			'CSS',
		].map((x) => s(x)),
	},
	{
		label: l('Bases de données', 'Databases'),
		items: [
			'PostgreSQL',
			'MongoDB',
			'Redis',
			'Elasticsearch',
			'Neo4j',
			'SQLite',
		].map((x) => s(x)),
	},
	{
		label: l('Langages', 'Languages'),
		items: [
			s('Python'),
			s('Java'),
			s('C'),
			s('C++'),
			s('JavaScript / TypeScript'),
			s('Bash'),
			s('SQL'),
			s(l('Assembleur x86_64 / 68k', 'x86_64 / 68k assembly')),
		],
	},
	{
		label: l('Tests et qualité', 'Testing & quality'),
		items: [
			s('pytest'),
			s('Vitest'),
			s('googletest'),
			s('Criterion'),
			s('Postman'),
			s('ESLint'),
			s('Prettier'),
			s('Ruff'),
			s('SonarQube Cloud'),
			s('clang-format / clang-tidy'),
			s('cppcheck'),
			s('AddressSanitizer'),
			s(l('Méthode Agile', 'Agile')),
		],
	},
	{
		label: l('Systèmes', 'Systems'),
		items: ['Linux', 'Windows Server', 'systemd', 'Raspberry Pi'].map((x) =>
			s(x),
		),
	},
]

export const spokenLanguages = [
	{
		name: l('Français', 'French'),
		level: l('Langue maternelle', 'Native'),
		score: 5,
	},
	{
		name: l('Anglais', 'English'),
		level: l('B1 · intermédiaire', 'B1 · intermediate'),
		score: 3,
	},
]

export const softSkills: [L, L][] = [
	[
		l('Relation client', 'Client relationship'),
		l(
			'Projet de fin d’études EpiMesh mené pour un client réel.',
			'EpiMesh final-year project run for a real client.',
		),
	],
	[
		l('Travail en équipe', 'Teamwork'),
		l(
			'TinyX à douze, EpiTrix avec quatre équipes sur un dépôt commun.',
			'TinyX with twelve people, EpiTrix with four teams on one repository.',
		),
	],
	[
		l('Autonomie', 'Autonomy'),
		l(
			'Reticore et SRE/SOC Assistant conçus et développés seul.',
			'Reticore and SRE/SOC Assistant designed and built alone.',
		),
	],
	[
		l('Rigueur', 'Rigour'),
		l(
			'Fuite de données détectée et corrigée dans l’évaluation de l’IDS.',
			'Data leakage found and fixed in the IDS evaluation.',
		),
	],
	[
		l('Restitution', 'Communication'),
		l(
			'Soutenances devant un client et devant un comité de direction.',
			'Presentations to a client and to an executive committee.',
		),
	],
	[
		l('Engagement', 'Commitment'),
		l(
			'Bénévole PEEA : mobilisation de plus de 3 000 participants.',
			'PEEA volunteer: mobilised more than 3,000 participants.',
		),
	],
]

export type Event = {
	date: L
	title: L
	place: L
	detail?: L
	current?: boolean
}

export const timeline: {
	key: 'education' | 'experience' | 'certifications'
	events: Event[]
}[] = [
	{
		key: 'education',
		events: [
			{
				date: l('2024 – 2027', '2024 – 2027'),
				title: l(
					'Diplôme d’ingénieur en informatique',
					'Master’s-level engineering degree in computer science',
				),
				place: l(
					'EPITA · Paris, puis Rennes',
					'EPITA · Paris, then Rennes',
				),
				detail: l(
					'Majeure Cybersécurité BuildSec (DevSecOps) : Security by Design, audit et pentest, IA pour la cybersécurité.',
					'BuildSec cybersecurity major (DevSecOps): security by design, audit and pentest, AI for cybersecurity.',
				),
				current: true,
			},
			{
				date: l('2022 – 2024', '2022 – 2024'),
				title: l(
					'Classe préparatoire MPSI / MP',
					'MPSI / MP preparatory classes',
				),
				place: l(
					'ESTEM Prépas · Casablanca, Maroc',
					'ESTEM Prépas · Casablanca, Morocco',
				),
				detail: l(
					'Mathématiques et physique intensives.',
					'Intensive mathematics and physics.',
				),
			},
			{
				date: l('2021 – 2022', '2021 – 2022'),
				title: l(
					'Baccalauréat scientifique (série C)',
					'Scientific baccalaureate (series C)',
				),
				place: l(
					'Lycée Moderne Akoupé · Côte d’Ivoire',
					'Lycée Moderne Akoupé · Côte d’Ivoire',
				),
			},
		],
	},
	{
		key: 'experience',
		events: [
			{
				date: l('Depuis juin 2026', 'Since June 2026'),
				title: l(
					'Projet de fin d’études EpiMesh',
					'EpiMesh final-year project',
				),
				place: l(
					'EPITA Rennes · Pour un client',
					'EPITA Rennes · For a client',
				),
				detail: l(
					'Réseau radio hors-grid chiffré en post-quantique, en binôme.',
					'Off-grid, post-quantum encrypted radio network, in a pair.',
				),
				current: true,
			},
			{
				date: l('Juin 2026', 'June 2026'),
				title: l(
					'Hackathon cybersécurité OVHcloud',
					'OVHcloud cybersecurity hackathon',
				),
				place: l('Équipe de 3 · 2,5 jours', 'Team of 3 · 2.5 days'),
				detail: l(
					'Prototype d’assistant de réponse à incident, devenu SRE/SOC Assistant.',
					'Incident-response assistant prototype, which became SRE/SOC Assistant.',
				),
			},
			{
				date: l('Bénévolat', 'Volunteering'),
				title: l(
					'PEEA : mobilisation et communication',
					'PEEA: outreach and communication',
				),
				place: l(
					'Plus de 3 000 participants',
					'More than 3,000 participants',
				),
			},
		],
	},
	{
		key: 'certifications',
		events: [
			{
				date: l('En cours', 'In progress'),
				title: l(
					'AWS Academy Cloud Foundations',
					'AWS Academy Cloud Foundations',
				),
				place: l(
					'AWS Academy · avec certification',
					'AWS Academy · with certification',
				),
				detail: l(
					'Préparation à l’examen AWS Certified Cloud Practitioner.',
					'Preparing for the AWS Certified Cloud Practitioner exam.',
				),
				current: true,
			},
			{
				date: l('En cours', 'In progress'),
				title: l('AWS Academy Learner Lab', 'AWS Academy Learner Lab'),
				place: l('AWS Academy', 'AWS Academy'),
				detail: l(
					'Pratique des services AWS dans une sandbox.',
					'Hands-on AWS practice in a sandbox.',
				),
				current: true,
			},
		],
	},
]
