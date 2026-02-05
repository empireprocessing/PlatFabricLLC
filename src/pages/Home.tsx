import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  FileCheck,
  Eye,
  BarChart3,
  Lock,
  RefreshCw,
  Shield,
  Globe,
  Zap,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  Fingerprint,
  CircleDot,
  Cloud,
  GitBranch,
  Terminal,
  KeyRound,
  BellRing,
  Cpu,
  Clock,
  TrendingUp,
  AlertTriangle,
  Search,
  FileWarning,
  Users,
  Building2,
  HeartPulse,
  CreditCard,
  Scale,
  Server,
} from 'lucide-react';

/* ─── Data ─── */

const features = [
  {
    icon: ShieldCheck,
    title: 'Compliance Automation',
    description: 'Automate evidence collection and control monitoring for SOC 2, ISO 27001, HIPAA, and more. Map controls once and apply them across every framework your customers require.',
    link: '/solutions/compliance-automation',
    accent: 'plat',
  },
  {
    icon: Eye,
    title: 'Public Trust Center',
    description: 'Share your security posture with prospects through a branded, self-serve trust portal. Eliminate repetitive security questionnaires and accelerate your sales cycle.',
    link: '/solutions/trust-center',
    accent: 'weave',
  },
  {
    icon: FileCheck,
    title: 'Policy Management',
    description: 'Generate, version, and manage policies with 50+ auditor-approved templates. Track approvals, schedule annual reviews, and keep every policy aligned with active frameworks.',
    link: '/features',
    accent: 'plat',
  },
  {
    icon: RefreshCw,
    title: 'Continuous Monitoring',
    description: 'Real-time monitoring of your security controls with instant alerts on drift or failures. Detect misconfigurations and access anomalies before your next audit.',
    link: '/features',
    accent: 'weave',
  },
  {
    icon: BarChart3,
    title: 'Audit Readiness',
    description: 'Stay audit-ready year-round with automated evidence collection, gap analysis reports, and auditor-ready documentation generated with a single click.',
    link: '/features',
    accent: 'plat',
  },
  {
    icon: Lock,
    title: 'Vendor Risk Assessment',
    description: 'Evaluate and monitor third-party vendor security posture from a single dashboard. Score vendors based on certifications, incident history, and questionnaire responses.',
    link: '/solutions/vendor-risk',
    accent: 'weave',
  },
];

const stats = [
  { value: '85%', label: 'Faster audit prep', description: 'Cut months of manual preparation down to weeks with automated evidence collection and control mapping.' },
  { value: '12+', label: 'Frameworks supported', description: 'SOC 2, ISO 27001, HIPAA, GDPR, PCI DSS, NIST, CMMC, FedRAMP, and more — all from one platform.' },
  { value: '3,200+', label: 'Controls monitored', description: 'Comprehensive control library covering infrastructure, access management, data protection, and operational processes.' },
  { value: '99.9%', label: 'Uptime SLA', description: 'Enterprise-grade reliability backed by a contractual SLA so your compliance operations never miss a beat.' },
];

const frameworks = [
  { name: 'SOC 2', description: 'Service Organization Control', icon: Shield },
  { name: 'ISO 27001', description: 'Information Security Management', icon: Globe },
  { name: 'HIPAA', description: 'Health Insurance Portability', icon: HeartPulse },
  { name: 'GDPR', description: 'General Data Protection', icon: Fingerprint },
  { name: 'PCI DSS', description: 'Payment Card Industry', icon: CreditCard },
  { name: 'NIST 800-53', description: 'Security & Privacy Controls', icon: Server },
  { name: 'NIST CSF', description: 'Cybersecurity Framework', icon: ShieldCheck },
  { name: 'CMMC', description: 'Cybersecurity Maturity Model', icon: Layers },
  { name: 'FedRAMP', description: 'Federal Risk Authorization', icon: Building2 },
  { name: 'CIS Controls', description: 'Center for Internet Security', icon: Lock },
  { name: 'CCPA', description: 'California Consumer Privacy', icon: Scale },
  { name: 'SOX', description: 'Sarbanes-Oxley Act', icon: FileCheck },
];

