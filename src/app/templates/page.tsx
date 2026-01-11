'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BOT_FEATURES, calculatePermissionValue, generateInviteLink } from '@/lib/permissions';
import { FileText, Copy, CheckCircle2, AlertTriangle, Sparkles, Zap, Music, Shield as ShieldIcon, Bot } from 'lucide-react';

const categoryIcons: Record<string, any> = {
  Moderation: ShieldIcon,
  Utility: Zap,
  Entertainment: Music,
  Engagement: Sparkles,
};

export default function TemplatesPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);
  const [clientId, setClientId] = useState('');
  const [copied, setCopied] = useState(false);
  const [filter, setFilter] = useState<string>('all');

  const selected = selectedTemplate !== null ? BOT_FEATURES[selectedTemplate] : null;
  const permissionValue = selected ? calculatePermissionValue(selected.requiredPermissions) : 0;
  const inviteLink = clientId && selected ? generateInviteLink(clientId, permissionValue) : '';

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'safe': return 'text-emerald-400';
      case 'moderate': return 'text-yellow-400';
      case 'risky': return 'text-orange-400';
      default: return 'text-gray-400';
    }
  };

  const getRiskBg = (level: string) => {
    switch (level) {
      case 'safe': return 'ring-emerald-500/20 bg-emerald-500/5';
      case 'moderate': return 'ring-yellow-500/20 bg-yellow-500/5';
      case 'risky': return 'ring-orange-500/20 bg-orange-500/5';
      default: return 'ring-gray-700 bg-gray-900';
    }
  };

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const categories = ['all', ...new Set(BOT_FEATURES.map(f => f.title.split(' ')[0]))];
  const filteredTemplates = filter === 'all' 
    ? BOT_FEATURES 
    : BOT_FEATURES.filter(f => f.title.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="w-full bg-gray-950 min-h-screen">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative w-full py-20 sm:py-32 overflow-hidden px-4">
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 25% 25%, #a855f7 0%, transparent 50%)' }} />
          <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 75% 75%, #ec4899 0%, transparent 50%)' }} />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-400 ring-1 ring-purple-500/20">
              <FileText className="w-4 h-4" />
              Permission Templates
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 text-white">
              Start With
              <span className="block mt-2 gradient-text">Secure Defaults</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Pre-configured permission sets for every bot type.
              <span className="block mt-2 text-white font-medium">No guesswork. No excessive permissions.</span>
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="rounded-xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-4">
                <div className="text-3xl font-bold text-white mb-1">{BOT_FEATURES.length}+</div>
                <div className="text-xs text-gray-400">Templates</div>
              </div>
              <div className="rounded-xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-4">
                <div className="text-3xl font-bold text-white mb-1">4</div>
                <div className="text-xs text-gray-400">Categories</div>
              </div>
              <div className="rounded-xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-4">
                <div className="text-3xl font-bold text-emerald-400 mb-1">0</div>
                <div className="text-xs text-gray-400">Admin Perms</div>
              </div>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="max-w-6xl mx-auto px-4 pb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filter === cat
                    ? 'bg-purple-500/20 ring-1 ring-purple-500/30 text-purple-400'
                    : 'bg-white/5 ring-1 ring-white/10 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Templates Grid */}
            <div className="lg:col-span-2 space-y-4">
              {filteredTemplates.map((template, idx) => {
                const Icon = categoryIcons[template.title.split(' ')[0]] || Bot;
                const originalIndex = BOT_FEATURES.indexOf(template);
                
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedTemplate(originalIndex)}
                    className={`w-full text-left p-6 rounded-xl ring-1 transition-all ${
                      selectedTemplate === originalIndex
                        ? 'ring-purple-500/30 bg-purple-500/10'
                        : `${getRiskBg(template.riskLevel)} hover:ring-white/20`
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-white/5 ring-1 ring-white/10">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-xl font-bold text-white">{template.title}</h3>
                          <span className={`text-xs px-3 py-1 rounded-full ring-1 ${getRiskBg(template.riskLevel)} ${getRiskColor(template.riskLevel)}`}>
                            {template.riskLevel}
                          </span>
                        </div>
                        <p className="text-sm text-gray-400 mb-3">{template.description}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            {template.requiredPermissions.length} permissions
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Template Details Sidebar */}
            <div className="lg:sticky lg:top-24 h-fit">
              {selected ? (
                <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-6 space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">{selected.title}</h2>
                    <p className="text-sm text-gray-400">{selected.description}</p>
                  </div>

                  {/* Required Permissions */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-400 mb-3">Required Permissions</h3>
                    <div className="space-y-2">
                      {selected.requiredPermissions.map((perm) => (
                        <div key={perm} className="flex items-center gap-2 text-sm bg-white/5 rounded-lg px-3 py-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          <span className="text-white">{perm.replace(/_/g, ' ')}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Permission Value */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-400 mb-2">Permission Integer</h3>
                    <div className="bg-gray-950 ring-1 ring-white/10 rounded-lg p-3 mb-3">
                      <p className="text-purple-400 font-mono text-sm break-all">{permissionValue}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(permissionValue.toString())}
                      className="w-full bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied!' : 'Copy Value'}
                    </button>
                  </div>

                  {/* Invite Link Generator */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-400 mb-2">Generate Invite Link</h3>
                    <input
                      type="text"
                      placeholder="Enter your Bot Client ID"
                      value={clientId}
                      onChange={(e) => setClientId(e.target.value)}
                      className="w-full bg-gray-950 ring-1 ring-white/10 text-white rounded-lg px-4 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    {inviteLink && (
                      <>
                        <div className="bg-gray-950 ring-1 ring-white/10 rounded-lg p-3 mb-3 max-h-24 overflow-y-auto">
                          <p className="text-purple-400 font-mono text-xs break-all">{inviteLink}</p>
                        </div>
                        <button
                          onClick={() => copyToClipboard(inviteLink)}
                          className="w-full bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                        >
                          <Copy className="w-4 h-4" />
                          Copy Invite Link
                        </button>
                      </>
                    )}
                  </div>

                  {/* Risk Info */}
                  <div className={`rounded-lg ring-1 p-4 ${getRiskBg(selected.riskLevel)}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className={`w-4 h-4 ${getRiskColor(selected.riskLevel)}`} />
                      <span className={`font-semibold ${getRiskColor(selected.riskLevel)}`}>
                        {selected.riskLevel.toUpperCase()} Risk
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">
                      {selected.riskLevel === 'safe' && 'This template uses minimal, low-risk permissions.'}
                      {selected.riskLevel === 'moderate' && 'Some permissions require careful consideration.'}
                      {selected.riskLevel === 'risky' && 'Includes powerful permissions. Use with caution.'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8 text-center">
                  <Bot className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">Select a Template</h3>
                  <p className="text-sm text-gray-400">
                    Choose a bot template from the list to see its permissions and generate an invite link.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="max-w-6xl mx-auto px-4 pb-20">
          <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">How to Use Templates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-purple-400 mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Quick Start
                </h3>
                <div className="space-y-3 text-sm text-gray-300">
                  <div className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/20 ring-1 ring-purple-500/30 text-purple-400 flex items-center justify-center text-xs font-semibold">
                      1
                    </span>
                    <p>Select a template that matches your bot's functionality</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/20 ring-1 ring-purple-500/30 text-purple-400 flex items-center justify-center text-xs font-semibold">
                      2
                    </span>
                    <p>Review the required permissions carefully</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/20 ring-1 ring-purple-500/30 text-purple-400 flex items-center justify-center text-xs font-semibold">
                      3
                    </span>
                    <p>Add your bot's client ID to generate an invite link</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/20 ring-1 ring-purple-500/30 text-purple-400 flex items-center justify-center text-xs font-semibold">
                      4
                    </span>
                    <p>Customize permissions if you need additional features</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-orange-400 mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Risk Levels
                </h3>
                <div className="space-y-3 text-sm text-gray-300">
                  <div className="flex items-start gap-3">
                    <span className="text-emerald-400 flex-shrink-0">✓</span>
                    <div>
                      <p className="text-emerald-400 font-semibold">Safe</p>
                      <p className="text-gray-400">Basic permissions with minimal security risk</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-yellow-400 flex-shrink-0">⚠</span>
                    <div>
                      <p className="text-yellow-400 font-semibold">Moderate</p>
                      <p className="text-gray-400">Some elevated permissions required for functionality</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-orange-400 flex-shrink-0">⚠</span>
                    <div>
                      <p className="text-orange-400 font-semibold">Risky</p>
                      <p className="text-gray-400">Powerful permissions that should be used carefully</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl bg-blue-500/10 ring-1 ring-blue-500/20 p-6">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-blue-400 font-semibold mb-2">💡 Pro Tip</p>
                  <p className="text-sm text-gray-300">
                    These templates provide the minimum permissions needed for each bot type. You may need to adjust based on your specific implementation, but always start with the least permissions possible.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
