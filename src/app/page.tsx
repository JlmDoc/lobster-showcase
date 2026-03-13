'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { lobsters, projects, workflowExample, Lobster } from '@/data/lobsters';
import LobsterCard from '@/components/LobsterCard';
import SkillMatrix from '@/components/SkillMatrix';
import WorkflowFlow from '@/components/WorkflowFlow';
import ProjectLinks from '@/components/ProjectLinks';

export default function Home() {
  const [selectedLobster, setSelectedLobster] = useState<Lobster | null>(null);
  const [activeTab, setActiveTab] = useState<'matrix' | 'flow' | 'projects'>('matrix');

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-4xl">🦞</span>
              <div>
                <h1 className="text-2xl font-bold text-white">龙虾军团</h1>
                <p className="text-slate-400 text-sm">Lobster Army Showcase</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-green-400 text-sm font-medium">系统在线</span>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="border-b border-slate-700/50 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1">
            {[
              { id: 'matrix' as const, label: '能力矩阵', icon: '📊' },
              { id: 'flow' as const, label: '协作流程', icon: '🔄' },
              { id: 'projects' as const, label: '快速入口', icon: '🚀' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-medium transition-all ${
                  activeTab === tab.id
                    ? 'text-white bg-slate-700/50 border-b-2 border-red-500'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/30'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'matrix' && (
            <motion.div
              key="matrix"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Lobster Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
                {lobsters.map((lobster, index) => (
                  <motion.div
                    key={lobster.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <LobsterCard
                      lobster={lobster}
                      isSelected={selectedLobster?.id === lobster.id}
                      onClick={() => setSelectedLobster(
                        selectedLobster?.id === lobster.id ? null : lobster
                      )}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Selected Lobster Detail */}
              <AnimatePresence>
                {selectedLobster && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                      <div className="flex items-start gap-6">
                        <div 
                          className="text-6xl p-4 rounded-xl"
                          style={{ backgroundColor: `${selectedLobster.color}20` }}
                        >
                          {selectedLobster.emoji}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-white mb-2">
                            {selectedLobster.name}
                            <span className="text-slate-400 text-lg ml-3">
                              {selectedLobster.role}
                            </span>
                          </h3>
                          <p className="text-slate-300 mb-4">{selectedLobster.description}</p>
                          
                          <div className="mb-4">
                            <h4 className="text-sm font-medium text-slate-400 mb-2">核心技能</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedLobster.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="px-3 py-1 rounded-full text-sm font-medium text-white"
                                  style={{ backgroundColor: selectedLobster.color }}
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-sm font-medium text-slate-400 mb-2">工作示例</h4>
                            <div className="bg-slate-900/50 rounded-lg p-3">
                              {selectedLobster.examples.map((example, i) => (
                                <p key={i} className="text-slate-300 text-sm font-mono">
                                  {example}
                                </p>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Skill Matrix */}
              <SkillMatrix lobsters={lobsters} />
            </motion.div>
          )}

          {activeTab === 'flow' && (
            <motion.div
              key="flow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <WorkflowFlow workflow={workflowExample} lobsters={lobsters} />
            </motion.div>
          )}

          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectLinks projects={projects} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 bg-slate-900/80 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <span>🦞 龙虾帝国</span>
              <span className="text-slate-600">|</span>
              <span>Powered by Next.js + Framer Motion</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://github.com/JlmDoc" className="hover:text-white transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
