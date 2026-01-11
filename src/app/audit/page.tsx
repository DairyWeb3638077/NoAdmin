'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Shield, AlertTriangle, CheckCircle2, XCircle, TrendingUp, Users, Sparkles, RefreshCw } from 'lucide-react';

interface AuditResult {
  botName: string;
  clientId: string;
  permissions: string[];
  dangerousCount: number;
  hasAdmin: boolean;
  riskLevel: 'safe' | 'moderate' | 'risky' | 'dangerous';
}

export default function AuditPage() {
  const [serverData, setServerData] = useState('');
  const [results, setResults] = useState<AuditResult[] | null>(null);
  const [overallScore, setOverallScore] = useState<number | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const runAudit = () => {
    setIsAnalyzing(true);
    
    // Simulate analysis delay for better UX
    setTimeout(() => {
      const sampleResults: AuditResult[] = [
        {
          botName: 'MusicMaster Pro',
          clientId: '123456789012345678',
          permissions: ['connect', 'speak', 'use_voice_activation', 'send_messages', 'embed_links'],
          dangerousCount: 0,
          hasAdmin: false,
          riskLevel: 'safe',
        },
        {
          botName: 'ModBot Ultimate',
          clientId: '234567890123456789',
          permissions: ['manage_messages', 'kick_members', 'ban_members', 'moderate_members', 'view_audit_log'],
          dangerousCount: 4,
          hasAdmin: false,
          riskLevel: 'risky',
        },
        {
          botName: 'ServerHelper',
          clientId: '345678901234567890',
          permissions: ['administrator'],
          dangerousCount: 1,
          hasAdmin: true,
          riskLevel: 'dangerous',
        },
        {
          botName: 'WelcomeBot',
          clientId: '456789012345678901',
          permissions: ['send_messages', 'embed_links', 'attach_files', 'add_reactions'],
          dangerousCount: 0,
          hasAdmin: false,
          riskLevel: 'safe',
        },
        {
          botName: 'LevelUp XP',
          clientId: '567890123456789012',
          permissions: ['send_messages', 'manage_roles', 'view_channel', 'read_message_history'],
          dangerousCount: 1,
          hasAdmin: false,
          riskLevel: 'moderate',
        },
      ];

      setResults(sampleResults);
      
      const totalBots = sampleResults.length;
      const dangerousBots = sampleResults.filter((r) => r.riskLevel === 'dangerous').length;
      const riskyBots = sampleResults.filter((r) => r.riskLevel === 'risky').length;
      const moderateBots = sampleResults.filter((r) => r.riskLevel === 'moderate').length;
      
      const score = Math.max(0, 100 - (dangerousBots * 40 + riskyBots * 20 + moderateBots * 10));
      setOverallScore(score);
      setIsAnalyzing(false);
    }, 1500);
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

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return 'from-emerald-600 to-emerald-500';
    if (score >= 60) return 'from-yellow-600 to-yellow-500';
    if (score >= 40) return 'from-orange-600 to-orange-500';
    return 'from-red-600 to-red-500';
  };

  return (
    <div className="w-full bg-gray-950 min-h-screen">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative w-full py-20 sm:py-32 overflow-hidden px-4">
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 25% 25%, #3b82f6 0%, transparent 50%)' }} />
          <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 75% 75%, #10b981 0%, transparent 50%)' }} />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 ring-1 ring-blue-500/20">
              <Shield className="w-4 h-4" />
              Security Audit
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 text-white">
              Scan Your
              <span className="block mt-2 gradient-text">Server Security</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Audit all bots in your Discord server. Find over-privileged bots and security vulnerabilities.
              <span className="block mt-2 text-white font-medium">Get your security score instantly.</span>
            </p>
          </div>
        </section>

        {/* Input/Setup Section */}
        {!results && (
          <section className="max-w-4xl mx-auto px-4 pb-20">
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
              <div className="rounded-xl bg-blue-500/10 ring-1 ring-blue-500/20 p-6 mb-8">
                <h3 className="text-lg font-semibold text-blue-400 mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  How This Works
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 ring-1 ring-blue-500/30 text-blue-400 flex items-center justify-center font-semibold">
                      1
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm mb-1">Navigate to Server Settings</p>
                      <p className="text-xs text-gray-400">Go to your Discord server</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 ring-1 ring-blue-500/30 text-blue-400 flex items-center justify-center font-semibold">
                      2
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm mb-1">Find Integrations</p>
                      <p className="text-xs text-gray-400">View all installed bots</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 ring-1 ring-blue-500/30 text-blue-400 flex items-center justify-center font-semibold">
                      3
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm mb-1">Run Analysis</p>
                      <p className="text-xs text-gray-400">Get instant security report</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-white font-semibold mb-3">Server Bot Data (Optional)</label>
                <textarea
                  value={serverData}
                  onChange={(e) => setServerData(e.target.value)}
                  placeholder="Paste server bot data here, or click 'Run Demo Audit' to see an example..."
                  className="w-full bg-gray-950 ring-1 ring-white/10 text-white rounded-xl px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm transition-all"
                />
              </div>

              <button
                onClick={runAudit}
                disabled={isAnalyzing}
                className="w-full mt-6 group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:from-blue-500 hover:to-blue-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-6 h-6 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Shield className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    Run Demo Audit
                  </>
                )}
              </button>

              <p className="text-sm text-gray-500 text-center mt-4">
                This demo shows what a server audit would look like. In production, this would connect to Discord's API.
              </p>
            </div>
          </section>
        )}

        {/* Results Section */}
        {results && overallScore !== null && (
          <section className="max-w-7xl mx-auto px-4 pb-20 space-y-8">
            {/* Overall Score */}
            <div className={`rounded-2xl ring-1 p-8 ${getRiskBg(overallScore >= 80 ? 'safe' : overallScore >= 60 ? 'moderate' : overallScore >= 40 ? 'risky' : 'dangerous')}`}>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white mb-4">Server Security Score</h2>
                <div className={`text-8xl font-bold ${getScoreColor(overallScore)} mb-4`}>
                  {overallScore}<span className="text-4xl text-gray-600">/100</span>
                </div>
                <p className="text-xl text-gray-300">
                  {overallScore >= 80 && '🎉 Excellent! Your server has strong permission security.'}
                  {overallScore >= 60 && overallScore < 80 && '👍 Good, but there\'s room for improvement.'}
                  {overallScore >= 40 && overallScore < 60 && '⚠️ Fair. Several security concerns detected.'}
                  {overallScore < 40 && '🚨 Critical. Immediate action recommended.'}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-6 text-center">
                  <Users className="w-8 h-8 mx-auto mb-3 text-blue-400" />
                  <div className="text-3xl font-bold text-white mb-1">{results.length}</div>
                  <div className="text-sm text-gray-400">Total Bots</div>
                </div>
                <div className="rounded-xl bg-emerald-500/10 ring-1 ring-emerald-500/20 p-6 text-center">
                  <CheckCircle2 className="w-8 h-8 mx-auto mb-3 text-emerald-400" />
                  <div className="text-3xl font-bold text-white mb-1">
                    {results.filter((r) => r.riskLevel === 'safe').length}
                  </div>
                  <div className="text-sm text-gray-400">Safe Bots</div>
                </div>
                <div className="rounded-xl bg-orange-500/10 ring-1 ring-orange-500/20 p-6 text-center">
                  <AlertTriangle className="w-8 h-8 mx-auto mb-3 text-orange-400" />
                  <div className="text-3xl font-bold text-white mb-1">
                    {results.filter((r) => r.riskLevel === 'risky' || r.riskLevel === 'moderate').length}
                  </div>
                  <div className="text-sm text-gray-400">Risky Bots</div>
                </div>
                <div className="rounded-xl bg-red-500/10 ring-1 ring-red-500/20 p-6 text-center">
                  <XCircle className="w-8 h-8 mx-auto mb-3 text-red-400" />
                  <div className="text-3xl font-bold text-white mb-1">
                    {results.filter((r) => r.riskLevel === 'dangerous').length}
                  </div>
                  <div className="text-sm text-gray-400">Dangerous Bots</div>
                </div>
              </div>
            </div>

            {/* Bot List */}
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Bot Permission Analysis</h2>
              <div className="space-y-4">
                {results.map((bot, idx) => (
                  <div key={idx} className={`rounded-xl ring-1 p-6 ${getRiskBg(bot.riskLevel)}`}>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{bot.botName}</h3>
                        <p className="text-sm text-gray-400 font-mono">ID: {bot.clientId}</p>
                      </div>
                      <span className={`px-4 py-2 rounded-full font-semibold uppercase text-sm ring-1 ${getRiskBg(bot.riskLevel)} ${getRiskColor(bot.riskLevel)} self-start`}>
                        {bot.riskLevel}
                      </span>
                    </div>

                    {bot.hasAdmin && (
                      <div className="rounded-xl bg-red-500/20 ring-1 ring-red-500/30 p-4 mb-4">
                        <div className="flex items-start gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-red-400 font-semibold mb-1">⚠️ Administrator Permission Detected</p>
                            <p className="text-sm text-gray-300">
                              This bot has unrestricted access to your server. Consider removing and re-adding with specific permissions.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-400 mb-2">Permissions ({bot.permissions.length})</p>
                        <div className="flex flex-wrap gap-2">
                          {bot.permissions.slice(0, 4).map((perm) => (
                            <span key={perm} className="bg-white/5 ring-1 ring-white/10 px-3 py-1 rounded-full text-xs text-gray-300">
                              {perm}
                            </span>
                          ))}
                          {bot.permissions.length > 4 && (
                            <span className="bg-white/5 ring-1 ring-white/10 px-3 py-1 rounded-full text-xs text-gray-400">
                              +{bot.permissions.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400 mb-2">Risk Factors</p>
                        <div className="space-y-1">
                          {bot.dangerousCount > 0 && (
                            <p className="text-sm text-orange-400 flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4" />
                              {bot.dangerousCount} dangerous permission{bot.dangerousCount > 1 ? 's' : ''}
                            </p>
                          )}
                          {bot.hasAdmin && (
                            <p className="text-sm text-red-400 flex items-center gap-2">
                              <XCircle className="w-4 h-4" />
                              Has Administrator permission
                            </p>
                          )}
                          {!bot.hasAdmin && bot.dangerousCount === 0 && (
                            <p className="text-sm text-emerald-400 flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4" />
                              No major security concerns
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Recommendations</h2>
              <div className="space-y-4">
                {results.some((r) => r.hasAdmin) && (
                  <div className="rounded-xl bg-red-500/10 ring-1 ring-red-500/20 p-6">
                    <h3 className="text-red-400 font-semibold mb-3 flex items-center gap-2">
                      <XCircle className="w-5 h-5" />
                      🚨 Critical: Remove Administrator Permissions
                    </h3>
                    <p className="text-sm text-gray-300 mb-4">
                      {results.filter((r) => r.hasAdmin).length} bot(s) have Administrator permission. This is extremely dangerous.
                    </p>
                    <div className="rounded-lg bg-white/5 ring-1 ring-white/10 p-4">
                      <p className="text-sm font-semibold text-white mb-2">Action Steps:</p>
                      <ul className="text-sm text-gray-300 space-y-1 ml-4 list-decimal">
                        <li>Kick the bot from your server</li>
                        <li>Use our Permission Calculator to determine what it actually needs</li>
                        <li>Re-invite with minimal, specific permissions</li>
                      </ul>
                    </div>
                  </div>
                )}

                <div className="rounded-xl bg-blue-500/10 ring-1 ring-blue-500/20 p-6">
                  <h3 className="text-blue-400 font-semibold mb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    💡 Best Practices
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>Regularly audit your server's bot permissions (monthly recommended)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>Remove bots you no longer use to reduce attack surface</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>Only add bots from trusted, verified developers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>Always review permissions before clicking "Authorize"</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setResults(null);
                setOverallScore(null);
                setServerData('');
              }}
              className="w-full bg-white/5 hover:bg-white/10 ring-1 ring-white/10 text-white px-8 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              Run New Audit
            </button>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
