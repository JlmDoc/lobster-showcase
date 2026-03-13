'use client';

import { motion } from 'framer-motion';
import { Lobster } from '@/data/lobsters';

interface LobsterCardProps {
  lobster: Lobster;
  isSelected: boolean;
  onClick: () => void;
}

export default function LobsterCard({ lobster, isSelected, onClick }: LobsterCardProps) {
  return (
    <motion.button
      onClick={onClick}
      className={`relative w-full p-4 rounded-xl border transition-all text-left ${
        isSelected
          ? 'border-2 bg-slate-800/80'
          : 'border-slate-700/50 bg-slate-800/50 hover:bg-slate-700/50 hover:border-slate-600'
      }`}
      style={{
        borderColor: isSelected ? lobster.color : undefined,
        boxShadow: isSelected ? `0 0 20px ${lobster.color}40` : undefined
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Status Indicator */}
      <div className="absolute top-2 right-2">
        <span className="flex h-2 w-2">
          <span 
            className="animate-ping absolute inline-flex h-2 w-2 rounded-full opacity-75"
            style={{ backgroundColor: lobster.color }}
          ></span>
          <span 
            className="relative inline-flex rounded-full h-2 w-2"
            style={{ backgroundColor: lobster.color }}
          ></span>
        </span>
      </div>

      {/* Emoji */}
      <div 
        className="text-4xl mb-3 p-2 rounded-lg inline-block"
        style={{ backgroundColor: `${lobster.color}20` }}
      >
        {lobster.emoji}
      </div>

      {/* Name & Role */}
      <h3 className="text-lg font-bold text-white mb-1">{lobster.name}</h3>
      <p className="text-sm text-slate-400 mb-3">{lobster.role}</p>

      {/* Skills Preview */}
      <div className="flex flex-wrap gap-1">
        {lobster.skills.slice(0, 2).map((skill) => (
          <span
            key={skill}
            className="px-2 py-0.5 rounded text-xs font-medium text-white/90"
            style={{ backgroundColor: `${lobster.color}60` }}
          >
            {skill}
          </span>
        ))}
        {lobster.skills.length > 2 && (
          <span className="px-2 py-0.5 rounded text-xs font-medium text-slate-400 bg-slate-700">
            +{lobster.skills.length - 2}
          </span>
        )}
      </div>
    </motion.button>
  );
}
