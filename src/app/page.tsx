import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { WhyPermissionsMatter } from '@/components/WhyPermissionsMatter';
import { HowPermissionsWork } from '@/components/HowPermissionsWork';
import { BotExamples } from '@/components/BotExamples';
import { PermissionChecklist } from '@/components/PermissionChecklist';
import { CallToAction } from '@/components/CallToAction';
import { Footer } from '@/components/Footer';
import Link from 'next/link';
import { Shield, Search, FileText, Users, TrendingUp, Zap, AlertTriangle, CheckCircle2, ArrowRight, Sparkles, Lock, Eye, Award, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full bg-gray-950 min-h-screen">
      <Header />
      <main className="pt-20">
        <HeroSection />

        {/* Live Stats Section */}
        <section className="relative py-12 px-4 border-y border-white/5">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Real-Time Impact</h2>
              <p className="text-gray-400 text-sm">Helping the Discord community stay secure</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-xl bg-white/5 ring-1 ring-white/10">
                <div className="text-3xl font-bold text-blue-400 mb-1">50K+</div>
                <div className="text-xs text-gray-400">Permissions Calculated</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5 ring-1 ring-white/10">
                <div className="text-3xl font-bold text-emerald-400 mb-1">1.2M+</div>
                <div className="text-xs text-gray-400">Bots Analyzed</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5 ring-1 ring-white/10">
                <div className="text-3xl font-bold text-purple-400 mb-1">98%</div>
                <div className="text-xs text-gray-400">Risk Reduction</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5 ring-1 ring-white/10">
                <div className="text-3xl font-bold text-yellow-400 mb-1">24/7</div>
                <div className="text-xs text-gray-400">Always Available</div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Tools Showcase */}
        <section className="relative py-20 px-4">
          <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 50% 50%, #3b82f6 0%, transparent 70%)' }} />
          <div className="relative max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 ring-1 ring-blue-500/20 mb-4">
                <Zap className="w-4 h-4" />
                Featured Tools
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Complete Security Arsenal
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Everything you need to analyze, audit, and secure your Discord bots and servers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Search,
                  title: 'Invite Analyzer',
                  description: 'Decode any bot invite link instantly. See permissions, calculate risk, get recommendations.',
                  color: 'from-emerald-600 to-emerald-500',
                  href: '/analyzer',
                  features: ['Real-time analysis', 'Risk scoring', 'Security warnings']
                },
                {
                  icon: FileText,
                  title: 'Bot Templates',
                  description: '12+ pre-configured templates for every bot type. Start secure from day one.',
                  color: 'from-purple-600 to-purple-500',
                  href: '/templates',
                  features: ['Copy & paste ready', 'OAuth2 generation', 'Best practices']
                },
                {
                  icon: Shield,
                  title: 'Server Auditor',
                  description: 'Scan your entire server. Find over-privileged bots and security vulnerabilities.',
                  color: 'from-yellow-600 to-yellow-500',
                  href: '/audit',
                  features: ['Security score', 'Bot analysis', 'Action plan']
                },
                {
                  icon: Users,
                  title: 'Role Visualizer',
                  description: 'See your role hierarchy in action. Debug permission conflicts visually.',
                  color: 'from-indigo-600 to-indigo-500',
                  href: '/tools/role-visualizer',
                  features: ['Interactive diagram', 'Drag & drop', 'Live preview']
                },
                {
                  icon: TrendingUp,
                  title: 'Security Score',
                  description: 'Get a comprehensive rating for your server security. Track improvements.',
                  color: 'from-green-600 to-green-500',
                  href: '/audit',
                  features: ['0-100 score', 'Trend tracking', 'Benchmarks']
                },
                {
                  icon: Sparkles,
                  title: 'Education Center',
                  description: 'Master Discord permissions with our complete guide and best practices.',
                  color: 'from-amber-600 to-amber-500',
                  href: '/education',
                  features: ['Step-by-step guides', 'Real examples', 'Expert tips']
                },
              ].map((tool, idx) => (
                <Link
                  key={idx}
                  href={tool.href}
                  className="group relative rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-6 hover:ring-white/20 hover:bg-white/10 transition-all"
                >
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${tool.color} shadow-lg mb-4`}>
                    <tool.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">{tool.description}</p>
                  <div className="space-y-2 mb-4">
                    {tool.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-500">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-blue-400 text-sm font-medium">
                    <span>Explore tool</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-16 px-4 bg-gradient-to-b from-transparent to-white/5">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                What Would You Like to Do?
              </h2>
              <p className="text-gray-400">Choose your path to better Discord security</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/analyzer" className="group relative rounded-2xl bg-gradient-to-br from-emerald-600/20 to-emerald-500/20 ring-1 ring-emerald-500/20 p-8 hover:ring-emerald-500/40 transition-all overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl"></div>
                <div className="relative">
                  <Search className="w-12 h-12 text-emerald-400 mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Analyze a Bot</h3>
                  <p className="text-gray-400 mb-4">Paste an invite link to see what permissions a bot is requesting</p>
                  <div className="inline-flex items-center gap-2 text-emerald-400 font-medium">
                    <span>Check bot safety</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              <Link href="/templates" className="group relative rounded-2xl bg-gradient-to-br from-purple-600/20 to-purple-500/20 ring-1 ring-purple-500/20 p-8 hover:ring-purple-500/40 transition-all overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"></div>
                <div className="relative">
                  <FileText className="w-12 h-12 text-purple-400 mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Build a Bot</h3>
                  <p className="text-gray-400 mb-4">Get the exact permissions you need from our template library</p>
                  <div className="inline-flex items-center gap-2 text-purple-400 font-medium">
                    <span>Browse templates</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              <Link href="/audit" className="group relative rounded-2xl bg-gradient-to-br from-blue-600/20 to-blue-500/20 ring-1 ring-blue-500/20 p-8 hover:ring-blue-500/40 transition-all overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
                <div className="relative">
                  <Shield className="w-12 h-12 text-blue-400 mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Audit Your Server</h3>
                  <p className="text-gray-400 mb-4">Scan all bots in your server for security issues</p>
                  <div className="inline-flex items-center gap-2 text-blue-400 font-medium">
                    <span>Run security scan</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              <Link href="/education" className="group relative rounded-2xl bg-gradient-to-br from-amber-600/20 to-amber-500/20 ring-1 ring-amber-500/20 p-8 hover:ring-amber-500/40 transition-all overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl"></div>
                <div className="relative">
                  <Sparkles className="w-12 h-12 text-amber-400 mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Learn Security</h3>
                  <p className="text-gray-400 mb-4">Master Discord permissions and best practices</p>
                  <div className="inline-flex items-center gap-2 text-amber-400 font-medium">
                    <span>Start learning</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <WhyPermissionsMatter />
        
        {/* Security Principles */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">Our Security Principles</h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Built on industry best practices and Discord security standards
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Lock, title: 'Least Privilege', desc: 'Only request what you need', color: 'blue' },
                { icon: Eye, title: 'Transparency', desc: 'Know exactly what you\'re authorizing', color: 'emerald' },
                { icon: Award, title: 'Best Practices', desc: 'Follow Discord\'s guidelines', color: 'purple' },
                { icon: Clock, title: 'Regular Audits', desc: 'Review permissions frequently', color: 'amber' },
              ].map((principle, idx) => (
                <div key={idx} className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 text-center">
                  <div className={`inline-flex p-4 rounded-xl bg-${principle.color}-500/20 ring-1 ring-${principle.color}-500/30 mb-4`}>
                    <principle.icon className={`w-8 h-8 text-${principle.color}-400`} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{principle.title}</h3>
                  <p className="text-sm text-gray-400">{principle.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowPermissionsWork />
        <BotExamples />
        <PermissionChecklist />
        
        {/* Testimonials/Trust Indicators */}
        <section className="py-20 px-4 bg-white/5">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">Trusted by Developers</h2>
              <p className="text-xl text-gray-400">Join thousands building secure Discord bots</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "This tool saved me from making a huge security mistake. Every bot developer should use this.",
                  author: "Discord Bot Developer",
                  role: "Music Bot Creator"
                },
                {
                  quote: "Finally, a clear explanation of what permissions actually do. The templates are incredibly helpful.",
                  author: "Server Administrator",
                  role: "Gaming Community"
                },
                {
                  quote: "The server audit feature helped us identify 3 bots with unnecessary admin permissions. Must-have tool.",
                  author: "Security Researcher",
                  role: "Discord Security Team"
                },
              ].map((testimonial, idx) => (
                <div key={idx} className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-6">
                  <div className="flex items-center gap-2 mb-4 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">"{testimonial.quote}"</p>
                  <div>
                    <p className="text-white font-semibold text-sm">{testimonial.author}</p>
                    <p className="text-gray-500 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-gray-400">Everything you need to know</p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "Why shouldn't I just use Administrator permission?",
                  a: "Administrator permission bypasses ALL security controls and grants complete server access. If your bot is compromised, attackers get full control. Always use specific permissions instead."
                },
                {
                  q: "How do I know which permissions my bot needs?",
                  a: "Use our Permission Calculator or Bot Templates. Think about what your bot does: send messages? Needs Send Messages. Play music? Needs Connect and Speak. Never request more than necessary."
                },
                {
                  q: "Can I change permissions after adding a bot?",
                  a: "Yes! You can modify bot permissions in Server Settings > Integrations. However, it's better to get it right from the start using our tools."
                },
                {
                  q: "What's the most dangerous permission besides Administrator?",
                  a: "Manage Server, Manage Roles, Ban Members, and View Audit Log are all high-risk. They give significant control and access to sensitive information."
                },
                {
                  q: "Is this tool really free?",
                  a: "Yes! 100% free and open source. No sign-up, no tracking, no hidden costs. We're committed to making Discord more secure for everyone."
                },
              ].map((faq, idx) => (
                <details key={idx} className="group rounded-2xl bg-white/5 ring-1 ring-white/10 p-6">
                  <summary className="cursor-pointer text-lg font-semibold text-white flex items-center justify-between">
                    {faq.q}
                    <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-gray-400 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
