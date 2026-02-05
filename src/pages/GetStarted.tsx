import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ShieldCheck, RefreshCw, BarChart3, Lock, ArrowRight } from 'lucide-react';

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Get compliant faster',
    description: 'Automate evidence collection and reduce audit prep from months to weeks.',
  },
  {
    icon: RefreshCw,
    title: 'Continuous monitoring',
    description: 'Stay compliant year-round with real-time control monitoring.',
  },
  {
    icon: BarChart3,
    title: 'See your compliance posture',
    description: 'Get a clear picture of where you stand across every framework.',
  },
  {
    icon: Lock,
    title: 'No risk to try',
    description: 'Full access to explore the platform during your evaluation.',
  },
];

const teamSizes = [
  'Just me',
  '2-10 people',
  '11-50 people',
  '51-200 people',
  '201-1000 people',
  '1000+ people',
];

const roles = [
  'Founder / CEO',
  'CTO / VP Engineering',
  'CISO / Security Lead',
  'Compliance Manager',
  'DevOps / SRE',
  'Other',
];

export default function GetStarted() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    role: '',
    teamSize: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-20 h-20 bg-plat-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <Check className="w-10 h-10 text-plat-600" />
          </div>
          <h1 className="text-3xl font-serif text-gray-900 mb-4">You're on the list!</h1>
          <p className="text-lg text-gray-600 mb-8">
            Thank you for your interest in PlatFabric. We've received your request and will be in touch within 24 hours.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-plat-600 hover:bg-plat-700 text-white font-semibold rounded-xl transition-all"
          >
            Back to Home
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Benefits */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-serif text-gray-900 mb-6">
              Request Access
            </h1>
            <p className="text-lg text-gray-600 mb-10">
              Join organizations using PlatFabric to automate compliance and build trust. Fill out the form and our team will get you set up.
            </p>

            <div className="space-y-6">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <div className="w-12 h-12 bg-plat-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-plat-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Form */}
          <div>
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <div className="space-y-5">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-plat-500 focus:ring-2 focus:ring-plat-500/20 transition-all"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-plat-500 focus:ring-2 focus:ring-plat-500/20 transition-all"
                    placeholder="john@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-plat-500 focus:ring-2 focus:ring-plat-500/20 transition-all"
                    placeholder="Acme Inc."
                  />
                </div>

                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Role *
                  </label>
                  <select
                    id="role"
                    name="role"
                    required
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-plat-500 focus:ring-2 focus:ring-plat-500/20 transition-all"
                  >
                    <option value="">Select your role</option>
                    {roles.map((role) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="teamSize" className="block text-sm font-medium text-gray-700 mb-2">
                    Team Size *
                  </label>
                  <select
                    id="teamSize"
                    name="teamSize"
                    required
                    value={formData.teamSize}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-plat-500 focus:ring-2 focus:ring-plat-500/20 transition-all"
                  >
                    <option value="">Select team size</option>
                    {teamSizes.map((size) => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-plat-600 hover:bg-plat-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-plat-600/20"
                >
                  Request Access
                </button>

                <p className="text-xs text-gray-500 text-center">
                  By submitting, you agree to our{' '}
                  <Link to="/legal/terms" className="text-plat-600 hover:text-plat-700">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link to="/legal/privacy" className="text-plat-600 hover:text-plat-700">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
