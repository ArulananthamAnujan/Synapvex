import {
  Bot, Cloud, Code2, Headset, Network, ShieldCheck, type LucideIcon,
} from 'lucide-react';

/**
 * Central registry of SynapVex service lines. The Services index, the
 * per-service pages, the home page, the header menu and the footer all read
 * from here — add or edit a service in this file and every surface updates.
 */

export interface ServiceGroup {
  title: string;
  items: string[];
}

/** Colour identity for a service. Full class names so Tailwind can see them. */
export interface ServiceTheme {
  tile: string;      // solid icon tile
  soft: string;      // pale background
  text: string;      // accent text
  border: string;    // hover border
  gradient: string;  // from/to pair for bands
  wash: string;      // hero colour wash
}

const THEMES = {
  blue:   { tile: 'bg-blue-600',    soft: 'bg-blue-50',    text: 'text-blue-700',    border: 'hover:border-blue-300',    gradient: 'from-blue-600 to-indigo-600',   wash: 'from-blue-100 via-indigo-50 to-white' },
  rose:   { tile: 'bg-rose-500',    soft: 'bg-rose-50',    text: 'text-rose-600',    border: 'hover:border-rose-300',    gradient: 'from-rose-500 to-pink-600',     wash: 'from-rose-100 via-pink-50 to-white' },
  teal:   { tile: 'bg-teal-500',    soft: 'bg-teal-50',    text: 'text-teal-700',    border: 'hover:border-teal-300',    gradient: 'from-teal-500 to-emerald-600',  wash: 'from-teal-100 via-emerald-50 to-white' },
  cyan:   { tile: 'bg-cyan-500',    soft: 'bg-cyan-50',    text: 'text-cyan-700',    border: 'hover:border-cyan-300',    gradient: 'from-cyan-500 to-blue-600',     wash: 'from-cyan-100 via-sky-50 to-white' },
  violet: { tile: 'bg-violet-600',  soft: 'bg-violet-50',  text: 'text-violet-700',  border: 'hover:border-violet-300',  gradient: 'from-violet-600 to-fuchsia-600', wash: 'from-violet-100 via-fuchsia-50 to-white' },
  amber:  { tile: 'bg-amber-500',   soft: 'bg-amber-50',   text: 'text-amber-700',   border: 'hover:border-amber-300',   gradient: 'from-amber-500 to-orange-600',  wash: 'from-amber-100 via-orange-50 to-white' },
} satisfies Record<string, ServiceTheme>;

export interface SynapVexService {
  slug: string;
  theme: ServiceTheme;
  name: string;
  /** Short label for menus and tight spaces. */
  short: string;
  icon: LucideIcon;
  /** One line shown in lists. */
  summary: string;
  /** Opening paragraph on the service page. */
  intro: string;
  /** What the service covers. One group renders as a single list. */
  groups: ServiceGroup[];
  /** Platforms, vendors or frameworks we work with for this service. */
  platforms?: string[];
}

