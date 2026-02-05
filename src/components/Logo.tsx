import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <svg className="w-9 h-9" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="28" height="28" rx="6" fill="url(#logoGrad)"/>
        <path d="M8 10h16v2H8zM8 15h12v2H8zM8 20h14v2H8z" fill="white" opacity="0.9"/>
        <circle cx="24" cy="22" r="4" fill="#10b981"/>
        <path d="M22.5 22l1 1 2-2" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
      <span className="text-xl font-semibold text-gray-900">
        Plat<span className="text-plat-600">Fabric</span>
      </span>
    </Link>
  );
}
