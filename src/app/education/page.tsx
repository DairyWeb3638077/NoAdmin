import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BookOpen, Shield, AlertTriangle, CheckCircle2, Lock, Users, Database, Sparkles, Zap, XCircle } from 'lucide-react';

export default function EducationPage() {
  return (
    <div className="w-full bg-gray-950 min-h-screen">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative w-full py-20 sm:py-32 overflow-hidden px-4">
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 25% 25%, #f59e0b 0%, transparent 50%)' }} />
          <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 75% 75%, #ef4444 0%, transparent 50%)' }} />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-400 ring-1 ring-amber-500/20">
              <BookOpen className="w-4 h-4" />
              Learn Security
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 text-white">
              Master Discord
              <span className="block mt-2 gradient-text">Permissions</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Everything you need to know about Discord permissions, security, and the principle of least privilege.
              <span className="block mt-2 text-white font-medium">Build secure bots. Protect your community.</span>
            </p>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="max-w-6xl mx-auto px-4 pb-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-6 text-center">
              <div className="text-4xl font-bold text-white mb-2">47+</div>
              <div className="text-sm text-gray-400">Permissions</div>
            </div>
            <div className="rounded-xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-6 text-center">
              <div className="text-4xl font-bold text-red-400 mb-2">1</div>
              <div className="text-sm text-gray-400">To Avoid</div>
            </div>
            <div className="rounded-xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-6 text-center">
              <div className="text-4xl font-bold text-emerald-400 mb-2">0</div>
              <div className="text-sm text-gray-400">Bots Need Admin</div>
            </div>
            <div className="rounded-xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-6 text-center">
              <div className="text-4xl font-bold text-white mb-2">100%</div>
              <div className="text-sm text-gray-400">Preventable</div>
            </div>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 pb-20 space-y-12">
          {/* What are Permissions */}
          <section className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-blue-500/20 ring-1 ring-blue-500/30">
                <Lock className="w-6 h-6 text-blue-400" />
              </div>
              <h2 className="text-3xl font-bold text-white">What are Discord Permissions?</h2>
            </div>
            <div className="space-y-4 text-gray-300">
              <p className="leading-relaxed">
                Discord permissions control what actions bots and users can perform in your server. They're represented as a 
                binary number where each bit corresponds to a specific permission.
              </p>
              <p className="leading-relaxed">
                For example, the "Send Messages" permission has a value of <code className="bg-gray-950 px-2 py-1 rounded text-blue-400 font-mono">2048</code> (or <code className="bg-gray-950 px-2 py-1 rounded text-blue-400 font-mono">0x800</code> in hexadecimal).
                When you combine multiple permissions, you add their values together using bitwise OR operations.
              </p>
              <div className="rounded-xl bg-gray-950 ring-1 ring-white/10 p-6 mt-4">
                <p className="text-sm text-gray-400 mb-3 font-semibold">Example Calculation:</p>
                <div className="space-y-2 font-mono text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Send Messages:</span>
                    <span className="text-emerald-400">2048</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">View Channels:</span>
                    <span className="text-emerald-400">1024</span>
                  </div>
                  <div className="border-t border-gray-800 my-2"></div>
                  <div className="flex justify-between font-semibold">
                    <span className="text-white">Combined:</span>
                    <span className="text-blue-400">3072</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Principle of Least Privilege */}
          <section className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-emerald-500/20 ring-1 ring-emerald-500/30">
                <Shield className="w-6 h-6 text-emerald-400" />
              </div>
              <h2 className="text-3xl font-bold text-white">Principle of Least Privilege</h2>
            </div>
            <div className="space-y-6 text-gray-300">
              <p className="leading-relaxed">
                The <strong className="text-white">Principle of Least Privilege (PoLP)</strong> states that users, programs, 
                and processes should have only the minimum permissions necessary to perform their intended function.
              </p>
              <div className="rounded-xl bg-emerald-500/10 ring-1 ring-emerald-500/20 p-6">
                <h3 className="text-lg font-semibold text-emerald-400 mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Why This Matters for Discord Bots
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white mb-1">Reduces Attack Surface</p>
                      <p className="text-sm text-gray-400">If a bot is compromised, attackers only gain the specific permissions the bot has</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white mb-1">Builds Trust</p>
                      <p className="text-sm text-gray-400">Users are more likely to add bots that don't request excessive permissions</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white mb-1">Prevents Accidents</p>
                      <p className="text-sm text-gray-400">Limits the damage from bugs or misconfigurations</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white mb-1">Meets Bot List Requirements</p>
                      <p className="text-sm text-gray-400">Sites like top.gg reject bots with Administrator permission</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* The Administrator Problem */}
          <section className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-red-500/20 ring-1 ring-red-500/30">
                <AlertTriangle className="w-6 h-6 text-red-400" />
              </div>
              <h2 className="text-3xl font-bold text-white">The Administrator Permission Problem</h2>
            </div>
            <div className="space-y-6 text-gray-300">
              <div className="rounded-xl bg-red-500/10 ring-1 ring-red-500/20 p-6">
                <p className="text-red-400 font-semibold text-lg mb-3">
                  Over 70% of Discord bots request Administrator permission when they don't need it.
                </p>
                <p className="text-gray-300">
                  This is one of the biggest security mistakes in the Discord ecosystem. Administrator permission is the digital equivalent of giving someone the master key to your house—and then some.
                </p>
              </div>
              
              <div className="rounded-xl bg-gray-950 ring-1 ring-white/10 p-6">
                <h3 className="text-lg font-semibold text-red-400 mb-4 flex items-center gap-2">
                  <XCircle className="w-5 h-5" />
                  Why Administrator is Dangerous
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500/20 ring-1 ring-red-500/30 text-red-400 flex items-center justify-center text-sm font-bold">
                      !
                    </div>
                    <p className="text-sm">Bypasses ALL channel-specific permission overrides</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500/20 ring-1 ring-red-500/30 text-red-400 flex items-center justify-center text-sm font-bold">
                      !
                    </div>
                    <p className="text-sm">Ignores role hierarchy completely</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500/20 ring-1 ring-red-500/30 text-red-400 flex items-center justify-center text-sm font-bold">
                      !
                    </div>
                    <p className="text-sm">Grants unrestricted access to view audit logs, ban members, delete channels, and more</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500/20 ring-1 ring-red-500/30 text-red-400 flex items-center justify-center text-sm font-bold">
                      !
                    </div>
                    <p className="text-sm">If the bot is compromised, attackers can completely destroy your server</p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-gray-950 ring-1 ring-white/10 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Common Excuses (and Why They're Wrong)</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-red-400 font-semibold mb-1">"It's easier for users to set up"</p>
                    <p className="text-sm text-gray-400">
                      Convenience doesn't justify security risks. Provide clear documentation on what permissions your bot needs instead.
                    </p>
                  </div>
                  <div>
                    <p className="text-red-400 font-semibold mb-1">"My bot needs to work in all channels"</p>
                    <p className="text-sm text-gray-400">
                      Use specific permissions like "View Channels" and "Send Messages" instead of Administrator.
                    </p>
                  </div>
                  <div>
                    <p className="text-red-400 font-semibold mb-1">"Other bots do it"</p>
                    <p className="text-sm text-gray-400">
                      Just because something is common doesn't make it right. Be part of the solution, not the problem.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Permission Categories */}
          <section className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-purple-500/20 ring-1 ring-purple-500/30">
                <Database className="w-6 h-6 text-purple-400" />
              </div>
              <h2 className="text-3xl font-bold text-white">Permission Categories</h2>
            </div>
            <div className="space-y-6">
              {[
                {
                  title: 'General Permissions',
                  color: 'emerald',
                  icon: Shield,
                  permissions: [
                    { name: 'View Channels', desc: 'See channels and categories', safe: true },
                    { name: 'Manage Server', desc: 'Edit server settings', safe: false },
                  ]
                },
                {
                  title: 'Text Permissions',
                  color: 'blue',
                  icon: Zap,
                  permissions: [
                    { name: 'Send Messages', desc: 'Post messages in channels', safe: true },
                    { name: 'Manage Messages', desc: "Delete others' messages", safe: false },
                  ]
                },
                {
                  title: 'Voice Permissions',
                  color: 'orange',
                  icon: Users,
                  permissions: [
                    { name: 'Connect', desc: 'Join voice channels', safe: true },
                    { name: 'Mute Members', desc: 'Server mute others', safe: false },
                  ]
                },
                {
                  title: 'Membership Permissions',
                  color: 'red',
                  icon: AlertTriangle,
                  permissions: [
                    { name: 'Kick Members', desc: 'Remove users temporarily', safe: false },
                    { name: 'Ban Members', desc: 'Permanently remove users', safe: false },
                  ]
                },
              ].map((category) => {
                const Icon = category.icon;
                return (
                  <div key={category.title}>
                    <h3 className={`text-xl font-semibold text-${category.color}-400 mb-3 flex items-center gap-2`}>
                      <Icon className="w-5 h-5" />
                      {category.title}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {category.permissions.map((perm) => (
                        <div key={perm.name} className="rounded-lg bg-gray-950 ring-1 ring-white/10 p-4">
                          <div className="flex items-start justify-between mb-1">
                            <p className="text-white font-medium text-sm">{perm.name}</p>
                            {!perm.safe && (
                              <span className="text-xs text-orange-400">⚠️</span>
                            )}
                          </div>
                          <p className="text-xs text-gray-400">{perm.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Best Practices */}
          <section className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-cyan-500/20 ring-1 ring-cyan-500/30">
                <Sparkles className="w-6 h-6 text-cyan-400" />
              </div>
              <h2 className="text-3xl font-bold text-white">Best Practices</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-emerald-400 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  ✅ Do This
                </h3>
                <div className="space-y-3 text-sm">
                  {[
                    'Request only permissions your bot actively uses',
                    'Document why each permission is needed',
                    'Test with minimal permissions first',
                    'Provide clear setup instructions',
                    'Review permissions when adding features',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-red-400 mb-4 flex items-center gap-2">
                  <XCircle className="w-5 h-5" />
                  ❌ Avoid This
                </h3>
                <div className="space-y-3 text-sm">
                  {[
                    'NEVER request Administrator permission',
                    'Don\'t request permissions "just in case"',
                    'Don\'t copy permission values from other bots',
                    'Don\'t hide what permissions you\'re requesting',
                    'Don\'t assume users will know what\'s safe',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Resources */}
          <section className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
            <h2 className="text-3xl font-bold text-white mb-6">Additional Resources</h2>
            <div className="space-y-3">
              <a
                href="https://discord.com/developers/docs/topics/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-gray-950 ring-1 ring-white/10 p-6 hover:ring-blue-500/30 hover:bg-blue-500/5 transition-all group"
              >
                <h3 className="text-lg font-semibold text-blue-400 mb-2 group-hover:text-blue-300 transition-colors">
                  Discord Permissions Documentation →
                </h3>
                <p className="text-sm text-gray-400">Official Discord documentation on the permissions system</p>
              </a>
              <a
                href="/#checklist"
                className="block rounded-xl bg-gray-950 ring-1 ring-white/10 p-6 hover:ring-purple-500/30 hover:bg-purple-500/5 transition-all group"
              >
                <h3 className="text-lg font-semibold text-purple-400 mb-2 group-hover:text-purple-300 transition-colors">
                  Permission Calculator →
                </h3>
                <p className="text-sm text-gray-400">Calculate exact permissions for your Discord bot</p>
              </a>
              <a
                href="/templates"
                className="block rounded-xl bg-gray-950 ring-1 ring-white/10 p-6 hover:ring-emerald-500/30 hover:bg-emerald-500/5 transition-all group"
              >
                <h3 className="text-lg font-semibold text-emerald-400 mb-2 group-hover:text-emerald-300 transition-colors">
                  Bot Templates →
                </h3>
                <p className="text-sm text-gray-400">Pre-configured permission sets for common bot types</p>
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
