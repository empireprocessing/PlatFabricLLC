import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, RefreshCw, FileCheck, Plug, BarChart3, Bell } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Multi-Framework Mapping',
    description: 'Map controls once and apply them across SOC 2, ISO 27001, HIPAA, GDPR, PCI DSS, and more.',
  },
  {
    icon: RefreshCw,
    title: 'Automated Evidence Collection',
    description: 'Pull evidence automatically from your cloud infrastructure, CI/CD tools, and identity providers.',
  },
  {
    icon: FileCheck,
    title: 'Policy Templates',
    description: 'Start from 50+ auditor-approved templates and customize them to fit your organization.',
  },
  {
    icon: Plug,
    title: '100+ Integrations',
    description: 'Connect with AWS, Azure, GCP, GitHub, GitLab, Okta, Jira, Slack, and many more.',
  },
  {
    icon: BarChart3,
    title: 'Gap Analysis',
    description: 'Instantly see where you stand against any framework and get a clear roadmap to full compliance.',
  },
  {
    icon: Bell,
    title: 'Drift Detection',
    description: 'Get alerted the moment a control falls out of compliance so you can fix it before your next audit.',
  },
];

export default function ComplianceAutomation() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-plat-50 border border-plat-200 rounded-full text-sm text-plat-700 mb-8">
            <ShieldCheck className="w-4 h-4" />
            <span>Compliance Automation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-gray-900 mb-6">
            Stop chasing compliance
            <span className="block text-plat-600">let it come to you</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Automate evidence collection, monitor controls continuously, and stay audit-ready across every framework — without the manual overhead.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/get-started"
              className="inline-flex items-center gap-2 px-8 py-4 bg-plat-600 hover:bg-plat-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-plat-600/25"
            >
              Request Access
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/features"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-xl border border-gray-200 transition-all"
            >
              All Features
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-8 bg-white hover:bg-plat-50 rounded-2xl border border-gray-100 hover:border-plat-200 transition-all group"
              >
                <div className="w-12 h-12 bg-plat-100 group-hover:bg-plat-200 rounded-xl flex items-center justify-center mb-6 transition-colors">
                  <feature.icon className="w-6 h-6 text-plat-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frameworks Supported */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-serif text-gray-900 mb-8">Frameworks we support</h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {['SOC 2', 'ISO 27001', 'HIPAA', 'GDPR', 'PCI DSS', 'NIST 800-53', 'NIST CSF', 'CMMC', 'FedRAMP', 'CIS Controls', 'CCPA', 'SOX'].map((fw) => (
              <span key={fw} className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700">
                {fw}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-plat-600 to-plat-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif text-white mb-6">
            Automate your path to compliance
          </h2>
          <p className="text-xl text-plat-100 mb-10 max-w-2xl mx-auto">
            Join organizations that cut audit preparation from months to weeks with PlatFabric.
          </p>
          <Link
            to="/get-started"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-100 text-plat-700 font-semibold rounded-xl transition-all shadow-lg"
          >
            Request Access
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
