import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { CloudIcon, ZapIcon, ShieldIcon, DollarSignIcon, CheckCircleIcon, PlayIcon, LockClosedIcon, ChartBarIcon } from '../constants';

// --- Reusable Components for the New Design ---

const FeatureCard: React.FC<{ 
  icon: React.ReactNode; 
  title: string; 
  children: React.ReactNode;
  index: number;
}> = ({ icon, title, children, index }) => (
  <div 
    className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50 transform transition-all duration-300 hover:scale-105 hover:bg-gray-800 hover:shadow-2xl hover:shadow-blue-500/10"
    style={{
      animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
    }}
  >
    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white mx-auto shadow-lg">
      {icon}
    </div>
    <h3 className="mt-6 text-lg font-semibold text-white">{title}</h3>
    <p className="mt-2 text-sm text-gray-400">{children}</p>
  </div>
);

const TestimonialCard: React.FC<{ 
  quote: string; 
  name: string; 
  title: string; 
  avatar: string;
  index: number;
}> = ({ quote, name, title, avatar, index }) => (
  <div 
    className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 group"
    style={{
      animation: `fadeInUp 0.6s ease-out ${index * 0.1 + 0.3}s both`
    }}
  >
    <div className="flex items-start mb-4">
      <div className="flex text-yellow-400">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
        ))}
      </div>
    </div>
    <p className="text-gray-300 italic">"{quote}"</p>
    <div className="mt-4 flex items-center">
      <img className="w-12 h-12 rounded-full object-cover border-2 border-gray-600 group-hover:border-blue-500 transition-colors" src={avatar} alt={name} />
      <div className="ml-4">
        <p className="font-semibold text-white">{name}</p>
        <p className="text-sm text-gray-400">{title}</p>
      </div>
    </div>
  </div>
);

const FaqItem: React.FC<{ 
  q: string; 
  a: string;
  index: number;
}> = ({ q, a, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="bg-gray-800/50 border border-gray-700/50 p-4 rounded-lg transition-all duration-300 hover:border-blue-500/50 cursor-pointer"
      style={{
        animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
      }}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="font-semibold text-white flex justify-between items-center">
        {q}
        <span className={`text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </span>
      </div>
      <div className={`text-gray-400 mt-3 pt-3 border-t border-gray-700/50 transition-all duration-300 ${
        isOpen ? 'block opacity-100' : 'hidden opacity-0'
      }`}>
        {a}
      </div>
    </div>
  );
};

const TrustedBySection: React.FC = () => (
  <section className="py-16 bg-gray-900/50">
    <div className="container mx-auto px-6 text-center">
      <p className="text-gray-400 text-sm uppercase tracking-wider mb-8">Trusted by teams at</p>
      <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
        {['TechCorp', 'InnovateIO', 'CloudSystems', 'DataFlow', 'SecureNet'].map((company, index) => (
          <div 
            key={company}
            className="text-xl font-bold text-gray-300 hover:text-white transition-colors duration-300"
            style={{
              animation: `fadeIn 0.8s ease-out ${index * 0.2}s both`
            }}
          >
            {company}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const StatsSection: React.FC = () => {
  const [counters, setCounters] = useState([0, 0, 0, 0]);
  const targetValues = [40, 99.9, 5, 10000];

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepValue = targetValues.map(value => value / steps);
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setCounters(prev => prev.map((current, index) => {
        if (currentStep <= steps) {
          return Math.min(current + stepValue[index], targetValues[index]);
        }
        return current;
      }));

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    { number: `${counters[0].toFixed(0)}%`, label: 'Average Cost Reduction' },
    { number: `${counters[1].toFixed(1)}%`, label: 'Uptime Guarantee' },
    { number: `${counters[2].toFixed(0)}min`, label: 'Setup Time' },
    { number: `${Math.floor(counters[3]).toLocaleString()}+`, label: 'Resources Managed' }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center p-6 bg-gray-800/30 rounded-xl border border-gray-700/30 hover:border-blue-500/50 transition-all duration-300"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                {stat.number}
              </div>
              <div className="text-gray-400 mt-2 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// How It Works Step Component
const HowItWorksStep: React.FC<{
  step: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}> = ({ step, title, description, icon, index }) => (
  <div 
    className="flex flex-col items-center text-center p-6 group"
    style={{
      animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`
    }}
  >
    <div className="relative mb-6">
      <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 rounded-full text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
        {step}
      </div>
    </div>
    <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{description}</p>
  </div>
);

