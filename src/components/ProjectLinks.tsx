'use client';

import { motion } from 'framer-motion';
import { Project } from '@/data/lobsters';

interface ProjectLinksProps {
  projects: Project[];
}

const projectIcons: Record<string, string> = {
  'lobster-blog': '📝',
  'lobster-console': '🎛️',
  'lobster-dispatcher': '📤',
  'lobster-flow': '🔄',
  'lobster-radar': '📡',
  'lobster-vault': '📚',
};

const projectColors: Record<string, string> = {
  'lobster-blog': '#3B82F6',
  'lobster-console': '#8B5CF6',
  'lobster-dispatcher': '#F59E0B',
  'lobster-flow': '#10B981',
  'lobster-radar': '#EF4444',
  'lobster-vault': '#6366F1',
};

export default function ProjectLinks({ projects }: ProjectLinksProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span>🚀</span>
          快速入口
        </h2>
        <p className="text-slate-400 text-sm">
          龙虾帝国项目矩阵
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project, index) => {
          const icon = projectIcons[project.name] || '📦';
          const color = projectColors[project.name] || '#64748b';
          
          return (
            <motion.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group block p-6 rounded-xl border border-slate-700/50 bg-slate-800/50 hover:bg-slate-700/50 transition-all"
              style={{
                borderLeftColor: color,
                borderLeftWidth: '4px'
              }}
            >
              <div className="flex items-start gap-4">
                <div 
                  className="text-3xl p-3 rounded-xl"
                  style={{ backgroundColor: `${color}20` }}
                >
                  {icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-1">
                    {project.name}
                  </h3>
                  <p className="text-slate-400 text-sm mb-2">{project.description}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="px-2 py-0.5 rounded bg-slate-700">Vercel</span>
                    <span>→</span>
                    <span className="text-slate-400 truncate max-w-[150px]">
                      {project.url.replace('https://', '')}
                    </span>
                  </div>
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8"
      >
        {[
          { label: '项目总数', value: projects.length, icon: '📦' },
          { label: '在线服务', value: projects.length, icon: '✅' },
          { label: '龙虾成员', value: 10, icon: '🦞' },
          { label: '协作流程', value: 5, icon: '🔄' },
        ].map((stat, index) => (
          <div
            key={stat.label}
            className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 text-center"
          >
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-sm text-slate-400">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
