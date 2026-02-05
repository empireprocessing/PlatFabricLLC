import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Eye,
  FileCheck,
  RefreshCw,
  ClipboardList,
  GitBranch,
  Bell,
  Users,
  Plug,
  FolderSearch,
  Shield,
  FileText,
  Fingerprint
} from 'lucide-react';

const mainFeatures = [
  {
    icon: ShieldCheck,
    title: 'Compliance Automation',
    description: 'Map your existing controls to 12+ frameworks simultaneously. Automate evidence collection from your cloud infrastructure, CI/CD pipelines, and identity providers to stay continuously compliant.',
    highlights: ['SOC 2, ISO 27001, HIPAA, GDPR', 'Auto-evidence collection', 'Cross-framework mapping', 'Gap analysis reports'],
  },
  {
    icon: Eye,
    title: 'Public Trust Center',
    description: 'Replace repetitive security questionnaires with a branded trust portal. Share your compliance status, certifications, and security documentation with prospects on your terms.',
    highlights: ['Branded portal', 'NDA-gated documents', 'Self-serve access requests', 'Real-time status updates'],
  },
  {
    icon: FileCheck,
    title: 'Policy Management',
    description: 'Start from auditor-approved policy templates or import your own. Track versions, manage approvals, and ensure every policy stays aligned with your active frameworks.',
    highlights: ['50+ policy templates', 'Version tracking', 'Approval workflows', 'Annual review reminders'],
  },
  {
    icon: RefreshCw,
    title: 'Continuous Monitoring',
    description: 'Connect your infrastructure and get real-time visibility into control health. Detect misconfigurations, access anomalies, and compliance drift before auditors do.',
    highlights: ['Real-time control checks', 'Drift detection', 'Instant alerts', 'Remediation guidance'],
  },
];

const additionalFeatures = [
  {
    icon: ClipboardList,
    title: 'Evidence Collection',
    description: 'Automate the gathering of audit evidence from 100+ integrations.',
  },
  {
    icon: GitBranch,
    title: 'Workflow Automation',
    description: 'Define custom workflows for reviews, approvals, and remediation tasks.',
  },
  {
    icon: FolderSearch,
    title: 'Vendor Risk Management',
    description: 'Assess, score, and monitor your third-party vendors continuously.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Assign control owners, track tasks, and coordinate across departments.',
  },
  {
    icon: Plug,
    title: '100+ Integrations',
    description: 'Connect with AWS, Azure, GCP, GitHub, Okta, Jira, and more.',
  },
  {
    icon: Bell,
    title: 'Smart Alerts',
    description: 'Get notified when controls fail, policies expire, or vendors need review.',
  },
  {
    icon: FileText,
    title: 'Audit Reports',
    description: 'Generate auditor-ready reports with a single click.',
  },
  {
    icon: Fingerprint,
    title: 'Access Reviews',
    description: 'Automate user access reviews and maintain least-privilege compliance.',
  },
];

export default function Features() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-gray-900 mb-6">
            Features built for
            <span className="block text-plat-600">compliance at scale</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to automate compliance, monitor controls, and prove trust to every stakeholder.
          </p>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-24">
            {mainFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-16`}
              >
                {/* Content */}
                <div className="flex-1">
                  <div className="w-14 h-14 bg-plat-100 rounded-2xl flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-plat-600" />
                  </div>
                  <h2 className="text-3xl font-serif text-gray-900 mb-4">{feature.title}</h2>
                  <p className="text-lg text-gray-600 mb-8">{feature.description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    {feature.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-plat-500 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visual */}
                <div className="flex-1 w-full">
                  <div className="bg-gradient-to-br from-plat-50 to-plat-100 rounded-3xl p-8 border border-plat-200">
                    <div className="bg-white rounded-2xl shadow-xl p-6 space-y-4">
                      <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                        <feature.icon className="w-6 h-6 text-plat-600" />
                        <span className="font-semibold text-gray-900">{feature.title}</span>
                      </div>
                      <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className={`h-3 rounded-full ${i === 1 ? 'w-full bg-plat-500' : i === 2 ? 'w-3/4 bg-plat-400' : 'w-1/2 bg-plat-300'}`}></div>
                            <span className="text-sm text-gray-500 whitespace-nowrap">{100 - (i - 1) * 25}%</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">Compliance Score</span>
                          <span className="text-lg font-semibold text-plat-600">+18.2%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif text-gray-900 mb-4">And so much more</h2>
            <p className="text-lg text-gray-600">Every feature you need to manage compliance end-to-end.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature) => (
              <div
                key={feature.title}
                className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-plat-200 hover:shadow-lg transition-all"
              >
                <div className="w-10 h-10 bg-plat-50 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-plat-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 sm:p-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-16 h-16 bg-plat-500/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-8 h-8 text-plat-400" />
              </div>
              <div>
                <h3 className="text-2xl font-serif text-white mb-2">We practice what we preach</h3>
                <p className="text-gray-400">
                  PlatFabric is SOC 2 Type II certified, GDPR compliant, and built with zero-trust architecture.
                  Your compliance data is encrypted at rest and in transit with a 99.9% uptime SLA.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-plat-600 to-plat-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif text-white mb-6">
            Ready to automate your compliance?
          </h2>
          <p className="text-xl text-plat-100 mb-10 max-w-2xl mx-auto">
            Get started with PlatFabric and see how automated trust infrastructure transforms your audit process.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/get-started"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-100 text-plat-700 font-semibold rounded-xl transition-all shadow-lg"
            >
              Request Access
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent hover:bg-white/10 text-white font-semibold rounded-xl border border-white/30 transition-all"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
