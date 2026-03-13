'use client';

import { motion } from 'framer-motion';
import { Lobster } from '@/data/lobsters';

interface SkillMatrixProps {
  lobsters: Lobster[];
}

// 获取所有唯一技能
function getAllSkills(lobsters: Lobster[]): string[] {
  const skillSet = new Set<string>();
  lobsters.forEach(l => l.skills.forEach(s => skillSet.add(s)));
  return Array.from(skillSet);
}

export default function SkillMatrix({ lobsters }: SkillMatrixProps) {
  const allSkills = getAllSkills(lobsters);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mt-8"
    >
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span>📊</span>
        技能覆盖矩阵
      </h2>
      
      <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-900/50">
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400 border-b border-slate-700">
                  技能
                </th>
                {lobsters.map((l) => (
                  <th 
                    key={l.id} 
                    className="px-3 py-3 text-center text-sm font-medium border-b border-slate-700"
                    style={{ color: l.color }}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-lg">{l.emoji}</span>
                      <span className="text-xs">{l.name.replace('虾宝', '')}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allSkills.map((skill, rowIdx) => (
                <tr 
                  key={skill}
                  className={rowIdx % 2 === 0 ? 'bg-slate-800/30' : 'bg-slate-800/10'}
                >
                  <td className="px-4 py-2 text-sm text-slate-300 border-b border-slate-700/50">
                    {skill}
                  </td>
                  {lobsters.map((l) => {
                    const hasSkill = l.skills.includes(skill);
                    return (
                      <td 
                        key={l.id}
                        className="px-3 py-2 text-center border-b border-slate-700/50"
                      >
                        {hasSkill ? (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-4 h-4 rounded-full mx-auto"
                            style={{ backgroundColor: l.color }}
                          />
                        ) : (
                          <div className="w-4 h-4 rounded-full mx-auto bg-slate-700/50" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
