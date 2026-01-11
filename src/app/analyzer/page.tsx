'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import {
  DISCORD_PERMISSIONS,
  decodePermissionValue,
  analyzePermissionRisk,
  parseInviteUrl,
} from '@/lib/permissions';
import { Search, AlertTriangle, CheckCircle2, Shield, ExternalLink, XCircle, Sparkles, Copy } from 'lucide-react';

export default function AnalyzerPage() {
  const [inviteUrl, setInviteUrl] = useState('');
  const [analysis, setAnalysis] = useState<{
    permissions: string[];
    permissionValue: number;
    clientId: string;
    scopes: string[];
    risk: ReturnType<typeof analyzePermissionRisk>;
  } | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const analyzeInvite = () => {
    setError('');
    setAnalysis(null);

    const parsed = parseInviteUrl(inviteUrl);
    if (!parsed) {
      setError('Invalid Discord invite URL. Please paste a valid OAuth2 invite link.');
      return;
    }

    if (!parsed.clientId) {
      setError('No client ID found in the URL');
      return;
    }

    if (parsed.permissions === null) {
      setError('No permissions found in the URL');
      return;
    }

    const permissions = decodePermissionValue(parsed.permissions);
    const risk = analyzePermissionRisk(permissions);

    setAnalysis({
      permissions,
      permissionValue: parsed.permissions,
      clientId: parsed.clientId,
      scopes: parsed.scopes,
      risk,
    });
  };

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'safe': return 'text-emerald-400';
      case 'moderate': return 'text-yellow-400';
      case 'risky': return 'text-orange-400';
      case 'dangerous': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getRiskBg = (level: string) => {
    switch (level) {
      case 'safe': return 'bg-emerald-500/10 ring-emerald-500/20';
      case 'moderate': return 'bg-yellow-500/10 ring-yellow-500/20';
      case 'risky': return 'bg-orange-500/10 ring-orange-500/20';
      case 'dangerous': return 'bg-red-500/10 ring-red-500/20';
      default: return 'bg-gray-500/10 ring-gray-500/20';
    }
  };

  return (
    <div className="w-full bg-gray-950 min-h-screen">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative w-full py-20 sm:py-32 overflow-hidden px-4">
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 25% 25%, #10b981 0%, transparent 50%)' }} />
          <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 75% 75%, #3b82f6 0%, transparent 50%)' }} />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 ring-1 ring-emerald-500/20">
              <Sparkles className="w-4 h-4" />
              Security Analysis
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 text-white">
              Decode Bot
              <span className="block mt-2 gradient-text">Invite Links</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Paste any Discord bot invite URL to see exactly what permissions it's requesting.
              <span className="block mt-2 text-white font-medium">Know before you authorize.</span>
            </p>
          </div>
        </section>

        {/* Input Section */}
        <section className="max-w-6xl mx-auto px-4 pb-12">
          <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-6 sm:p-8">
            <label htmlFor="invite-url" className="block text-lg font-semibold text-white mb-4">
              Discord Bot Invite URL
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="invite-url"
                type="text"
                value={inviteUrl}
                onChange={(e) => setInviteUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && analyzeInvite()}
                placeholder="https://discord.com/api/oauth2/authorize?client_id=..."
                className="flex-1 bg-gray-950 ring-1 ring-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
              <button
                onClick={analyzeInvite}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-8 py-3 font-semibold text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:from-emerald-500 hover:to-emerald-400 transition-all duration-300"
              >
                <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Analyze
              </button>
            </div>
            {error && (
              <div className="mt-4 rounded-xl bg-red-500/10 ring-1 ring-red-500/20 p-4 flex items-start gap-3">
                <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-400">{error}</p>
              </div>
            )}
          </div>
        </section>

        {/* Analysis Results */}
        {analysis && (
          <section className="max-w-6xl mx-auto px-4 pb-20 space-y-8">
            {/* Risk Overview */}
            <div className={`rounded-2xl ring-1 p-8 ${getRiskBg(analysis.risk.level)}`}>
              <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
                <Shield className={`w-16 h-16 ${getRiskColor(analysis.risk.level)}`} />
                <div className="text-center sm:text-left">
                  <h2 className="text-3xl font-bold text-white mb-2">Security Assessment</h2>
                  <p className={`text-4xl font-bold uppercase ${getRiskColor(analysis.risk.level)}`}>
                    {analysis.risk.level}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
                <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-6 text-center">
                  <p className="text-sm text-gray-400 mb-2">Risk Score</p>
                  <p className="text-3xl font-bold text-white">{analysis.risk.score}<span className="text-gray-500">/100</span></p>
                </div>
                <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-6 text-center">
                  <p className="text-sm text-gray-400 mb-2">Permissions Requested</p>
                  <p className="text-3xl font-bold text-white">{analysis.permissions.length}</p>
                </div>
                <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-6 text-center">
                  <p className="text-sm text-gray-400 mb-2">Dangerous Permissions</p>
                  <p className="text-3xl font-bold text-red-400">
                    {analysis.permissions.filter((id) => DISCORD_PERMISSIONS.find((p) => p.id === id)?.dangerous).length}
                  </p>
                </div>
              </div>

              {analysis.risk.issues.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Security Concerns
                  </h3>
                  <div className="space-y-3">
                    {analysis.risk.issues.map((issue, idx) => (
                      <div key={idx} className="rounded-xl bg-gray-950/50 ring-1 ring-white/5 p-4 flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-300">{issue}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bot Info */}
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <ExternalLink className="w-6 h-6 text-blue-400" />
                Bot Information
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-400 mb-2">Client ID</p>
                  <div className="flex items-center gap-2">
                    <p className="text-white font-mono bg-gray-950 ring-1 ring-white/10 rounded-lg px-4 py-3 flex-1">{analysis.clientId}</p>
                    <button
                      onClick={() => copyToClipboard(analysis.clientId)}
                      className="p-3 bg-white/5 hover:bg-white/10 ring-1 ring-white/10 rounded-lg transition-colors"
                    >
                      {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5 text-gray-400" />}
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-2">Permission Integer</p>
                  <div className="flex items-center gap-2">
                    <p className="text-white font-mono bg-gray-950 ring-1 ring-white/10 rounded-lg px-4 py-3 flex-1">{analysis.permissionValue}</p>
                    <button
                      onClick={() => copyToClipboard(analysis.permissionValue.toString())}
                      className="p-3 bg-white/5 hover:bg-white/10 ring-1 ring-white/10 rounded-lg transition-colors"
                    >
                      {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5 text-gray-400" />}
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-2">OAuth2 Scopes</p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.scopes.map((scope) => (
                      <span key={scope} className="bg-blue-500/20 ring-1 ring-blue-500/30 text-blue-400 px-3 py-1 rounded-full text-sm">
                        {scope}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Requested Permissions */}
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Requested Permissions ({analysis.permissions.length})</h2>
              <div className="space-y-3">
                {analysis.permissions.map((permId) => {
                  const perm = DISCORD_PERMISSIONS.find((p) => p.id === permId);
                  if (!perm) return null;

                  return (
                    <div
                      key={permId}
                      className={`p-5 rounded-xl ring-1 ${
                        perm.dangerous ? 'bg-red-500/5 ring-red-500/20' : 'bg-white/5 ring-white/10'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {perm.dangerous ? (
                          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                        ) : (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-white">{perm.name}</span>
                            {perm.dangerous && (
                              <span className="bg-red-500/20 ring-1 ring-red-500/30 text-red-400 text-xs px-2 py-0.5 rounded-full">
                                Dangerous
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-400">{perm.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recommendations */}
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Recommendations</h2>
              <div className="space-y-4">
                {analysis.risk.level === 'dangerous' && (
                  <div className="rounded-xl bg-red-500/10 ring-1 ring-red-500/20 p-6 flex items-start gap-3">
                    <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0" />
                    <div>
                      <p className="text-red-400 font-semibold mb-2">⚠️ High Risk - Do Not Add This Bot</p>
                      <p className="text-sm text-gray-300">
                        This bot requests extremely dangerous permissions. Unless you completely trust the developer, do not add this bot to your server.
                      </p>
                    </div>
                  </div>
                )}

                {analysis.permissions.includes('administrator') && (
                  <div className="rounded-xl bg-red-500/10 ring-1 ring-red-500/20 p-6 flex items-start gap-3">
                    <XCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
                    <div>
                      <p className="text-red-400 font-semibold mb-2">Administrator Permission Detected</p>
                      <p className="text-sm text-gray-300">
                        This bot requests Administrator permission, which grants complete control over your server. This is almost never necessary and is a major security red flag.
                      </p>
                    </div>
                  </div>
                )}

                {analysis.risk.level === 'safe' && (
                  <div className="rounded-xl bg-emerald-500/10 ring-1 ring-emerald-500/20 p-6 flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                    <div>
                      <p className="text-emerald-400 font-semibold mb-2">✓ Low Risk</p>
                      <p className="text-sm text-gray-300">
                        This bot requests minimal permissions that are appropriate for its functionality. It follows security best practices.
                      </p>
                    </div>
                  </div>
                )}

                <div className="rounded-xl bg-blue-500/10 ring-1 ring-blue-500/20 p-6">
                  <p className="text-blue-400 font-semibold mb-3">Before adding any bot:</p>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>Research the bot developer and read reviews</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>Check if the bot is open source</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>Verify the permissions match the bot's advertised features</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>Start with minimal permissions and add more only if needed</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* How to Use Section (when no analysis) */}
        {!analysis && !error && (
          <section className="max-w-4xl mx-auto px-4 pb-20">
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
              <h2 className="text-3xl font-bold text-white mb-6">How to Use</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 ring-1 ring-blue-500/30 text-blue-400 flex items-center justify-center font-semibold">
                    1
                  </div>
                  <div>
                    <p className="text-white font-medium mb-1">Find a Discord bot invite link</p>
                    <p className="text-sm text-gray-400">Usually looks like https://discord.com/api/oauth2/authorize?client_id=...</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 ring-1 ring-blue-500/30 text-blue-400 flex items-center justify-center font-semibold">
                    2
                  </div>
                  <div>
                    <p className="text-white font-medium mb-1">Paste the entire URL</p>
                    <p className="text-sm text-gray-400">Copy and paste into the input field above</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 ring-1 ring-blue-500/30 text-blue-400 flex items-center justify-center font-semibold">
                    3
                  </div>
                  <div>
                    <p className="text-white font-medium mb-1">Click "Analyze"</p>
                    <p className="text-sm text-gray-400">Get instant security assessment and detailed breakdown</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 ring-1 ring-blue-500/30 text-blue-400 flex items-center justify-center font-semibold">
                    4
                  </div>
                  <div>
                    <p className="text-white font-medium mb-1">Review before adding</p>
                    <p className="text-sm text-gray-400">Make an informed decision about bot safety</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-xl bg-emerald-500/10 ring-1 ring-emerald-500/20 p-6">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-emerald-400 font-semibold mb-2">💡 Pro Tip</p>
                    <p className="text-sm text-gray-300">
                      If a bot asks for Administrator permission, ask the developer why. Most bots only need a handful of specific permissions to function properly.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