const steps = [
  {
    step: '01',
    icon: Layers,
    title: 'Connect your stack',
    description: 'Integrate with your cloud providers, identity systems, CI/CD pipelines, and HR tools in minutes.',
    details: [
      'One-click integrations with AWS, Azure, GCP, Okta, GitHub, and 100+ more',
      'Automatic asset discovery and inventory mapping',
      'Zero-code setup with guided onboarding wizards',
      'Secure read-only connections — we never modify your infrastructure',
    ],
  },
  {
    step: '02',
    icon: RefreshCw,
    title: 'Automate & monitor',
    description: 'PlatFabric maps your controls, collects evidence, and monitors compliance continuously.',
    details: [
      'Auto-map existing controls to 12+ frameworks simultaneously',
      'Continuous evidence collection from connected systems',
      'Real-time alerts when controls drift out of compliance',
      'Actionable remediation guidance for every failing control',
    ],
  },
  {
    step: '03',
    icon: CheckCircle2,
    title: 'Pass your audit',
    description: 'Generate auditor-ready reports, share your trust center, and close deals faster.',
    details: [
      'One-click audit report generation with full evidence packages',
      'Branded trust center to share with prospects and partners',
      'Direct auditor collaboration portal with role-based access',
      'Historical audit trail for every control, policy, and evidence item',
    ],
  },
];

const integrationCategories = [
  {
    category: 'Cloud Infrastructure',
    description: 'Monitor cloud configurations, access policies, and resource compliance in real time.',
    items: [
      { name: 'AWS', icon: Cloud },
      { name: 'Azure', icon: Cloud },
      { name: 'GCP', icon: Cloud },
    ],
  },
  {
    category: 'DevOps & CI/CD',
    description: 'Track code changes, deployment pipelines, and development security practices automatically.',
    items: [
      { name: 'GitHub', icon: GitBranch },
      { name: 'GitLab', icon: GitBranch },
      { name: 'Terraform', icon: Layers },
    ],
  },
  {
    category: 'Identity & Access',
    description: 'Automate access reviews, monitor authentication policies, and enforce least-privilege.',
    items: [
      { name: 'Okta', icon: KeyRound },
      { name: 'Auth0', icon: Fingerprint },
      { name: 'Azure AD', icon: Users },
    ],
  },
  {
    category: 'Monitoring & Ops',
    description: 'Collect evidence from incident management, alerting, and observability platforms.',
    items: [
      { name: 'Jira', icon: Terminal },
      { name: 'Datadog', icon: Cpu },
      { name: 'PagerDuty', icon: BellRing },
    ],
  },
];

const comparisonBefore = [
  { text: 'Months of manual evidence collection', detail: 'Engineering teams spend 200+ hours per audit gathering screenshots and exporting logs' },
  { text: 'Spreadsheets to track controls', detail: 'Fragmented tracking across multiple sheets with no single source of truth' },
  { text: 'Repetitive security questionnaires', detail: 'Your team answers the same 300 questions for every prospect, deal after deal' },
  { text: 'Point-in-time compliance snapshots', detail: 'You only know your compliance state during audits — gaps go undetected for months' },
  { text: 'Siloed vendor risk assessments', detail: 'Vendor security reviews live in email threads and shared drives with no follow-up' },
];

const comparisonAfter = [
  { text: 'Automated evidence in real time', detail: 'Evidence is pulled automatically from 100+ integrations — no manual effort needed' },
  { text: 'Live control monitoring dashboard', detail: 'See every control\'s status, owner, and evidence in one centralized dashboard' },
  { text: 'Self-serve trust center for prospects', detail: 'Prospects access your security posture and certifications on their own terms' },
  { text: 'Continuous compliance, not just audits', detail: 'Stay compliant 365 days a year with real-time drift detection and alerts' },
  { text: 'Centralized vendor risk scoring', detail: 'Score, track, and re-assess every vendor from a single risk management hub' },
];

