import { Link } from 'react-router-dom';
import { ArrowRight, Target, Lightbulb, Heart, Rocket } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Trust First',
    description: 'We believe trust is the foundation of every business relationship. Everything we build helps organizations prove theirs.',
  },
  {
    icon: Lightbulb,
    title: 'Automate the Tedious',
    description: 'Compliance shouldn\'t require spreadsheets and manual checks. We automate the boring so teams can focus on building.',
  },
  {
    icon: Heart,
    title: 'Customer Obsessed',
    description: 'Every feature starts with understanding the real compliance challenges our customers face every day.',
  },
  {
    icon: Rocket,
    title: 'Continuous Improvement',
    description: 'Just like the compliance programs we support, we believe in continuous monitoring and iteration.',
  },
];

const milestones = [
  { year: '2021', title: 'Founded', description: 'Started with a mission to make compliance accessible for all organizations.' },
  { year: '2022', title: 'First 500 customers', description: 'Helped 500 companies achieve their first SOC 2 certification.' },
  { year: '2023', title: '12+ Frameworks', description: 'Expanded support to cover all major compliance frameworks.' },
  { year: '2024', title: '3,200+ controls monitored', description: 'Reached comprehensive coverage across cloud, identity, and code.' },
];

export default function About() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-gray-900 mb-6">
            We believe compliance should
            <span className="block text-plat-600">accelerate, not slow you down</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            PlatFabric was built to give organizations of all sizes the tools to prove trust and maintain compliance without the overhead.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-plat-600 to-plat-800 rounded-3xl p-8 sm:p-12 md:p-16">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-serif text-white mb-6">Our Mission</h2>
              <p className="text-xl text-plat-100 leading-relaxed">
                Compliance is broken. Organizations spend thousands of hours manually collecting evidence, filling out questionnaires, and preparing for audits. We're fixing that by building infrastructure that automates trust — so companies can focus on what they do best.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  PlatFabric started when our founders experienced the pain of compliance firsthand — spending months preparing for a SOC 2 audit with nothing but spreadsheets and email threads.
                </p>
                <p>
                  They realized that while large enterprises had dedicated GRC teams and expensive tools, growing companies were left to navigate complex frameworks on their own.
                </p>
                <p>
                  We set out to build a platform that weaves trust into the fabric of every organization — making it possible for any team to achieve and maintain compliance with the automation and guidance they need.
                </p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-3xl p-8">
              <div className="space-y-6">
                {milestones.map((milestone, index) => (
                  <div key={milestone.year} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-plat-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-plat-600">{milestone.year}</span>
                      </div>
                      {index < milestones.length - 1 && (
                        <div className="w-px h-full bg-plat-200 my-2"></div>
                      )}
                    </div>
                    <div className="pb-6">
                      <h3 className="font-semibold text-gray-900">{milestone.title}</h3>
                      <p className="text-sm text-gray-500">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif text-gray-900 mb-4">What We Stand For</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our values guide everything we do, from product decisions to how we support our customers.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-white rounded-2xl p-8 border border-gray-100">
                <div className="w-12 h-12 bg-plat-50 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-6 h-6 text-plat-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Headquarters</h3>
              <p className="text-gray-600">
                51 Bennett Road<br />
                Windsor, NY 13865<br />
                United States
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact</h3>
              <p className="text-gray-600">
                <a href="mailto:contact@platfabric.com" className="text-plat-600 hover:text-plat-700">
                  contact@platfabric.com
                </a>
                <br />
                +1 (716) 349-4295
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-plat-600 to-plat-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif text-white mb-6">
            Join us in redefining compliance
          </h2>
          <p className="text-xl text-plat-100 mb-10 max-w-2xl mx-auto">
            Whether you're pursuing your first certification or managing compliance across frameworks, we're here to help you build trust.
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