export const SERVICES: SynapVexService[] = [
  {
    slug: 'managed-it',
    theme: THEMES.blue,
    name: 'Managed IT & Technical Support',
    short: 'Managed IT',
    icon: Headset,
    summary: 'A helpdesk and an IT department your people can actually reach, backed by documented service levels.',
    intro:
      'We take responsibility for the day-to-day running of your technology: the helpdesk your staff call, the devices they work on, and the servers and accounts behind them. Support is delivered remotely and on site, to service levels agreed in writing.',
    groups: [
      {
        title: 'What we run for you',
        items: [
          'Managed IT services and helpdesk support',
          'Level 1, 2 and 3 technical support',
          'Remote and onsite IT troubleshooting',
          'Microsoft 365 and Google Workspace administration',
          'Desktop, server and endpoint management',
          'IT asset and service management',
          'IT documentation and SLA-based support',
        ],
      },
    ],
    platforms: ['Microsoft 365', 'Google Workspace'],
  },
  {
    slug: 'cybersecurity',
    theme: THEMES.rose,
    name: 'Cybersecurity & Risk Management',
    short: 'Cybersecurity',
    icon: ShieldCheck,
    summary: 'Know where you are exposed, close the gaps in priority order, and be ready when something goes wrong.',
    intro:
      'Security work starts with an honest picture of your risk. We assess your environment, measure it against the Essential Eight, and then do the uplift: hardening networks and endpoints, monitoring for threats, training your staff and making sure you can recover.',
    groups: [
      {
        title: 'Assess',
        items: [
          'Cybersecurity assessments and risk analysis',
          'Essential Eight assessment and uplift',
          'Vulnerability management',
        ],
      },
      {
        title: 'Protect',
        items: [
          'Network and endpoint security',
          'Firewall, VPN and access control management',
          'Security awareness training',
        ],
      },
      {
        title: 'Respond and recover',
        items: [
          'Security monitoring and incident response',
          'Backup security and disaster recovery planning',
        ],
      },
    ],
    platforms: ['Essential Eight'],
  },
  {
    slug: 'networking',
    theme: THEMES.teal,
    name: 'Networking & Infrastructure',
    short: 'Networking',
    icon: Network,
    summary: 'Networks, servers and storage designed properly, installed cleanly and watched continuously.',
    intro:
      'From a single office to multiple sites, we design, install and tune the infrastructure everything else depends on. Configuration is automated where it can be, and monitoring is AI-assisted so unusual behaviour is noticed early.',
    groups: [
      {
        title: 'What we design and operate',
        items: [
          'Network design, installation and optimisation',
          'LAN, WAN, Wi-Fi, VLAN and routing configuration',
          'Firewall, VPN and SD-WAN deployment',
          'Network monitoring and troubleshooting',
          'Server, storage and virtualisation solutions',
          'Infrastructure automation and configuration management',
          'AI-assisted network monitoring and anomaly detection',
        ],
      },
    ],
  },
  {
    slug: 'cloud',
    theme: THEMES.cyan,
    name: 'Cloud & Modern Workplace',
    short: 'Cloud',
    icon: Cloud,
    summary: 'Move to the cloud deliberately, then keep identity, devices and data under control once you are there.',
    intro:
      'We deploy and administer the cloud platforms most Australian organisations run on, migrate workloads from on-premises or hybrid environments, and set up the identity and device management that keeps a modern workplace secure and ready for AI.',
    groups: [
      {
        title: 'What we deliver',
        items: [
          'Microsoft Azure and AWS cloud administration',
          'Microsoft 365 and Google Workspace deployment and administration',
          'Cloud migration and hybrid infrastructure',
          'Identity, access and endpoint management',
          'Entra ID, Intune, SharePoint and Teams',
          'Cloud security, backup and disaster recovery',
          'AI-ready cloud environments and secure data access',
        ],
      },
    ],
    platforms: ['Microsoft Azure', 'AWS', 'Microsoft 365', 'Google Workspace', 'Entra ID', 'Intune', 'SharePoint', 'Teams'],
  },
  {
    slug: 'ai-advisory',
    theme: THEMES.violet,
    name: 'AI Advisory, Governance & Strategy',
    short: 'AI advisory',
    icon: Bot,
    summary: 'Adopt AI where it earns its place, with the policies, controls and measurement to stand behind it.',
    intro:
      'Most organisations do not need more AI tools; they need to know which ones are worth it and how to use them safely. We help leadership find the real opportunities, set the rules, choose the platforms and measure whether the investment is paying off.',
    groups: [
      {
        title: 'Strategy',
        items: [
          'AI readiness and business opportunity assessments',
          'AI adoption roadmaps and implementation strategy',
          'AI vendor and platform evaluation',
        ],
      },
      {
        title: 'Governance',
        items: [
          'AI policies, governance frameworks and risk registers',
          'Responsible AI, privacy and data governance',
        ],
      },
      {
        title: 'Adoption',
        items: [
          'AI performance, cost and return-on-investment measurement',
          'Staff AI capability and change management',
        ],
      },
    ],
  },
  {
    slug: 'software',
    theme: THEMES.amber,
    name: 'Software & Digital Solutions',
    short: 'Software',
    icon: Code2,
    summary: 'Custom software, websites and apps for enterprises and education providers, built by a team that ships its own products.',
    intro:
      'When off-the-shelf does not fit, we build it. The same engineers who develop SynapVex Learn design and deliver business applications, integrations, websites and mobile apps, and stay on to maintain them.',
    groups: [
      {
        title: 'Software',
        items: [
          'Custom business applications',
          'SaaS product development',
          'CRM and ERP development',
          'API development and integration',
          'Business process automation',
        ],
      },
      {
        title: 'Web and mobile',
        items: [
          'Corporate and e-commerce websites',
          'Custom web applications',
          'iOS, Android and cross-platform apps',
          'UI/UX design and branding',
        ],
      },
      {
        title: 'Ongoing',
        items: [
          'Maintenance, hosting and support',
          'Search optimisation and digital marketing',
        ],
      },
    ],
  },
];

export function getService(slug: string | undefined) {
  return SERVICES.find(service => service.slug === slug);
}

/** How every engagement runs, whichever service it starts with. */
export const ENGAGEMENT_STEPS = [
  { title: 'Understand', detail: 'We look at your environment, your people and the outcome you need before proposing anything.' },
  { title: 'Plan', detail: 'You get a written scope, priorities and service levels. Nothing starts on an assumption.' },
  { title: 'Deliver', detail: 'Work lands in focused stages, tested and documented as it goes.' },
  { title: 'Improve', detail: 'We stay on to support, measure and strengthen what we put in place.' },
];
