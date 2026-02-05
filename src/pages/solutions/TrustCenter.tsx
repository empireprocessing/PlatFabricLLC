import { Link } from 'react-router-dom';
import { ArrowRight, Eye, FileText, Lock, Shield, Globe, Users } from 'lucide-react';

const features = [
  {
    icon: Eye,
    title: 'Branded Portal',
    description: 'Customize your trust center with your logo, colors, and messaging to match your brand identity.',
  },
  {
    icon: FileText,
    title: 'Document Sharing',
    description: 'Share SOC 2 reports, pentest results, and certifications with NDA-gated access controls.',
  },
  {
    icon: Lock,
    title: 'Access Management',
    description: 'Control who sees what with granular permissions, NDA requirements, and approval workflows.',
  },
  {
    icon: Shield,
    title: 'Live Compliance Status',
    description: 'Show real-time compliance status across frameworks so prospects never see stale data.',
  },
  {
    icon: Globe,
    title: 'Self-Serve Access',
    description: 'Let prospects request access to security documentation without going through your sales team.',
  },
  {
    icon: Users,
    title: 'Questionnaire Automation',
    description: 'Auto-fill security questionnaires from your compliance data and reduce response time by 80%.',
  },
];

export default function TrustCenter() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-plat-50 border border-plat-200 rounded-full text-sm text-plat-700 mb-8">
            <Eye className="w-4 h-4" />
            <span>Trust Center</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-gray-900 mb-6">
            Replace security questionnaires with
            <span className="block text-plat-600">a living trust portal</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Give prospects and customers real-time access to your security posture, certifications, and compliance documentation — on your terms.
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

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-plat-600 to-plat-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif text-white mb-6">
            Close deals faster with a trust center
          </h2>
          <p className="text-xl text-plat-100 mb-10 max-w-2xl mx-auto">
            Stop losing deals to slow security reviews. Give every prospect instant access to your compliance story.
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