// Enhanced Testimonials Section Component
const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      quote: "Nimbus saved us over 25% on our monthly AWS bill within the first month. The AI recommendations are spot on and the dashboard is incredibly intuitive.",
      name: "Sarah Johnson",
      title: "Head of Engineering, TechCorp",
      avatar: "https://i.pravatar.cc/150?img=1",
      rating: 5
    },
    {
      quote: "Managing our multi-cloud environment was a headache. Nimbus brought everything under one roof with real-time visibility. It's a complete game-changer.",
      name: "Mike Chen",
      title: "Lead DevOps Engineer, InnovateIO",
      avatar: "https://i.pravatar.cc/150?img=2",
      rating: 5
    },
    {
      quote: "The security features alone are worth it. Real-time alerts and automated compliance checks have significantly improved our security posture.",
      name: "Emily Rodriguez",
      title: "CISO, SecureBank",
      avatar: "https://i.pravatar.cc/150?img=3",
      rating: 5
    },
    {
      quote: "Setup took less than 15 minutes and we were already seeing optimization opportunities. The ROI was immediate and substantial.",
      name: "David Kim",
      title: "Cloud Architect, DataFlow Inc",
      avatar: "https://i.pravatar.cc/150?img=4",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gray-900/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Trusted by Cloud Teams Worldwide
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Join thousands of companies that have transformed their cloud management with Nimbus
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} index={index} />
          ))}
        </div>

        {/* Additional Trust Indicators */}
        <div className="text-center">
          <div className="inline-flex items-center gap-4 text-gray-400 text-sm">
            <CheckCircleIcon className="w-5 h-5 text-green-500" />
            <span>Rated 4.9/5 by 1,000+ cloud engineers</span>
            <span className="text-gray-600">•</span>
            <span>99% customer satisfaction</span>
            <span className="text-gray-600">•</span>
            <span>24/7 expert support</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// Enhanced How It Works Section Component
