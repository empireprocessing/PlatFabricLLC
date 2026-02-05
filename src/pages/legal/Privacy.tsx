export default function Privacy() {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-serif text-gray-900 mb-4">Privacy Policy</h1>
        <p className="text-gray-500 mb-12">Last updated: February 2024</p>

        <div className="prose prose-gray max-w-none">
          <section className="mb-10">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-gray-600 mb-4">
              PlatFabric LLC ("we," "us," or "our") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">2. Information We Collect</h2>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Personal Information</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
              <li>Name and contact information (email, phone number)</li>
              <li>Billing information and payment details</li>
              <li>Company name and job title</li>
              <li>Account credentials</li>
            </ul>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Usage Data</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
              <li>Log data (IP address, browser type, pages visited)</li>
              <li>Device information</li>
              <li>Analytics data on how you use our services</li>
              <li>Compliance and audit data you create or upload</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-600 mb-4">We use your information to:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
              <li>Provide, maintain, and improve our services</li>
              <li>Process transactions and send related information</li>
              <li>Send promotional communications (with your consent)</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Monitor and analyze trends, usage, and activities</li>
              <li>Detect, investigate, and prevent fraudulent activities</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">4. Data Sharing</h2>
            <p className="text-gray-600 mb-4">We may share your information with:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
              <li>Service providers who assist in our operations</li>
              <li>Business partners with your consent</li>
              <li>Law enforcement when required by law</li>
              <li>Other parties in connection with a merger or acquisition</li>
            </ul>
            <p className="text-gray-600 mb-4">
              We do not sell your personal information to third parties.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">5. Data Security</h2>
            <p className="text-gray-600 mb-4">
              We implement appropriate technical and organizational measures to protect your personal data, including encryption at rest and in transit, access controls, and regular security assessments. We maintain SOC 2 Type II certification for our own infrastructure. However, no method of transmission over the Internet is 100% secure.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">6. Data Retention</h2>
            <p className="text-gray-600 mb-4">
              We retain your personal data for as long as necessary to fulfill the purposes for which it was collected, comply with legal obligations, resolve disputes, and enforce our agreements. Compliance data retention follows your plan's retention policy.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">7. Your Rights (GDPR)</h2>
            <p className="text-gray-600 mb-4">If you are located in the European Economic Area, you have the right to:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
              <li>Access your personal data</li>
              <li>Rectify inaccurate personal data</li>
              <li>Request erasure of your personal data</li>
              <li>Object to processing of your personal data</li>
              <li>Request restriction of processing</li>
              <li>Data portability</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">8. California Privacy Rights (CCPA)</h2>
            <p className="text-gray-600 mb-4">
              California residents have additional rights under the California Consumer Privacy Act, including the right to know what personal information we collect and how it is used, the right to request deletion, and the right to opt-out of the sale of personal information.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">9. Children's Privacy</h2>
            <p className="text-gray-600 mb-4">
              Our services are not intended for children under 16 years of age. We do not knowingly collect personal information from children under 16.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">10. Contact Us</h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <p className="text-gray-600">
              PlatFabric LLC<br />
              51 Bennett Road<br />
              Windsor, NY 13865<br />
              Email: contact@platfabric.com<br />
              Phone: +1 (716) 349-4295
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
