import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { CheckCircleIcon, CloudIcon, ShieldIcon, ZapIcon, UsersIcon, SupportIcon } from '../constants';

const PricingCard: React.FC<{
  plan: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
  index: number;
}> = ({ plan, price, description, features, popular, index }) => {
  const { setActiveView } = useData();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`relative bg-gray-800 border-2 ${popular ? 'border-blue-500' : 'border-gray-700'} rounded-xl p-8 flex flex-col transform transition-all duration-300 ${
        popular ? 'scale-105 shadow-2xl shadow-blue-500/20' : 'scale-100'
      } ${isHovered ? 'transform scale-105 shadow-xl' : ''}`}
      style={{
        animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {popular && (
        <div className="absolute top-0 -translate-y-1/2 w-full flex justify-center">
          <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-semibold px-4 py-2 rounded-full uppercase tracking-wide pulse-glow">
            Most Popular
          </span>
        </div>
      )}
      
      <div className="flex-1">
        <h3 className="text-2xl font-bold text-white mb-2">{plan}</h3>
        <p className="text-gray-400 mb-6">{description}</p>
        
        <div className="mb-6">
          <span className="text-5xl font-extrabold text-white">{price}</span>
          {price !== 'Custom' && <span className="text-base font-medium text-gray-400 ml-2">/mo</span>}
        </div>

        <ul className="space-y-4 text-gray-300">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start group">
              <CheckCircleIcon className="w-5 h-5 text-green-400 mr-3 shrink-0 mt-0.5 transform group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-white transition-colors">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button 
        onClick={() => setActiveView('signup')} 
        className={`mt-8 w-full font-semibold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 ${
          popular 
            ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-blue-500/25' 
            : 'bg-gray-700 hover:bg-gray-600 text-white'
        }`}
      >
        {price === 'Custom' ? 'Contact Sales' : 'Start Free Trial'}
      </button>
      
      {price !== 'Custom' && (
        <p className="text-center text-gray-500 text-sm mt-3">14-day free trial</p>
      )}
    </div>
  );
};

