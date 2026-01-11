'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { TrendingUp, Shield, AlertTriangle, CheckCircle2, XCircle, Users, Lock, Eye, Award, Zap, Sparkles, ChevronRight, Calendar } from 'lucide-react';

interface SecurityMetric {
  category: string;
  score: number;
  maxScore: number;
  status: 'excellent' | 'good' | 'fair' | 'poor';
  issues: string[];
  recommendations: string[];
}

export default function SecurityScorePage() {
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState<{
    overallScore: number;
    grade: string;
    metrics: SecurityMetric[];
    timestamp: Date;
  } | null>(null);

  const runSecurityScan = () => {
    setIsScanning(true);
    
    setTimeout(() => {
      const metrics: SecurityMetric[] = [
        {
          category: 'Bot Permissions',
          score: 75,
          maxScore: 100,
          status: 'good',
          issues: ['1 bot with excessive permissions', 'Consider reviewing role permissions'],
          recommendations: ['Remove Administrator from ModBot', 'Use specific permissions instead']
        },
        {
          category: 'Role Hierarchy',
          score: 90,
          maxScore: 100,
          status: 'excellent',
          issues: [],
          recommendations: ['Well-structured hierarchy', 'Continue current practices']
        },
        {
          category: 'Channel Security',
          score: 60,
          maxScore: 100,
          status: 'fair',
          issues: ['3 public channels with sensitive content', '2 channels without proper permissions'],
          recommendations: ['Review channel visibility', 'Add permission overrides']
        },
        {
          category: 'Webhook Management',
          score: 85,
          maxScore: 100,
          status: 'excellent',
          issues: [],
          recommendations: ['Regular webhook audits recommended']
        },
        {
          category: 'Member Permissions',
          score: 70,
          maxScore: 100,
          status: 'good',
          issues: ['Some members have elevated permissions'],
          recommendations: ['Review @everyone permissions', 'Audit member roles quarterly']
        }
      ];

      const totalScore = metrics.reduce((sum, m) => sum + m.score, 0);
      const overallScore = Math.round(totalScore / metrics.length);
      
      let grade = 'F';
      if (overallScore >= 90) grade = 'A+';
      else if (overallScore >= 85) grade = 'A';
      else if (overallScore >= 80) grade = 'B+';
      else if (overallScore >= 75) grade = 'B';
      else if (overallScore >= 70) grade = 'C+';
      else if (overallScore >= 65) grade = 'C';
      else if (overallScore >= 60) grade = 'D';

      setResults({
        overallScore,
        grade,
        metrics,
        timestamp: new Date()
      });
      setIsScanning(false);
    }, 2500);
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-400';
    if (score >= 70) return 'text-yellow-400';
    if (score >= 50) return 'text-orange-400';
    return 'text-red-400';
  };

  const getScoreBg = (score: number) => {
    if (score >= 85) return 'bg-emerald-500/10 ring-emerald-500/20';
    if (score >= 70) return 'bg-yellow-500/10 ring-yellow-500/20';
    if (score >= 50) return 'bg-orange-500/10 ring-orange-500/20';
    return 'bg-red-500/10 ring-red-500/20';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'excellent': return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
      case 'good': return <CheckCircle2 className="w-5 h-5 text-blue-400" />;
      case 'fair': return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
      case 'poor': return <XCircle className="w-5 h-5 text-red-400" />;
    }
  };

  return (
    <div className="w-full bg-gray-950 min-h-screen">
      <Header />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="relative w-full py-20 sm:py-32 overflow-hidden px-4">
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 25% 25%, #10b981 0%, transparent 50%)' }} />
          <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 75% 75%, #3b82f6 0%, transparent 50%)' }} />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 ring-1 ring-emerald-500/20">
              <TrendingUp className="w-4 h-4" />
              Advanced Analytics
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 text-white">
              Server Security
              <span className="block mt-2 gradient-text">Score Card</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Get a comprehensive security rating across 5 critical categories.
              <span className="block mt-2 text-white font-medium">Track improvements over time.</span>
            </p>

            {/* Feature Highlights */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                { icon: Shield, label: '5 Categories', color: 'blue' },
                { icon: Award, label: 'Letter Grade', color: 'purple' },
                { icon: TrendingUp, label: 'Trend Analysis', color: 'emerald' },
                { icon: Calendar, label: 'Track Progress', color: 'amber' },
              ].map((item, idx) => (
                <div key={idx} className="rounded-xl bg-white/5 ring-1 ring-white/10 p-4 text-center">
                  <item.icon className={`w-6 h-6 text-${item.color}-400 mx-auto mb-2`} />
                  <p className="text-xs text-gray-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {!results ? (
          /* Scan Prompt */
          <section className="max-w-4xl mx-auto px-4 pb-20">
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
              <div className="text-center mb-8">
                <div className="inline-flex p-6 rounded-2xl bg-emerald-500/20 ring-1 ring-emerald-500/30 mb-6">
                  <TrendingUp className="w-16 h-16 text-emerald-400" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Check Your Score?</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  Our comprehensive scan analyzes your server across multiple security dimensions and provides actionable insights.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  { icon: Shield, title: 'Bot Analysis', desc: 'Review all bot permissions' },
                  { icon: Users, title: 'Role Security', desc: 'Check hierarchy & access' },
                  { icon: Lock, title: 'Channel Protection', desc: 'Audit visibility settings' },
                ].map((feature, idx) => (
                  <div key={idx} className="text-center p-6 rounded-xl bg-white/5 ring-1 ring-white/10">
                    <feature.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                    <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-400">{feature.desc}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={runSecurityScan}
                disabled={isScanning}
                className="w-full group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-8 py-4 font-semibold text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:from-emerald-500 hover:to-emerald-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
              >
                {isScanning ? (
                  <>
                    <Zap className="w-6 h-6 animate-pulse" />
                    Scanning Security...
                  </>
                ) : (
                  <>
                    <TrendingUp className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    Run Security Scan
                  </>
                )}
              </button>

              <p className="text-sm text-gray-500 text-center mt-4">
                Demo scan - In production, this would analyze your actual server data
              </p>
            </div>
          </section>
        ) : (
          /* Results */
          <section className="max-w-7xl mx-auto px-4 pb-20 space-y-8">
            {/* Overall Score Card */}
            <div className={`rounded-2xl ring-1 p-8 ${getScoreBg(results.overallScore)}`}>
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                  <h2 className="text-3xl font-bold text-white mb-2">Overall Security Score</h2>
                  <p className="text-gray-400">
                    Scanned on {results.timestamp.toLocaleDateString()} at {results.timestamp.toLocaleTimeString()}
                  </p>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <div className={`text-8xl font-bold ${getScoreColor(results.overallScore)}`}>
                      {results.overallScore}
                    </div>
                    <div className="text-sm text-gray-400 mt-2">out of 100</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-6xl font-bold ${getScoreColor(results.overallScore)}`}>
                      {results.grade}
                    </div>
                    <div className="text-sm text-gray-400 mt-2">Letter Grade</div>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-8">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>Security Level</span>
                  <span>{results.overallScore >= 85 ? 'Excellent' : results.overallScore >= 70 ? 'Good' : results.overallScore >= 50 ? 'Fair' : 'Needs Improvement'}</span>
                </div>
                <div className="h-3 bg-gray-900 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ${
                      results.overallScore >= 85 ? 'bg-gradient-to-r from-emerald-600 to-emerald-500' :
                      results.overallScore >= 70 ? 'bg-gradient-to-r from-yellow-600 to-yellow-500' :
                      results.overallScore >= 50 ? 'bg-gradient-to-r from-orange-600 to-orange-500' :
                      'bg-gradient-to-r from-red-600 to-red-500'
                    }`}
                    style={{ width: `${results.overallScore}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10 p-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Eye className="w-6 h-6 text-blue-400" />
                Category Breakdown
              </h2>
              <div className="space-y-6">
                {results.metrics.map((metric, idx) => (
                  <div key={idx} className={`rounded-xl ring-1 p-6 ${getScoreBg(metric.score)}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(metric.status)}
                        <div>
                          <h3 className="text-lg font-bold text-white">{metric.category}</h3>
                          <p className="text-sm text-gray-400">{metric.status.charAt(0).toUpperCase() + metric.status.slice(1)} performance</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-3xl font-bold ${getScoreColor(metric.score)}`}>
                          {metric.score}
                        </div>
                        <div className="text-sm text-gray-500">/ {metric.maxScore}</div>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="mb-4">
                      <div className="h-2 bg-gray-900 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all ${
                            metric.score >= 85 ? 'bg-emerald-500' :
                            metric.score >= 70 ? 'bg-yellow-500' :
                            metric.score >= 50 ? 'bg-orange-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${(metric.score / metric.maxScore) * 100}%` }}
                        />
                      </div>
                    </div>

                    {metric.issues.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-400 mb-2">Issues Found:</h4>
                        <ul className="space-y-1">
                          {metric.issues.map((issue, i) => (
                            <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                              <AlertTriangle className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                              <span>{issue}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 mb-2">Recommendations:</h4>
                      <ul className="space-y-1">
                        {metric.recommendations.map((rec, i) => (
                          <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Items */}
            <div className="rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 ring-1 ring-white/10 p-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-yellow-400" />
                Priority Actions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { priority: 'High', action: 'Remove Administrator from 1 bot', link: '/audit' },
                  { priority: 'Medium', action: 'Review 3 public channel permissions', link: '/tools/channel-debugger' },
                  { priority: 'Medium', action: 'Audit member roles', link: '/tools/role-visualizer' },
                  { priority: 'Low', action: 'Schedule quarterly security review', link: '/education' },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.link}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/5 ring-1 ring-white/10 hover:ring-white/20 hover:bg-white/10 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        item.priority === 'High' ? 'bg-red-500/20 text-red-400' :
                        item.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {item.priority}
                      </span>
                      <span className="text-white">{item.action}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </a>
                ))}
              </div>
            </div>

            <button
              onClick={() => setResults(null)}
              className="w-full bg-white/5 hover:bg-white/10 ring-1 ring-white/10 text-white px-8 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" />
              Run New Scan
            </button>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
