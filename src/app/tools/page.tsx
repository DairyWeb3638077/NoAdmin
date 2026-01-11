import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import {
  Calculator,
  Search,
  FileText,
  Shield,
  Users,
  TrendingUp,
  AlertTriangle,
  Award,
  Webhook,
  FileCheck,
  Network,
  BookOpen,
  Sparkles,
  Zap,
} from 'lucide-react';

const tools = [
  {
    name: 'Permission Calculator',
    description: 'Calculate exact permission values and generate OAuth2 invite links with secure, minimal permissions.',
    icon: Calculator,
    href: '/#checklist',
    color: 'from-blue-600 to-blue-500',
    available: true,
    category: 'Analysis',
  },
  {
    name: 'Invite Link Analyzer',
    description: 'Decode bot invite links to see what permissions are requested. Identify security risks before adding bots.',
    icon: Search,
    href: '/analyzer',
    color: 'from-emerald-600 to-emerald-500',
    available: true,
    category: 'Analysis',
  },
  {
    name: 'Bot Templates',
    description: 'Pre-configured permission sets for common bot types. Music bots, moderation bots, and more.',
    icon: FileText,
    href: '/templates',
    color: 'from-purple-600 to-purple-500',
    available: true,
    category: 'Analysis',
  },
  {
    name: 'Server Permission Auditor',
    description: 'Scan your server for bots with excessive permissions and get detailed security recommendations.',
    icon: Shield,
    href: '/audit',
    color: 'from-yellow-600 to-yellow-500',
    available: true,
    category: 'Security',
  },
  {
    name: 'Role Permission Visualizer',
    description: 'Visualize role hierarchies and permission inheritance. Debug complex permission conflicts.',
    icon: Users,
    href: '/tools/role-visualizer',
    color: 'from-indigo-600 to-indigo-500',
    available: true,
    category: 'Management',
  },
  {
    name: 'Server Security Score',
    description: 'Get a comprehensive security rating for your Discord server based on multiple security factors.',
    icon: TrendingUp,
    href: '/tools/security-score',
    color: 'from-green-600 to-green-500',
    available: false,
    category: 'Security',
  },
  {
    name: 'Webhook Security Scanner',
    description: 'Identify unused or insecure webhooks. Prevent webhook abuse and security breaches.',
    icon: Webhook,
    href: '/tools/webhook-scanner',
    color: 'from-orange-600 to-orange-500',
    available: false,
    category: 'Security',
  },
  {
    name: 'Bot Comparison Tool',
    description: 'Compare permission requirements of multiple bots side-by-side to make informed decisions.',
    icon: Award,
    href: '/tools/bot-comparison',
    color: 'from-pink-600 to-pink-500',
    available: false,
    category: 'Analysis',
  },
  {
    name: 'Channel Permission Debugger',
    description: 'Troubleshoot why bots can\'t see or send messages in certain channels. Fix permission issues fast.',
    icon: AlertTriangle,
    href: '/tools/channel-debugger',
    color: 'from-red-600 to-red-500',
    available: false,
    category: 'Management',
  },
  {
    name: 'Permission Documentation Generator',
    description: 'Automatically create documentation for your bot showing required permissions and explanations.',
    icon: FileCheck,
    href: '/tools/doc-generator',
    color: 'from-cyan-600 to-cyan-500',
    available: false,
    category: 'Management',
  },
  {
    name: 'RBAC Designer',
    description: 'Design custom role-based access control hierarchies and test complex permission scenarios.',
    icon: Network,
    href: '/tools/rbac-designer',
    color: 'from-violet-600 to-violet-500',
    available: false,
    category: 'Management',
  },
  {
    name: 'Education Center',
    description: 'Learn about Discord permissions, security best practices, and the principle of least privilege.',
    icon: BookOpen,
    href: '/education',
    color: 'from-amber-600 to-amber-500',
    available: true,
    category: 'Education',
  },
];

