'use client';

import { motion } from 'framer-motion';
import {
  Wrench,
  UtensilsCrossed,
  Palette,
  BookOpen,
  Heart,
  LayoutGrid,
} from 'lucide-react';
import { type SkillCategory, CATEGORY_CONFIG } from '@/lib/mock-data';

const CATEGORY_ICONS: Record<SkillCategory | 'all', React.ReactNode> = {
  all: <LayoutGrid size={16} />,
  technical: <Wrench size={16} />,
  domestic: <UtensilsCrossed size={16} />,
  arts: <Palette size={16} />,
  education: <BookOpen size={16} />,
  health: <Heart size={16} />,
};

interface SkillFilterBarProps {
  activeCategory: SkillCategory | 'all';
  onCategoryChange: (category: SkillCategory | 'all') => void;
}

export default function SkillFilterBar({
  activeCategory,
  onCategoryChange,
}: SkillFilterBarProps) {
  const categories: (SkillCategory | 'all')[] = [
    'all',
    'technical',
    'domestic',
    'arts',
    'education',
    'health',
  ];

  return (
    <div className="w-full overflow-x-auto scrollbar-hide">
      <div className="flex gap-2 px-1 pb-1 min-w-max">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          const config = cat === 'all' ? null : CATEGORY_CONFIG[cat];

          return (
            <motion.button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold
                transition-all duration-200 whitespace-nowrap
                ${
                  isActive
                    ? cat === 'all'
                      ? 'bg-[#4F46E5] text-white shadow-lg shadow-[#4F46E5]/30'
                      : 'text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200 shadow-sm'
                }
              `}
              style={
                isActive && cat !== 'all' && config
                  ? {
                      backgroundColor: config.color,
                      boxShadow: `0 4px 14px ${config.color}40`,
                    }
                  : undefined
              }
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span
                className={
                  isActive
                    ? 'text-white'
                    : cat === 'all'
                    ? 'text-gray-400'
                    : ''
                }
                style={
                  !isActive && config ? { color: config.color } : undefined
                }
              >
                {CATEGORY_ICONS[cat]}
              </span>
              <span>
                {cat === 'all' ? 'All Skills' : config?.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