const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: 1,
      title: "Connect Your Cloud",
      description: "Securely connect your AWS, Azure, or GCP accounts in minutes. Our guided setup ensures proper IAM roles and permissions for read-only access.",
      icon: <LockClosedIcon className="w-8 h-8" />
    },
    {
      step: 2,
      title: "Discover & Analyze",
      description: "Our AI engine immediately scans your infrastructure, identifying cost savings, security risks, and performance optimization opportunities.",
      icon: <ChartBarIcon className="w-8 h-8" />
    },
    {
      step: 3,
      title: "Optimize Resources",
      description: "Apply one-click optimizations, resize underutilized instances, and automate resource management based on intelligent recommendations.",
      icon: <ZapIcon className="w-8 h-8" />
    },
    {
      step: 4,
      title: "Automate & Scale",
      description: "Set up automated policies for scaling, backups, and security. Monitor everything in real-time with custom alerts and dashboards.",
      icon: <CloudIcon className="w-8 h-8" />
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-b from-gray-900 to-gray-900/80">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            How Nimbus Works
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get started in minutes and start saving on your cloud costs immediately
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <HowItWorksStep key={step.step} {...step} index={index} />
          ))}
        </div>

        {/* Visual Timeline for Desktop */}
        <div className="hidden lg:block relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 transform -translate-y-1/2"></div>
          <div className="relative flex justify-between">
            {steps.map((step, index) => (
              <div key={step.step} className="flex flex-col items-center">
                <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900"></div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Card */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to See It in Action?
            </h3>
            <p className="text-gray-400 mb-6">
              Watch a personalized demo showing how Nimbus can optimize your specific cloud environment
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Start Free Trial
              </button>
              <button className="border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-bold py-3 px-8 rounded-lg transition-all duration-300">
                <div className="flex items-center gap-2">
                  <PlayIcon className="w-5 h-5" />
                  Watch Demo Video
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const DemoModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden animate-scaleIn">
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <h3 className="text-xl font-bold text-white">Live Dashboard Demo</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6">
          <div className="bg-gray-900 rounded-lg p-4">
            <div className="h-6 bg-gray-700 rounded-t-lg flex items-center px-3 space-x-1.5 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-blue-500/10 p-4 rounded-lg border border-blue-500/20">
                  <div className="text-blue-400 text-sm">Current Cost</div>
                  <div className="text-white text-2xl font-bold">$2,847/mo</div>
                </div>
                <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/20">
                  <div className="text-green-400 text-sm">Potential Savings</div>
                  <div className="text-white text-2xl font-bold">$1,138/mo</div>
                </div>
              </div>
              <div className="bg-gray-700/30 p-4 rounded-lg">
                <div className="text-white font-semibold mb-2">Top Recommendations</div>
                <ul className="text-gray-300 text-sm space-y-2">
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 text-green-500 mr-2" />
                    Resize underutilized EC2 instances
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 text-green-500 mr-2" />
                    Delete unused EBS volumes
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 text-green-500 mr-2" />
                    Enable S3 lifecycle policies
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Landing Page Component ---

const LandingPage: React.FC = () => {
  const { setActiveView } = useData();
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  const faqs = [
    { q: 'Which cloud providers are supported?', a: 'Nimbus currently supports Amazon Web Services (AWS), Google Cloud Platform (GCP), and Microsoft Azure. We are actively working on adding more providers.' },
    { q: 'Is my cloud data secure?', a: 'Absolutely. We use read-only permissions via IAM roles to access your metadata. Your credentials are encrypted at rest and in transit. We are SOC 2 Type II compliant and undergo regular security audits.' },
    { q: 'Is there a free trial available?', a: 'Yes! All our plans come with a 14-day free trial. No credit card is required to get started. You can explore all features during your trial period.' },
    { q: 'How often is cost data updated?', a: 'Cost data is updated every 4 hours to provide near real-time insights. Usage metrics and performance data are updated every 15 minutes.' },
    { q: 'Can I set custom alerts?', a: 'Yes, you can configure custom alerts for cost thresholds, security events, and performance metrics. Alerts can be sent via email, Slack, or webhook.' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setActiveView('signup');
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white overflow-x-hidden">
      {/* Custom CSS for animations */}
      {/* FIX: Removed invalid 'jsx' prop from style tag. This is a Next.js specific feature and not supported in this environment. */}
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
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 30px rgba(59, 130, 246, 0.6); }
        }
        
        .floating { animation: float 3s ease-in-out infinite; }
        .pulse-glow { animation: pulseGlow 2s ease-in-out infinite; }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* Background Gradient */}
      <div className="fixed top-0 left-0 w-full h-full z-0 opacity-20">
        <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[80%] bg-gradient-radial from-blue-600 to-transparent blur-3xl floating" style={{animationDelay: '0s'}}></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[80%] bg-gradient-radial from-purple-600 to-transparent blur-3xl floating" style={{animationDelay: '1.5s'}}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-gray-900/90 backdrop-blur-md py-2 shadow-lg' : 'bg-transparent py-4'
        }`}>
          <div className="container mx-auto px-6 flex justify-between items-center">
            <div className="flex items-center">
              <CloudIcon className="h-8 w-8 text-blue-500" />
              <h1 className="text-xl font-bold ml-2">Nimbus</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-2">
              <a href="#features" className="text-gray-300 hover:text-white px-3 py-2 rounded-md transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-300 hover:text-white px-3 py-2 rounded-md transition-colors">How It Works</a>
              <a href="#testimonials" className="text-gray-300 hover:text-white px-3 py-2 rounded-md transition-colors">Testimonials</a>
              <button onClick={() => setActiveView('pricing')} className="text-gray-300 hover:text-white px-3 py-2 rounded-md transition-colors">Pricing</button>
              <button onClick={() => setActiveView('login')} className="text-gray-300 hover:text-white px-3 py-2 rounded-md transition-colors">Log In</button>
              <button 
                onClick={() => setActiveView('signup')} 
                className="ml-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 pulse-glow"
              >
                Sign Up
              </button>
            </nav>
          </div>
        </header>

        {/* Hero Section */}
        <main className="container mx-auto px-6 text-center pt-32 pb-12 mt-8">
          <div style={{ animation: 'fadeInUp 0.8s ease-out' }}>
            <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
              The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Cloud Management</span> is Here.
            </h2>
            <p className="text-lg md:text-xl text-gray-400 mt-6 max-w-3xl mx-auto">
              Nimbus provides an AI-powered platform to monitor, optimize, and control your multi-cloud infrastructure effortlessly. Save time, reduce costs, and enhance security.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors min-w-[280px]"
                  required
                />
                <button 
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/20 whitespace-nowrap"
                >
                  Get Started for Free
                </button>
              </form>
            </div>
            <button 
              onClick={() => setIsDemoModalOpen(true)}
              className="mt-4 text-blue-400 hover:text-blue-300 transition-colors flex items-center justify-center mx-auto"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"/>
                <path d="M14 6a2 2 0 012-2h2a2 2 0 012 2v8a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z"/>
              </svg>
              Watch 2-minute demo
            </button>
            <p className="text-sm text-gray-500 mt-4">14-day free trial, no credit card required.</p>
          </div>

          {/* Dashboard Mockup */}
          <div 
            className="mt-20 max-w-5xl mx-auto p-2 bg-gray-800/50 rounded-xl border border-gray-700/50 shadow-2xl shadow-black/30 cursor-pointer hover:scale-[1.02] transition-transform duration-300"
            onClick={() => setIsDemoModalOpen(true)}
            style={{ animation: 'fadeInUp 1s ease-out 0.3s both' }}
          >
            <div className="h-6 bg-gray-700 rounded-t-lg flex items-center px-3 space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <img 
              src="https://i.imgur.com/uIiyAay.png" 
              alt="Dashboard preview" 
              className="rounded-b-lg w-full h-auto"
            />
          </div>
        </main>

        {/* Trusted By Section */}
        <TrustedBySection />

        {/* Stats Section */}
        <StatsSection />

        {/* Features Section */}
        <section id="features" className="py-20 bg-gray-900/30">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16" style={{ animation: 'fadeInUp 0.6s ease-out' }}>
              <h3 className="text-3xl md:text-4xl font-bold">Why Choose Nimbus?</h3>
              <p className="text-gray-400 mt-3 max-w-2xl mx-auto">Everything you need in one powerful platform to master your multi-cloud environment.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard icon={<CloudIcon />} title="Multi-Cloud Dashboard" index={0}>
                Unify AWS, Azure, and GCP into a single, real-time dashboard with comprehensive monitoring and alerts.
              </FeatureCard>
              <FeatureCard icon={<DollarSignIcon />} title="AI Cost Optimization" index={1}>
                Get intelligent, actionable recommendations to slash your cloud spend by up to 40% with automated savings.
              </FeatureCard>
              <FeatureCard icon={<ZapIcon />} title="Automated Operations" index={2}>
                Define policies for auto-scaling, resource cleanup, backup management, and security compliance.
              </FeatureCard>
              <FeatureCard icon={<ShieldIcon />} title="Enhanced Security" index={3}>
                Detect anomalies, enforce compliance, and get real-time security alerts with automated remediation.
              </FeatureCard>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <HowItWorksSection />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* FAQ Section */}
        <section className="py-20">
          <div className="container mx-auto px-6 max-w-3xl">
            <h3 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ animation: 'fadeInUp 0.6s ease-out' }}>Frequently Asked Questions</h3>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <FaqItem key={index} q={faq.q} a={faq.a} index={index} />
              ))}
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-20">
          <div 
            className="container mx-auto px-6 text-center bg-gradient-to-r from-blue-500/20 to-purple-500/20 py-16 rounded-2xl border border-blue-500/20"
            style={{ animation: 'fadeInUp 0.6s ease-out' }}
          >
            <h2 className="text-3xl font-bold text-white">Ready to take control of your cloud?</h2>
            <p className="text-lg text-gray-400 mt-3">Start your 14-day free trial today. No credit card required.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setActiveView('signup')} 
                className="bg-white hover:bg-gray-200 text-gray-900 font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105"
              >
                Sign Up for Free
              </button>
              <button 
                onClick={() => setIsDemoModalOpen(true)}
                className="border border-white/20 hover:border-white/40 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105"
              >
                Watch Demo
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center justify-center md:justify-start">
                <CloudIcon className="h-6 w-6 text-blue-500" />
                <h1 className="text-lg font-bold ml-2">Nimbus</h1>
              </div>
              <p className="text-gray-500 mt-2">&copy; {new Date().getFullYear()} Nimbus Cloud. All rights reserved.</p>
            </div>
            <div className="flex space-x-6 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">About</a>
              <a href="#" className="hover:text-white transition-colors">Docs</a>
              <a href="#" className="hover:text-white transition-colors">Blog</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </div>

      {/* Demo Modal */}
      <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
    </div>
  );
};

export default LandingPage;