export default function ToolsPage() {
  const categories = ['All', 'Analysis', 'Security', 'Management', 'Education'];
  
  return (
    <div className="w-full bg-gray-950 min-h-screen">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative w-full py-20 sm:py-32 overflow-hidden px-4">
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 25% 25%, #8b5cf6 0%, transparent 50%)' }} />
          <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 75% 75%, #3b82f6 0%, transparent 50%)' }} />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-400 ring-1 ring-violet-500/20">
              <Zap className="w-4 h-4" />
              Security Toolkit
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 text-white">
              Complete Discord
              <span className="block mt-2 gradient-text">Security Suite</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Everything you need to secure your Discord bots and servers.
              <span className="block mt-2 text-white font-medium">15+ tools. One platform. Zero admin permissions.</span>
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="rounded-xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-4">
                <div className="text-3xl font-bold text-white mb-1">{tools.filter(t => t.available).length}</div>
                <div className="text-xs text-gray-400">Tools Available</div>
              </div>
              <div className="rounded-xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-4">
                <div className="text-3xl font-bold text-white mb-1">{categories.length - 1}</div>
                <div className="text-xs text-gray-400">Categories</div>
              </div>
              <div className="rounded-xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-4">
                <div className="text-3xl font-bold text-emerald-400 mb-1">100%</div>
                <div className="text-xs text-gray-400">Free & Open</div>
              </div>
            </div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="max-w-7xl mx-auto px-4 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <Link
                key={tool.name}
                href={tool.available ? tool.href : '#'}
                className={`group relative rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-6 transition-all ${
                  tool.available 
                    ? 'hover:ring-white/20 hover:bg-white/10' 
                    : 'opacity-60 cursor-not-allowed'
                }`}
              >
                {!tool.available && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gray-900 ring-1 ring-gray-700 text-xs text-gray-400">
                    Coming Soon
                  </div>
                )}
                
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${tool.color} shadow-lg`}>
                    <tool.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold mb-2 transition-colors ${
                      tool.available ? 'text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ' + tool.color : 'text-white'
                    }`}>
                      {tool.name}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{tool.description}</p>
                  </div>
                </div>
                
                {tool.available && (
                  <div className="flex items-center gap-2 text-blue-400 text-sm font-medium">
                    <span>Try it now</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="max-w-6xl mx-auto px-4 pb-20">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Tool Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-blue-500/20 ring-1 ring-blue-500/30">
                  <Search className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-blue-400">Analysis Tools</h3>
              </div>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                Analyze permissions, decode invite links, and understand what bots are requesting before you authorize them.
              </p>
              <ul className="text-sm text-gray-300 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                  Permission Calculator
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                  Invite Link Analyzer
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                  Bot Comparison
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-emerald-500/20 ring-1 ring-emerald-500/30">
                  <Shield className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-emerald-400">Security Tools</h3>
              </div>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                Audit your server, scan for vulnerabilities, and improve your overall security posture with actionable insights.
              </p>
              <ul className="text-sm text-gray-300 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Server Auditor
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Webhook Scanner
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Security Score
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-purple-500/20 ring-1 ring-purple-500/30">
                  <Users className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-purple-400">Management Tools</h3>
              </div>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                Manage roles, visualize permissions, and design secure access control systems for your server.
              </p>
              <ul className="text-sm text-gray-300 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  Role Visualizer
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  RBAC Designer
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  Channel Debugger
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-4xl mx-auto px-4 pb-20">
          <div className="rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 ring-1 ring-white/10 p-8 sm:p-12 text-center">
            <Sparkles className="w-12 h-12 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Secure Your Discord?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Start with our permission calculator or explore all available security tools. No sign-up required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/#checklist"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:from-blue-500 hover:to-blue-400 transition-all duration-300"
              >
                <Calculator className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Start Calculating
              </Link>
              <Link
                href="/education"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 px-8 py-4 font-semibold text-white ring-1 ring-white/10 hover:bg-white/10 hover:ring-white/20 transition-all backdrop-blur-sm"
              >
                <BookOpen className="w-5 h-5" />
                Learn More
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