const trustBadges = [
  { icon: Shield, label: 'SOC 2 Type II', sub: 'Certified', description: 'PlatFabric undergoes annual SOC 2 Type II audits by independent third-party auditors, ensuring our controls meet the highest standards.' },
  { icon: Globe, label: 'GDPR', sub: 'Compliant', description: 'Full GDPR compliance with data processing agreements, EU data residency options, and privacy-by-design architecture.' },
  { icon: Lock, label: 'End-to-end', sub: 'Encrypted', description: 'All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We never store your credentials or access tokens in plain text.' },
  { icon: Zap, label: '99.9% Uptime', sub: 'SLA Backed', description: 'Enterprise-grade infrastructure with multi-region redundancy, automated failover, and a contractual uptime guarantee.' },
];

const painPoints = [
  { icon: Clock, title: 'Audit prep takes months', description: 'Your team spends hundreds of hours collecting evidence, chasing screenshots, and coordinating across departments for each audit cycle.' },
  { icon: AlertTriangle, title: 'Compliance gaps go unnoticed', description: 'Between annual audits, misconfigurations and policy violations accumulate silently — you only discover them when it\'s too late.' },
  { icon: FileWarning, title: 'Security questionnaires pile up', description: 'Every prospect sends a different questionnaire. Your team answers the same questions repeatedly, slowing down your sales pipeline.' },
  { icon: Search, title: 'Vendor risk is a blind spot', description: 'You onboard vendors without proper security assessments, and once they\'re in, there\'s no ongoing monitoring of their risk posture.' },
];

/* ─── Component ─── */