const FeatureComparison: React.FC = () => {
  const features = [
    {
      category: 'Cloud Providers',
      starter: '1 Provider',
      pro: 'Up to 3 Providers',
      enterprise: 'Unlimited Providers'
    },
    {
      category: 'Cost Optimization',
      starter: 'Basic Monitoring',
      pro: 'AI Recommendations',
      enterprise: 'Advanced AI + Custom Rules'
    },
    {
      category: 'Security Features',
      starter: 'Basic Alerts',
      pro: 'Anomaly Detection',
      enterprise: 'Advanced Security & Compliance'
    },
    {
      category: 'Support',
      starter: 'Email Support',
      pro: 'Priority Support',
      enterprise: '24/7 Dedicated Manager'
    },
    {
      category: 'Automation',
      starter: 'Manual Actions',
      pro: 'Automated Policies',
      enterprise: 'Custom Workflows'
    }
  ];

  return (
    <section className="py-16 bg-gray-800/30 rounded-2xl mt-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Compare Plans</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Features</th>
                <th className="text-center py-4 px-6 text-gray-300 font-semibold">Starter</th>
                <th className="text-center py-4 px-6 text-blue-400 font-semibold">Pro</th>
                <th className="text-center py-4 px-6 text-purple-400 font-semibold">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <tr 
                  key={feature.category} 
                  className="border-b border-gray-700/50 hover:bg-gray-700/20 transition-colors"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  <td className="py-4 px-6 text-gray-300 font-medium">{feature.category}</td>
                  <td className="py-4 px-6 text-center text-gray-400">{feature.starter}</td>
                  <td className="py-4 px-6 text-center text-blue-300">{feature.pro}</td>
                  <td className="py-4 px-6 text-center text-purple-300">{feature.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Can I change plans later?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately with prorated billing."
    },
    {
      question: "Is there a setup fee?",
      answer: "No, there are no setup fees for any of our plans. You only pay the monthly subscription fee."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and for Enterprise plans we also support bank transfers and purchase orders."
    },
    {
      question: "Do you offer discounts for non-profits?",
      answer: "Yes, we offer a 50% discount for registered non-profit organizations. Contact our sales team for verification."
    }
  ];

  return (
    <section className="py-16 mt-16">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-gray-800/50 border border-gray-700 rounded-lg overflow-hidden transition-all duration-300"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-700/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-white">{faq.question}</span>
                <svg 
                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-700/30 border-t border-gray-700">
                  <p className="text-gray-300">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TrustBadges: React.FC = () => {
  const badges = [
    { icon: <ShieldIcon className="w-6 h-6" />, text: 'SOC 2 Compliant' },
    { icon: <ZapIcon className="w-6 h-6" />, text: '99.9% Uptime' },
    { icon: <UsersIcon className="w-6 h-6" />, text: '10,000+ Teams' },
    { icon: <SupportIcon className="w-6 h-6" />, text: '24/7 Support' }
  ];

  return (
    <section className="py-12 border-t border-b border-gray-700/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {badges.map((badge, index) => (
            <div 
              key={badge.text}
              className="flex flex-col items-center text-center group"
              style={{
                animation: `fadeIn 0.8s ease-out ${index * 0.2}s both`
              }}
            >
              <div className="w-12 h-12 flex items-center justify-center bg-blue-500/10 rounded-lg text-blue-400 group-hover:scale-110 transition-transform duration-300">
                {badge.icon}
              </div>
              <span className="mt-3 text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                {badge.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingPage: React.FC = () => {
  const { setActiveView } = useData();
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      plan: "Starter",
      price: isAnnual ? "$24" : "$29",
      description: "Perfect for small teams and startups getting started with cloud management.",
      features: [
        "1 Cloud Provider",
        "Core Dashboard Access",
        "Basic Cost Monitoring",
        "Email Support",
        "7-day Data Retention",
        "Community Access"
      ]
    },
    {
      plan: "Pro",
      price: isAnnual ? "$83" : "$99",
      description: "Advanced features for growing businesses with multiple cloud providers.",
      features: [
        "Up to 3 Cloud Providers",
        "AI Cost Optimization",
        "Automated Policy Engine",
        "Security Anomaly Detection",
        "Priority Email & Chat Support",
        "30-day Data Retention",
        "Custom Alerts"
      ],
      popular: true
    },
    {
      plan: "Enterprise",
      price: "Custom",
      description: "Full-featured platform for large organizations with complex requirements.",
      features: [
        "Unlimited Cloud Providers",
        "Advanced Security & Compliance",
        "Custom Integrations & API",
        "Dedicated Account Manager",
        "24/7/365 Premium Support",
        "Unlimited Data Retention",
        "SLA Guarantee",
        "On-premise Deployment Options"
      ]
    }
  ];

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes pulseGlow {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
          }
          50% { 
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.6);
          }
        }
        
        .pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }
      `}</style>

      {/* Header */}
      <header className="container mx-auto px-6 py-6 flex justify-between items-center">
        <button 
          onClick={() => setActiveView('landing')} 
          className="flex items-center group"
        >
          <CloudIcon className="h-8 w-8 text-blue-500 group-hover:scale-110 transition-transform" />
          <h1 className="text-xl font-bold ml-2 group-hover:text-blue-400 transition-colors">Nimbus</h1>
        </button>
        <nav className="flex items-center space-x-4">
          <button 
            onClick={() => setActiveView('landing')} 
            className="text-gray-300 hover:text-white px-3 py-2 transition-colors"
          >
            Features
          </button>
          <button 
            onClick={() => setActiveView('login')} 
            className="text-gray-300 hover:text-white px-3 py-2 transition-colors"
          >
            Log In
          </button>
          <button 
            onClick={() => setActiveView('signup')} 
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Sign Up Free
          </button>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Simple, Transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Pricing</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            Start for free, then scale up as you grow. No hidden fees, cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-gray-800 rounded-lg p-1 mb-8">
            <button
              className={`px-6 py-3 rounded-md transition-all duration-300 ${
                !isAnnual 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-gray-300 hover:text-white'
              }`}
              onClick={() => setIsAnnual(false)}
            >
              Monthly
            </button>
            <button
              className={`px-6 py-3 rounded-md transition-all duration-300 ${
                isAnnual 
                  ? 'bg-green-600 text-white shadow-lg' 
                  : 'text-gray-300 hover:text-white'
              }`}
              onClick={() => setIsAnnual(true)}
            >
              Annual <span className="text-green-300 text-sm ml-1">(Save 20%)</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.plan}
              plan={plan.plan}
              price={plan.price}
              description={plan.description}
              features={plan.features}
              popular={plan.popular}
              index={index}
            />
          ))}
        </div>

        {/* Trust Badges */}
        <TrustBadges />

        {/* Feature Comparison */}
        <FeatureComparison />

        {/* FAQ Section */}
        <FAQSection />

        {/* Bottom CTA */}
        <section className="text-center py-16">
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Optimize Your Cloud Costs?
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of teams that save an average of 30% on their cloud bills with Nimbus.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setActiveView('signup')}
                className="bg-white hover:bg-gray-200 text-gray-900 font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105"
              >
                Start Free Trial
              </button>
              <button 
                onClick={() => setActiveView('landing')}
                className="border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300"
              >
                Schedule Demo
              </button>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              No credit card required • 14-day free trial • Setup in 5 minutes
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PricingPage;