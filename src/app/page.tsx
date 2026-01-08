'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    {
      icon: '🤖',
      title: 'Multiple AI Models',
      description: 'Access 12+ premium AI tools including Claude, Gemini, ChatGPT, and more',
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Instant access to all AI tools without switching between platforms',
    },
    {
      icon: '💰',
      title: 'Free Forever',
      description: 'Start free with 8 AI tools. Upgrade anytime for advanced features',
    },
    {
      icon: '🔒',
      title: 'Secure & Private',
      description: 'Your data is encrypted and secure. We never share your information',
    },
    {
      icon: '🎨',
      title: 'Beautiful UI',
      description: 'Intuitive interface designed for seamless user experience',
    },
    {
      icon: '📈',
      title: 'Analytics',
      description: 'Track your AI usage and get insights on your activities',
    },
  ];

  const testimonials = [
    {
      name: 'Alex Johnson',
      role: 'Content Creator',
      text: 'AI Hub saved me hours every week. Having all my AI tools in one place is a game-changer!',
      avatar: '👨‍💼',
    },
    {
      name: 'Sarah Chen',
      role: 'Developer',
      text: 'The simplicity and power combined make this the best AI platform I\'ve used.',
      avatar: '👩‍💻',
    },
    {
      name: 'Mike Rodriguez',
      role: 'Entrepreneur',
      text: 'Incredibly useful for my business. The free tier is generous and the pricing is fair.',
      avatar: '👨‍🔬',
    },
  ];

  const pricingTiers = [
    { name: 'FREE', tools: 8, price: '$0', color: 'from-blue-500 to-blue-700' },
    { name: 'PRO', tools: 11, price: '$9.99', color: 'from-purple-500 to-purple-700', popular: true },
    { name: 'PREMIUM', tools: 12, price: '$29.99', color: 'from-pink-500 to-pink-700' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent hover:from-blue-300 hover:to-purple-400 transition-all duration-300">
            AI Hub
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            <Link href="#features" className="text-slate-300 hover:text-blue-400 transition-colors duration-300 font-medium">
              Features
            </Link>
            <Link href="#pricing" className="text-slate-300 hover:text-blue-400 transition-colors duration-300 font-medium">
              Pricing
            </Link>
            <Link href="#testimonials" className="text-slate-300 hover:text-blue-400 transition-colors duration-300 font-medium">
              Testimonials
            </Link>
            <Link
              href="/auth/login"
              className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-all duration-300"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-2xl"
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700 p-4 animate-fade-in">
            <Link href="#features" className="block py-2 text-slate-300 hover:text-blue-400 transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="block py-2 text-slate-300 hover:text-blue-400 transition-colors">
              Pricing
            </Link>
            <Link href="#testimonials" className="block py-2 text-slate-300 hover:text-blue-400 transition-colors">
              Testimonials
            </Link>
            <Link href="/auth/login" className="block py-2 text-slate-300 hover:text-blue-400 transition-colors">
              Sign In
            </Link>
            <Link href="/auth/signup" className="block py-2 text-blue-400 font-bold">
              Get Started
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 md:py-32">
        <div className="text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-block mb-6 animate-bounce-slow">
            <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/50 rounded-full text-blue-400 text-sm font-bold">
              🚀 Introducing AI Hub - All Your AI Tools in One Place
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-up">
            Access <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">12+ Premium AI Tools</span> in One Platform
          </h1>

          {/* Subheading */}
          <p className="text-xl text-slate-400 mb-8 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Start free with 8 AI tools. No credit card required. Upgrade anytime to access all premium AI models including Claude, Gemini, ChatGPT, and more.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Link
              href="/auth/signup"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl"
            >
              Start Free
            </Link>
            <Link
              href="/auth/login"
              className="px-8 py-4 border-2 border-slate-600 text-white font-bold rounded-lg hover:border-blue-500 hover:bg-slate-800 transition-all duration-300 transform hover:scale-105"
            >
              Sign In
            </Link>
          </div>

          {/* Hero Image/Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur-sm hover:border-blue-500 transition-all duration-300 transform hover:scale-105">
              <div className="text-3xl font-bold text-blue-400">12+</div>
              <div className="text-sm text-slate-400">AI Tools</div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur-sm hover:border-purple-500 transition-all duration-300 transform hover:scale-105">
              <div className="text-3xl font-bold text-purple-400">Free</div>
              <div className="text-sm text-slate-400">To Start</div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur-sm hover:border-pink-500 transition-all duration-300 transform hover:scale-105">
              <div className="text-3xl font-bold text-pink-400">100%</div>
              <div className="text-sm text-slate-400">Secure</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose AI Hub?</h2>
          <p className="text-xl text-slate-400">Everything you need to leverage AI, all in one place</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm hover:border-blue-500 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Simple Pricing</h2>
          <p className="text-xl text-slate-400">Choose the plan that's right for you</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier, idx) => (
            <div
              key={idx}
              className={`rounded-2xl overflow-hidden backdrop-blur-sm border-2 transition-all duration-300 transform hover:scale-105 animate-fade-in-up ${
                tier.popular
                  ? `bg-gradient-to-br ${tier.color} border-transparent shadow-2xl`
                  : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'
              }`}
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              {tier.popular && (
                <div className="bg-black/30 text-center py-2 text-sm font-bold text-yellow-400">
                  ⭐ MOST POPULAR
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <div className="mb-4">
                  <span className="text-5xl font-bold">{tier.price}</span>
                  <span className="text-slate-400 ml-2">/month</span>
                </div>
                <p className="text-sm text-slate-300 mb-6">
                  Access to <span className="font-bold">{tier.tools}</span> AI Tools
                </p>

                <Link
                  href="/auth/signup"
                  className={`block text-center py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 ${
                    tier.popular
                      ? 'bg-white text-slate-900 hover:bg-slate-100'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  Get Started
                </Link>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <span>✓</span>
                    <span>{tier.tools} AI Tools</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>✓</span>
                    <span>Regular Updates</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>✓</span>
                    <span>Email Support</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Users Say</h2>
          <p className="text-xl text-slate-400">Join thousands of happy users</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm hover:border-blue-500 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="text-5xl mb-4">{testimonial.avatar}</div>
              <p className="text-slate-300 mb-4 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-bold">{testimonial.name}</p>
                <p className="text-sm text-slate-400">{testimonial.role}</p>
              </div>
              <div className="mt-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">⭐</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 md:p-16 text-center animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already using AI Hub to boost their productivity
          </p>
          <Link
            href="/auth/signup"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-slate-100 transition-all duration-300 transform hover:scale-105"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 mt-20 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4">AI Hub</h3>
              <p className="text-slate-400">Access all your favorite AI tools in one place</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="#features" className="hover:text-blue-400 transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-blue-400 transition-colors">API</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="#" className="hover:text-blue-400 transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-blue-400 transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-blue-400 transition-colors">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="#" className="hover:text-blue-400 transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-blue-400 transition-colors">Terms</Link></li>
                <li><Link href="#" className="hover:text-blue-400 transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
            <p>&copy; 2026 AI Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
