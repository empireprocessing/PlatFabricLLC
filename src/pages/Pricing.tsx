import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Zap, Server, Headphones, Shield, Users, Clock, Database, ChevronDown, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const [currency, setCurrency] = useState<'USD' | 'EUR'>('USD');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const symbol = currency === 'USD' ? '$' : '€';

  const plans = [
    {
      name: 'Starter',
      price: '29.90',
      description: 'For startups beginning their compliance journey',
      features: [
        '1 compliance framework',
        'Up to 50 controls',
        'Basic evidence collection',
        'Policy templates',
        '30-day data retention',
        '2 team members',
        'Community support'
      ],
      cta: 'Start Free Trial',
      popular: false,
    },
    {
      name: 'Growth',
      price: '49.90',
      description: 'For teams scaling their compliance program',
      features: [
        'Up to 3 frameworks',
        'Up to 200 controls',
        'Automated evidence collection',
        'Trust Center portal',
        '1-year data retention',
        '10 team members',
        'Priority support',
        'Vendor risk management'
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Business',
      price: '89.90',
      description: 'Enterprise-grade for compliance-critical organizations',
      features: [
        'Unlimited frameworks',
        'Unlimited controls',
        'Full automation engine',
        'Custom Trust Center',
        'Unlimited data retention',
        'Unlimited team members',
        'Dedicated success manager',
        'Custom integrations',
        'SLA guarantee'
      ],
      cta: 'Contact Sales',
      popular: false,
    }
  ];

  const addons = [
    { name: 'API Access', price: '19.90', description: 'Programmatic access to compliance data and reports', icon: Database },
    { name: 'Custom Reports', price: '34.90', description: 'Build and automate custom compliance reports', icon: Zap },
    { name: 'Dedicated Instance', price: '39.90', description: 'Isolated infrastructure for your compliance data', icon: Server },
    { name: 'Priority Support', price: '44.90', description: '24/7 support with 1-hour response guarantee', icon: Headphones },
    { name: 'Advanced Security', price: '59.90', description: 'SSO, audit logs, and advanced access controls', icon: Shield },
    { name: '10 Extra Seats', price: '69.90', description: 'Add more team members to your workspace', icon: Users },
    { name: '5-Year Retention', price: '79.90', description: 'Extended evidence retention for deep audit trails', icon: Clock }
  ];

  const faqs = [
    { q: 'Can I change plans later?', a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.' },
    { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, ACH transfers, and wire transfers for annual contracts.' },
    { q: 'Is there a long-term contract?', a: 'No, all plans are month-to-month with no long-term commitment required. Cancel anytime with no penalties.' },
    { q: 'Do you offer discounts?', a: 'Yes, we offer special pricing for annual subscriptions and qualified nonprofits. Contact our sales team for details.' },
    { q: 'Which frameworks are supported?', a: 'We support SOC 2, ISO 27001, HIPAA, GDPR, PCI DSS, NIST 800-53, NIST CSF, CMMC, FedRAMP, CIS Controls, CCPA, and more. New frameworks are added regularly.' }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF9] pt-24 overflow-hidden">
      {/* Decorative background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-plat-200/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-weave-200/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-t from-plat-100/40 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-plat-100 rounded-full text-plat-700 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-plat-500 rounded-full animate-pulse" />
                No credit card required
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif text-gray-900 leading-[0.95] tracking-tight mb-6">
                Invest in
                <span className="block text-plat-600 italic">trust</span>
              </h1>
              <p className="text-xl text-gray-500 max-w-md leading-relaxed">
                Start with a 14-day free trial. Scale when you're ready. Cancel anytime.
              </p>
            </div>

            {/* Currency Toggle */}
            <div className="flex lg:justify-end">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-plat-400 to-weave-400 rounded-2xl opacity-20 blur" />
                <div className="relative flex items-center bg-white rounded-xl p-1 shadow-lg shadow-gray-900/5 border border-gray-100">
                  <button
                    onClick={() => setCurrency('USD')}
                    className={`relative px-8 py-3 rounded-lg font-medium text-sm transition-all duration-300 ${
                      currency === 'USD'
                        ? 'bg-gray-900 text-white shadow-md'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    <span className="relative z-10">USD ($)</span>
                  </button>
                  <button
                    onClick={() => setCurrency('EUR')}
                    className={`relative px-8 py-3 rounded-lg font-medium text-sm transition-all duration-300 ${
                      currency === 'EUR'
                        ? 'bg-gray-900 text-white shadow-md'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    <span className="relative z-10">EUR (€)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-plat-200 to-transparent hidden lg:block" />

            <div className="grid lg:grid-cols-3 gap-6 lg:gap-4">
              {plans.map((plan, index) => (
                <div
                  key={plan.name}
                  className={`relative group ${index === 1 ? 'lg:-mt-8 lg:mb-8 z-10' : ''}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {plan.popular && (
                    <div className="absolute -inset-1 bg-gradient-to-b from-plat-400 via-plat-500 to-plat-600 rounded-[28px] opacity-30 blur-lg group-hover:opacity-40 transition-opacity" />
                  )}

                  <div
                    className={`relative h-full rounded-3xl p-8 transition-all duration-500 ${
                      plan.popular
                        ? 'bg-gradient-to-b from-plat-600 via-plat-700 to-plat-800 shadow-2xl shadow-plat-900/30'
                        : 'bg-white border border-gray-200/80 hover:border-gray-300 hover:shadow-xl hover:shadow-gray-900/5'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-plat-300 to-transparent" />
                    )}

                    {plan.popular && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-plat-100 text-xs font-semibold mb-6 border border-white/20">
                        <Zap className="w-3 h-3" />
                        Most Popular
                      </div>
                    )}

                    <h3 className={`text-sm font-semibold tracking-wide uppercase mb-4 ${
                      plan.popular ? 'text-plat-200' : 'text-gray-400'
                    }`}>
                      {plan.name}
                    </h3>

                    <div className="mb-2">
                      <span className={`text-5xl lg:text-6xl font-serif tracking-tight ${
                        plan.popular ? 'text-white' : 'text-gray-900'
                      }`}>
                        {symbol}{plan.price}
                      </span>
                    </div>
                    <p className={`text-sm mb-8 ${plan.popular ? 'text-plat-200' : 'text-gray-400'}`}>
                      per month
                    </p>

                    <p className={`text-sm leading-relaxed mb-8 ${
                      plan.popular ? 'text-plat-100' : 'text-gray-500'
                    }`}>
                      {plan.description}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                            plan.popular
                              ? 'bg-white/10'
                              : 'bg-plat-50'
                          }`}>
                            <Check className={`w-3 h-3 ${
                              plan.popular ? 'text-plat-300' : 'text-plat-600'
                            }`} />
                          </div>
                          <span className={`text-sm ${
                            plan.popular ? 'text-plat-100' : 'text-gray-600'
                          }`}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to="/get-started"
                      className={`group/btn flex items-center justify-center gap-2 w-full py-4 px-6 rounded-xl font-semibold text-sm transition-all duration-300 ${
                        plan.popular
                          ? 'bg-white text-plat-700 hover:bg-plat-50 shadow-lg shadow-plat-900/20'
                          : 'bg-gray-900 text-white hover:bg-gray-800'
                      }`}
                    >
                      {plan.cta}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div>
              <h2 className="text-4xl lg:text-5xl font-serif text-gray-900 tracking-tight mb-4">
                Power-up<br />
                <span className="text-plat-600">add-ons</span>
              </h2>
              <p className="text-gray-500 max-w-md">
                Enhance your plan with modular features tailored to your compliance needs
              </p>
            </div>
            <div className="text-sm text-gray-400 lg:text-right">
              All add-ons billed monthly<br />
              Cancel anytime
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {addons.map((addon) => (
              <div
                key={addon.name}
                className="group relative bg-white rounded-2xl p-6 border border-gray-100 hover:border-plat-200 transition-all duration-300 hover:shadow-lg hover:shadow-plat-900/5"
              >
                <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-plat-400 to-weave-400 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div className="flex items-start justify-between mb-6">
                  <div className="w-11 h-11 bg-gradient-to-br from-plat-50 to-plat-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <addon.icon className="w-5 h-5 text-plat-600" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-serif text-gray-900">
                      {symbol}{addon.price}
                    </div>
                    <div className="text-xs text-gray-400">/month</div>
                  </div>
                </div>

                <h3 className="font-semibold text-gray-900 mb-2">{addon.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{addon.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gray-900 mb-4">
              Questions<span className="text-plat-500">?</span>
            </h2>
            <p className="text-gray-500">Everything you need to know about our pricing</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="group"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className={`w-full text-left p-6 rounded-2xl transition-all duration-300 ${
                    openFaq === index
                      ? 'bg-plat-600 shadow-lg shadow-plat-600/20'
                      : 'bg-white hover:bg-gray-50 border border-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className={`font-semibold transition-colors ${
                      openFaq === index ? 'text-white' : 'text-gray-900'
                    }`}>
                      {faq.q}
                    </h3>
                    <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-all duration-300 ${
                      openFaq === index
                        ? 'text-plat-200 rotate-180'
                        : 'text-gray-400'
                    }`} />
                  </div>
                  <div className={`grid transition-all duration-300 ${
                    openFaq === index ? 'grid-rows-[1fr] mt-4' : 'grid-rows-[0fr]'
                  }`}>
                    <div className="overflow-hidden">
                      <p className={`text-sm leading-relaxed ${
                        openFaq === index ? 'text-plat-100' : 'text-gray-600'
                      }`}>
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4">Still have questions?</p>
            <a
              href="mailto:contact@platfabric.com"
              className="inline-flex items-center gap-2 text-plat-600 font-semibold hover:text-plat-700 transition-colors"
            >
              Get in touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
