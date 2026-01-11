'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { decodePermissionValue, analyzePermissionRisk, parseInviteUrl, DISCORD_PERMISSIONS } from '@/lib/permissions';
import { Award, Plus, X, CheckCircle2, XCircle, AlertTriangle, Sparkles, ArrowRight, Shield } from 'lucide-react';

interface Bot {
  id: string;
  name: string;
  inviteUrl: string;
  permissions: string[];
  permissionValue: number;
  risk: ReturnType<typeof analyzePermissionRisk>;
}

export default function BotComparisonPage() {
  const [bots, setBots] = useState<Bot[]>([]);
  const [newBotUrl, setNewBotUrl] = useState('');
  const [newBotName, setNewBotName] = useState('');
  const [error, setError] = useState('');

  const addBot = () => {
    setError('');
    
    if (!newBotName.trim()) {
      setError('Please enter a bot name');
      return;
    }

    if (!newBotUrl.trim()) {
      setError('Please enter an invite URL');
      return;
    }

    const parsed = parseInviteUrl(newBotUrl);
    if (!parsed || !parsed.permissions) {
      setError('Invalid invite URL');
      return;
    }

    const permissions = decodePermissionValue(parsed.permissions);
    const risk = analyzePermissionRisk(permissions);

    const newBot: Bot = {
      id: Date.now().toString(),
      name: newBotName,
      inviteUrl: newBotUrl,
      permissions,
      permissionValue: parsed.permissions,
      risk
    };

    setBots([...bots, newBot]);
    setNewBotName('');
    setNewBotUrl('');
  };

  const removeBot = (id: string) => {
    setBots(bots.filter(b => b.id !== id));
  };

  const allPermissions = Array.from(
    new Set(bots.flatMap(b => b.permissions))
  ).sort();

  const hasPermission = (bot: Bot, permission: string) => {
    return bot.permissions.includes(permission);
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
        {/* Hero */}
        <section className="relative w-full py-20 sm:py-32 overflow-hidden px-4">
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 25% 25%, #ec4899 0%, transparent 50%)' }} />
          <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 75% 75%, #8b5cf6 0%, transparent 50%)' }} />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-pink-500/10 px-4 py-2 text-sm font-medium text-pink-400 ring-1 ring-pink-500/20">
              <Award className="w-4 h-4" />
              Side-by-Side Analysis
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 text-white">
              Compare Bots
              <span className="block mt-2 gradient-text">Before You Choose</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Add multiple bot invite URLs to compare permissions, risk levels, and features side-by-side.
              <span className="block mt-2 text-white font-medium">Make informed decisions.</span>
            </p>
          </div>
        </section>

        {/* Add Bot Section */}
        <section className="max-w-6xl mx-auto px-4 pb-8">
          <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-blue-400" />
              Add Bot to Compare
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Bot name (e.g., MusicBot Pro)"
                value={newBotName}
                onChange={(e) => setNewBotName(e.target.value)}
                className="bg-gray-950 ring-1 ring-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              <input
                type="text"
                placeholder="Invite URL (https://discord.com/...)"
                value={newBotUrl}
                onChange={(e) => setNewBotUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addBot()}
                className="md:col-span-2 bg-gray-950 ring-1 ring-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>

            {error && (
              <div className="mt-3 rounded-lg bg-red-500/10 ring-1 ring-red-500/20 p-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            <button
              onClick={addBot}
              className="mt-4 w-full group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:from-blue-500 hover:to-blue-400 transition-all duration-300"
            >
              <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Add Bot to Comparison
            </button>
          </div>
        </section>

        {/* Comparison View */}
        {bots.length === 0 ? (
          <section className="max-w-4xl mx-auto px-4 pb-20">
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-12 text-center">
              <div className="inline-flex p-6 rounded-2xl bg-pink-500/20 ring-1 ring-pink-500/30 mb-6">
                <Award className="w-16 h-16 text-pink-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">No Bots Added Yet</h3>
              <p className="text-gray-400 max-w-md mx-auto mb-6">
                Add 2 or more bot invite URLs above to start comparing permissions, security risks, and features.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto text-sm text-gray-400">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Compare permissions</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Analyze risk levels</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>See differences</span>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="max-w-7xl mx-auto px-4 pb-20 space-y-8">
            {/* Bot Cards Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bots.map((bot) => (
                <div key={bot.id} className={`rounded-2xl ring-1 p-6 ${getRiskBg(bot.risk.level)}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{bot.name}</h3>
                      <p className={`text-sm font-semibold uppercase ${getRiskColor(bot.risk.level)}`}>
                        {bot.risk.level}
                      </p>
                    </div>
                    <button
                      onClick={() => removeBot(bot.id)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 ring-1 ring-white/10 hover:ring-red-500/30 transition-all"
                    >
                      <X className="w-4 h-4 text-gray-400 hover:text-red-400" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Risk Score</p>
                      <p className={`text-2xl font-bold ${getRiskColor(bot.risk.level)}`}>
                        {bot.risk.score}<span className="text-gray-600">/100</span>
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 mb-1">Permissions</p>
                      <p className="text-2xl font-bold text-white">{bot.permissions.length}</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 mb-1">Dangerous Perms</p>
                      <p className="text-2xl font-bold text-red-400">
                        {bot.permissions.filter(p => DISCORD_PERMISSIONS.find(perm => perm.id === p)?.dangerous).length}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed Comparison Table */}
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 overflow-hidden">
              <div className="p-6 border-b border-white/10">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Shield className="w-6 h-6 text-blue-400" />
                  Permission Comparison
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-4 text-sm font-semibold text-gray-400 sticky left-0 bg-gray-950 z-10">
                        Permission
                      </th>
                      {bots.map((bot) => (
                        <th key={bot.id} className="text-center p-4 text-sm font-semibold text-white min-w-[150px]">
                          {bot.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {allPermissions.map((permission, idx) => {
                      const perm = DISCORD_PERMISSIONS.find(p => p.id === permission);
                      return (
                        <tr key={permission} className={idx % 2 === 0 ? 'bg-white/5' : ''}>
                          <td className="p-4 text-sm text-gray-300 sticky left-0 bg-gray-950 z-10">
                            <div className="flex items-center gap-2">
                              <span>{perm?.name || permission}</span>
                              {perm?.dangerous && (
                                <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400">
                                  Risky
                                </span>
                              )}
                            </div>
                          </td>
                          {bots.map((bot) => (
                            <td key={bot.id} className="p-4 text-center">
                              {hasPermission(bot, permission) ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400 mx-auto" />
                              ) : (
                                <XCircle className="w-5 h-5 text-gray-600 mx-auto" />
                              )}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Winner Recommendation */}
            {bots.length >= 2 && (
              <div className="rounded-2xl bg-gradient-to-br from-emerald-600/20 to-blue-600/20 ring-1 ring-white/10 p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-yellow-400" />
                  Recommendation
                </h2>

                {(() => {
                  const safest = bots.reduce((prev, current) => 
                    current.risk.score < prev.risk.score ? current : prev
                  );

                  return (
                    <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-4 rounded-xl bg-emerald-500/20 ring-1 ring-emerald-500/30">
                          <Award className="w-8 h-8 text-emerald-400" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-white mb-2">Best Choice: {safest.name}</h3>
                          <p className="text-gray-300 mb-4">
                            This bot has the lowest risk score ({safest.risk.score}/100) and requests {safest.permissions.length} permissions.
                            It follows security best practices with minimal dangerous permissions.
                          </p>
                          <div className="flex flex-wrap gap-3">
                            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-sm ring-1 ring-emerald-500/30">
                              ✓ Lowest risk
                            </span>
                            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm ring-1 ring-blue-500/30">
                              ✓ Minimal permissions
                            </span>
                            {safest.permissions.filter(p => DISCORD_PERMISSIONS.find(perm => perm.id === p)?.dangerous).length === 0 && (
                              <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm ring-1 ring-purple-500/30">
                                ✓ No dangerous perms
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
