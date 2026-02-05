import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';

const footerLinks = {
  product: [
    { name: 'Features', path: '/features' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Get Started', path: '/get-started' },
  ],
  solutions: [
    { name: 'Trust Center', path: '/solutions/trust-center' },
    { name: 'Compliance Automation', path: '/solutions/compliance-automation' },
    { name: 'Vendor Risk', path: '/solutions/vendor-risk' },
  ],
  company: [
    { name: 'About', path: '/about' },
  ],
  legal: [
    { name: 'Terms of Service', path: '/legal/terms' },
    { name: 'Privacy Policy', path: '/legal/privacy' },
    { name: 'Cookie Policy', path: '/legal/cookies' },
  ],
};

export default function Footer() {
  const navigate = useNavigate();

  const handleLinkClick = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 text-sm text-gray-500 max-w-xs">
              Automated trust infrastructure and compliance for modern organizations.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => handleLinkClick(link.path)}
                    className="text-sm text-gray-500 hover:text-plat-600 transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Solutions</h3>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => handleLinkClick(link.path)}
                    className="text-sm text-gray-500 hover:text-plat-600 transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => handleLinkClick(link.path)}
                    className="text-sm text-gray-500 hover:text-plat-600 transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => handleLinkClick(link.path)}
                    className="text-sm text-gray-500 hover:text-plat-600 transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="py-8 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Contact Us</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href="mailto:contact@platfabric.com"
              className="flex items-center gap-3 text-sm text-gray-500 hover:text-plat-600 transition-colors"
            >
              <Mail className="w-4 h-4" />
              contact@platfabric.com
            </a>
            <a
              href="tel:+17163494295"
              className="flex items-center gap-3 text-sm text-gray-500 hover:text-plat-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              +1 (716) 349-4295
            </a>
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              51 Bennett Road, Windsor, NY 13865
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 text-center">
            &copy; {new Date().getFullYear()} PlatFabric LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
