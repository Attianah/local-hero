'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Hero, CATEGORY_CONFIG } from '@/lib/mock-data';
import TrustRing from './TrustRing';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface HeroCardProps {
  hero: Hero | null;
  onClose: () => void;
  onBarterRequest: (hero: Hero) => void;
  isMobile: boolean;
}

export default function HeroCard({
  hero,
  onClose,
  onBarterRequest,
  isMobile,
}: HeroCardProps) {
  if (!hero) return null;

  const primaryCategory = hero.skillsOffered[0]?.category || 'technical';
  const config = CATEGORY_CONFIG[primaryCategory];

  // Mobile: Bottom sheet
  if (isMobile) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl shadow-2xl max-h-[75vh] overflow-y-auto"
        >
          {/* Drag handle */}
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-10 h-1 bg-gray-300 rounded-full" />
          </div>
          <HeroCardContent
            hero={hero}
            config={config}
            onClose={onClose}
            onBarterRequest={onBarterRequest}
          />
        </motion.div>
      </AnimatePresence>
    );
  }

  // Desktop: Side panel
  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="absolute top-0 right-0 h-full w-[400px] z-30 bg-white shadow-2xl overflow-y-auto border-l border-gray-100"
      >
        <HeroCardContent
          hero={hero}
          config={config}
          onClose={onClose}
          onBarterRequest={onBarterRequest}
        />
      </motion.div>
    </AnimatePresence>
  );
}

function HeroCardContent({
  hero,
  config,
  onClose,
  onBarterRequest,
}: {
  hero: Hero;
  config: { color: string; bgColor: string; label: string };
  onClose: () => void;
  onBarterRequest: (hero: Hero) => void;
}) {
  return (
    <div className="p-6">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
      >
        <X size={16} className="text-gray-500" />
      </button>

      {/* Profile header */}
      <div className="flex items-start gap-4 mb-6">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-lg shrink-0"
          style={{ backgroundColor: config.color }}
        >
          {hero.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-bold text-gray-900 truncate">
            {hero.name}
          </h2>
          <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-0.5">
            <MapPin size={14} style={{ color: config.color }} />
            <span>{hero.neighborhood}</span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Badge
              variant="secondary"
              className="text-xs"
              style={{ backgroundColor: config.bgColor, color: config.color }}
            >
              {config.label}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <CheckCircle2 size={12} />
              <span>{hero.completedBarters} barters</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Score & Vouches */}
      <div className="flex items-center gap-6 p-4 bg-gray-50 rounded-xl mb-6">
        <div className="flex flex-col items-center">
          <TrustRing score={hero.trustScore} size={56} strokeWidth={4} />
          <span className="text-xs text-gray-500 mt-1">Trust Score</span>
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1">
              {[...Array(Math.min(hero.vouches, 5))].map((_, i) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-bold text-white"
                  style={{
                    backgroundColor: ['#4F46E5', '#E2725B', '#9333EA', '#0891B2', '#16A34A'][i],
                  }}
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-700">
              {hero.vouches}
            </span>
          </div>
          <span className="text-xs text-gray-500">
            Neighbors have vouched for {hero.name.split(' ')[0]}
          </span>
        </div>
      </div>

      {/* Bio */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">About</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{hero.bio}</p>
      </div>

      {/* Skills Offered */}
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
          <Star size={14} className="text-[#E2725B]" />
          Skills Offered
        </h3>
        <div className="flex flex-wrap gap-2">
          {hero.skillsOffered.map((skill) => {
            const skillConfig = CATEGORY_CONFIG[skill.category];
            return (
              <Badge
                key={skill.name}
                variant="outline"
                className="text-xs py-1 px-2.5"
                style={{
                  borderColor: skillConfig.color,
                  color: skillConfig.color,
                  backgroundColor: skillConfig.bgColor,
                }}
              >
                {skill.name}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Skills Wanted */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
          <ArrowRight size={14} className="text-[#4F46E5]" />
          Skills Wanted
        </h3>
        <div className="flex flex-wrap gap-2">
          {hero.skillsWanted.map((skill) => {
            const skillConfig = CATEGORY_CONFIG[skill.category];
            return (
              <Badge
                key={skill.name}
                variant="outline"
                className="text-xs py-1 px-2.5 border-dashed"
                style={{
                  borderColor: skillConfig.color,
                  color: skillConfig.color,
                }}
              >
                {skill.name}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Barter Button */}
      <Button
        onClick={() => onBarterRequest(hero)}
        className="w-full py-6 text-base font-semibold rounded-xl"
        style={{
          backgroundColor: '#4F46E5',
        }}
        onMouseEnter={(e) => {
          (e.target as HTMLElement).style.backgroundColor = '#4338CA';
        }}
        onMouseLeave={(e) => {
          (e.target as HTMLElement).style.backgroundColor = '#4F46E5';
        }}
      >
        <ArrowRight size={18} className="mr-2" />
        Propose a Barter
      </Button>
    </div>
  );
}