export default function Home() {
  return (
    <div>

      {/* ━━━ HERO ━━━ */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-plat-50/50 to-white">
        <div className="max-w-5xl mx-auto text-center pt-24 pb-16">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/70 backdrop-blur-md border border-plat-200/60 rounded-full text-sm text-plat-700 mb-10 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-weave-500"></span>
            </span>
            <span className="font-medium">Automated trust & compliance infrastructure</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-serif text-gray-900 mb-8 leading-[1.05] tracking-tight">
            Build trust with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-plat-600 via-plat-500 to-weave-500">provable</span>
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-plat-700 to-plat-500">compliance</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed">
            Automate compliance workflows, monitor controls in real time, and share your security posture with every stakeholder — from a single platform.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/get-started"
              className="group inline-flex items-center gap-2.5 px-8 py-4 bg-plat-600 hover:bg-plat-700 text-white font-semibold rounded-2xl transition-all shadow-xl shadow-plat-600/25"
            >
              Request Access
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/features"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white/80 backdrop-blur-sm hover:bg-white text-gray-700 font-semibold rounded-2xl border border-gray-200/80 transition-all hover:shadow-lg"
            >
              See how it works
              <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-plat-500 transition-colors" />
            </Link>
          </div>
        </div>
      </section>

      {/* ━━━ FRAMEWORK SUPPORT ━━━ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-plat-950">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-sm font-medium text-plat-400 tracking-widest uppercase mb-10">Frameworks we support</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {frameworks.map((fw) => (
              <div key={fw.name} className="bg-white/[0.06] border border-white/[0.08] rounded-2xl p-4 text-center hover:bg-white/[0.1] transition-colors">
                <fw.icon className="w-5 h-5 text-plat-400 mx-auto mb-2" />
                <div className="text-sm font-semibold text-white">{fw.name}</div>
                <div className="text-xs text-plat-400 mt-1">{fw.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ PAIN POINTS ━━━ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-red-500 tracking-widest uppercase mb-3">The Problem</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-gray-900 mb-5">
              Compliance shouldn't be<br className="hidden sm:block" /> <span className="text-gray-400 italic">this painful</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Growing companies face the same compliance challenges: too much manual work, too little visibility, and too many tools that don't talk to each other.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {painPoints.map((point) => (
              <div key={point.title} className="flex gap-5 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <point.icon className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{point.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ DASHBOARD PREVIEW ━━━ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-plat-500 tracking-widest uppercase mb-3">Live Dashboard</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
              Your compliance posture,<br className="hidden sm:block" /> <span className="text-plat-600 italic">at a glance</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              See how PlatFabric gives you a real-time view of your compliance status across every framework, all from one unified dashboard.
            </p>
          </div>

          <div className="bg-gradient-to-br from-plat-950 via-plat-900 to-plat-800 rounded-[2rem] p-6 sm:p-10 shadow-2xl shadow-plat-950/40">
            {/* Top bar */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-weave-400" />
              </div>
              <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 bg-white/5 rounded-full border border-white/10">
                <div className="w-2 h-2 bg-weave-400 rounded-full" />
                <span className="text-xs text-weave-300 font-medium">All systems operational</span>
              </div>
            </div>

            {/* Framework Cards */}
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {[
                { name: 'SOC 2 Type II', score: 98, controls: 147, passing: 144, trend: '+2.1%' },
                { name: 'ISO 27001', score: 94, controls: 93, passing: 87, trend: '+5.3%' },
                { name: 'HIPAA', score: 100, controls: 68, passing: 68, trend: 'Maintained' },
              ].map((fw) => (
                <div key={fw.name} className="bg-white/[0.06] backdrop-blur-sm rounded-2xl p-5 border border-white/[0.08] hover:bg-white/[0.1] transition-all group">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-white/70 font-medium">{fw.name}</span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${fw.score === 100 ? 'bg-weave-500/20 text-weave-300' : 'bg-plat-400/20 text-plat-300'}`}>
                      {fw.passing}/{fw.controls}
                    </span>
                  </div>
                  <div className="text-3xl font-serif text-white mb-1 group-hover:text-weave-300 transition-colors">{fw.score}%</div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs text-white/40">Controls passing</span>
                    <span className="text-xs text-weave-400 font-medium">{fw.trend}</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-weave-400 to-weave-300 rounded-full" style={{ width: `${fw.score}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom metrics row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Evidence collected', value: '2,847', sub: 'Automated' },
                { label: 'Policies active', value: '34', sub: 'All current' },
                { label: 'Vendors monitored', value: '18', sub: '3 need review' },
                { label: 'Days to audit', value: '12', sub: 'On track' },
              ].map((metric) => (
                <div key={metric.label} className="bg-white/[0.04] rounded-xl p-4 border border-white/[0.06]">
                  <div className="text-lg font-semibold text-white">{metric.value}</div>
                  <div className="text-xs text-white/40">{metric.label}</div>
                  <div className="text-xs text-weave-400/60 mt-1">{metric.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ STATS ━━━ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-weave-600 tracking-widest uppercase mb-3">By the numbers</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-gray-900">
              Built for scale,<br className="hidden sm:block" /> <span className="text-plat-600 italic">proven by results</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-5xl lg:text-6xl font-serif text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-plat-600 mb-3">{stat.label}</div>
                <p className="text-sm text-gray-500 leading-relaxed">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ HOW IT WORKS ━━━ */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 bg-gray-50 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm font-semibold text-weave-600 tracking-widest uppercase mb-3">How it works</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-gray-900">
              Three steps to<br className="hidden sm:block" /> <span className="text-plat-600 italic">continuous compliance</span>
            </h2>
          </div>

          <div className="space-y-16">
            {steps.map((item, i) => (
              <div key={item.step} className={`flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-10 lg:gap-16`}>
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-plat-600 to-plat-700 rounded-2xl flex items-center justify-center shadow-lg shadow-plat-600/20">
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-plat-400 tracking-widest uppercase">Step {item.step}</span>
                      <h3 className="text-2xl font-semibold text-gray-900">{item.title}</h3>
                    </div>
                  </div>
                  <p className="text-lg text-gray-500 mb-6 leading-relaxed">{item.description}</p>
                  <ul className="space-y-3">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-weave-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-3 h-3 text-weave-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-600">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual card */}
                <div className="flex-1 w-full">
                  <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg">
                    <div className="flex items-center gap-3 pb-5 border-b border-gray-100 mb-5">
                      <div className="w-10 h-10 bg-plat-100 rounded-xl flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-plat-600" />
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900">{item.title}</span>
                        <div className="text-xs text-gray-400">Step {item.step} of 03</div>
                      </div>
                      <div className="ml-auto">
                        <span className="text-xs font-medium text-weave-600 bg-weave-50 px-2.5 py-1 rounded-full">
                          {i === 0 ? '5 min setup' : i === 1 ? 'Automated' : 'Instant'}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {item.details.slice(0, 3).map((detail, j) => (
                        <div key={j} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                          <CheckCircle2 className="w-4 h-4 text-weave-500 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ FEATURES BENTO GRID ━━━ */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 bg-white relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-plat-500 tracking-widest uppercase mb-3">Capabilities</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-gray-900 mb-5">
              Everything you need to<br className="hidden sm:block" /> <span className="text-plat-600">stay compliant</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              From automated evidence collection to real-time monitoring, PlatFabric gives you the tools to manage compliance at scale.
            </p>
          </div>

          {/* Bento Grid — asymmetric */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => {
              const isLarge = i === 0 || i === 3;
              return (
                <Link
                  to={feature.link}
                  key={feature.title}
                  className={`group relative bg-gray-50 hover:bg-white rounded-3xl border border-gray-100 hover:border-plat-200 p-8 transition-all hover:shadow-xl hover:shadow-plat-600/5 ${isLarge ? 'lg:col-span-2 lg:flex lg:items-start lg:gap-8' : ''}`}
                >
                  <div>
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors ${
                      feature.accent === 'weave'
                        ? 'bg-weave-100 group-hover:bg-weave-200'
                        : 'bg-plat-100 group-hover:bg-plat-200'
                    }`}>
                      <feature.icon className={`w-6 h-6 ${feature.accent === 'weave' ? 'text-weave-600' : 'text-plat-600'}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-500 leading-relaxed mb-4">{feature.description}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-plat-600 group-hover:gap-2.5 transition-all">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Arrow on hover */}
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-5 h-5 text-plat-400" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ━━━ BEFORE / AFTER COMPARISON ━━━ */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-weave-600 tracking-widest uppercase mb-3">The Difference</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-gray-900 mb-5">
              Compliance,{' '}<span className="text-plat-600 italic">transformed</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              See how PlatFabric replaces fragmented, manual compliance processes with a unified, automated platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Before */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center">
                  <CircleDot className="w-5 h-5 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Without PlatFabric</h3>
                  <p className="text-sm text-gray-400">Manual, fragmented, reactive</p>
                </div>
              </div>
              <ul className="space-y-5">
                {comparisonBefore.map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-2.5 h-2.5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-gray-700 font-medium">{item.text}</span>
                      <p className="text-sm text-gray-400 mt-1">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div className="bg-gradient-to-br from-plat-600 to-plat-800 rounded-3xl p-8 sm:p-10 shadow-xl shadow-plat-900/20">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Zap className="w-5 h-5 text-weave-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">With PlatFabric</h3>
                  <p className="text-sm text-plat-200">Automated, unified, continuous</p>
                </div>
              </div>
              <ul className="space-y-5">
                {comparisonAfter.map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-weave-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-weave-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-white font-medium">{item.text}</span>
                      <p className="text-sm text-plat-200/60 mt-1">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ INTEGRATIONS ━━━ */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-plat-500 tracking-widest uppercase mb-3">Integrations</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-gray-900 mb-5">
              Connects to your<br className="hidden sm:block" /> <span className="text-plat-600">entire stack</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              100+ native integrations with the tools your engineering and security teams already use. Pull evidence automatically — no custom scripts required.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {integrationCategories.map((cat) => (
              <div key={cat.category} className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{cat.category}</h3>
                <p className="text-sm text-gray-500 mb-6">{cat.description}</p>
                <div className="flex gap-3">
                  {cat.items.map((integration) => (
                    <div
                      key={integration.name}
                      className="flex-1 bg-white rounded-2xl p-4 border border-gray-100 hover:border-plat-200 transition-colors text-center group"
                    >
                      <div className="w-10 h-10 bg-gray-100 group-hover:bg-plat-50 rounded-xl flex items-center justify-center mx-auto mb-3 transition-colors">
                        <integration.icon className="w-5 h-5 text-gray-400 group-hover:text-plat-500 transition-colors" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{integration.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 text-plat-600 font-semibold hover:text-plat-700 transition-colors group"
            >
              View all 100+ integrations
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ━━━ TRUST & SECURITY ━━━ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-gray-950 via-plat-950 to-gray-900 rounded-[2rem] p-8 sm:p-14">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-serif text-white mb-3">We practice what we preach</h2>
              <p className="text-gray-400 max-w-xl mx-auto">PlatFabric is built on the same trust infrastructure we help you create. Your compliance data is protected by the same standards we help you achieve.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trustBadges.map((badge) => (
                <div key={badge.label} className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 text-center hover:bg-white/[0.08] transition-colors">
                  <div className="w-14 h-14 bg-white/[0.06] border border-white/[0.1] rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <badge.icon className="w-6 h-6 text-plat-300" />
                  </div>
                  <span className="text-white font-semibold text-sm block">{badge.label}</span>
                  <span className="text-weave-400 text-xs block mb-3">{badge.sub}</span>
                  <p className="text-xs text-gray-500 leading-relaxed">{badge.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ WHO IT'S FOR ━━━ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-plat-500 tracking-widest uppercase mb-3">Who it's for</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-gray-900 mb-5">
              Built for teams that<br className="hidden sm:block" /> <span className="text-plat-600">take security seriously</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Whether you're preparing for your first SOC 2 audit or managing compliance across multiple frameworks, PlatFabric scales with your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: 'Startups & Scale-ups',
                description: 'Get audit-ready fast without hiring a full compliance team. PlatFabric automates the heavy lifting so your engineering team can stay focused on building product.',
                details: ['First SOC 2 in weeks, not months', 'No compliance expertise required', 'Grows with your team'],
              },
              {
                icon: Building2,
                title: 'Mid-Market Companies',
                description: 'Manage compliance across multiple frameworks from a single platform. Reduce the cost of annual audits and eliminate cross-team coordination bottlenecks.',
                details: ['Multi-framework mapping', 'Cross-department collaboration', 'Vendor risk management'],
              },
              {
                icon: Globe,
                title: 'Enterprise Teams',
                description: 'Centralize compliance operations for global teams. Support international frameworks, automate evidence at scale, and maintain continuous audit readiness.',
                details: ['Global framework coverage', 'Advanced role-based access', 'Custom control libraries'],
              },
            ].map((persona) => (
              <div key={persona.title} className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-plat-200 transition-colors">
                <div className="w-14 h-14 bg-plat-100 rounded-2xl flex items-center justify-center mb-6">
                  <persona.icon className="w-7 h-7 text-plat-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{persona.title}</h3>
                <p className="text-gray-500 leading-relaxed mb-6">{persona.description}</p>
                <ul className="space-y-2">
                  {persona.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-weave-500 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ FINAL CTA ━━━ */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-plat-600 via-plat-700 to-plat-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm text-plat-100 mb-8">
            <Zap className="w-4 h-4 text-weave-300" />
            <span>Start your 14-day free trial today</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-white mb-6 leading-tight">
            Ready to automate<br />your compliance?
          </h2>

          <p className="text-xl text-plat-200 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join the organizations using PlatFabric to build trust faster, close deals sooner, and stay audit-ready year-round — without the manual overhead.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/get-started"
              className="group inline-flex items-center gap-2.5 px-10 py-5 bg-white hover:bg-gray-50 text-plat-700 font-semibold rounded-2xl transition-all shadow-2xl shadow-plat-950/30"
            >
              Request Access
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 px-10 py-5 bg-transparent hover:bg-white/10 text-white font-semibold rounded-2xl border border-white/25 transition-colors"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
