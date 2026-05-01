'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, Sparkles, Menu, X } from 'lucide-react';
import dynamic from 'next/dynamic';
import { heroes, type Hero, type SkillCategory } from '@/lib/mock-data';
import SkillFilterBar from '@/components/local/SkillFilterBar';
import HeroCard from '@/components/local/HeroCard';
import BarterModal from '@/components/local/BarterModal';
import { useIsMobile } from '@/hooks/use-mobile';
import { Badge } from '@/components/ui/badge';

// Dynamically import MapComponent to avoid SSR issues with Leaflet
const MapComponent = dynamic(() => import('@/components/map/MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-8 h-8 border-3 border-[#4F46E5] border-t-transparent rounded-full"
        />
        <span className="text-sm text-gray-500 font-medium">Loading map&hellip;</span>
      </div>
    </div>
  ),
});

export default function Home() {
  const [selectedHero, setSelectedHero] = useState<Hero | null>(null);
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'all'>('all');
  const [barterHero, setBarterHero] = useState<Hero | null>(null);
  const [isBarterOpen, setIsBarterOpen] = useState(false);
  const [showHeroList, setShowHeroList] = useState(false);
  const isMobile = useIsMobile();

  const handleHeroSelect = useCallback((hero: Hero) => {
    setSelectedHero(hero);
    setShowHeroList(false);
  }, []);

  const handleCloseHero = useCallback(() => {
    setSelectedHero(null);
  }, []);

  const handleBarterRequest = useCallback((hero: Hero) => {
    setBarterHero(hero);
    setIsBarterOpen(true);
  }, []);

  const handleCloseBarter = useCallback(() => {
    setIsBarterOpen(false);
    setTimeout(() => setBarterHero(null), 300);
  }, []);

  // Filter heroes by active category
  const filteredHeroes =
    activeCategory === 'all'
      ? heroes
      : heroes.filter((h) =>
          h.skillsOffered.some((s) => s.category === activeCategory)
        );

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#F9FAFB]">
      {/* Top Navigation Bar */}
      <header className="relative z-20 bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo & Title */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#4F46E5] rounded-xl flex items-center justify-center shadow-md shadow-[#4F46E5]/30">
              <Sparkles size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 leading-tight tracking-tight">
                Local Hero
              </h1>
              <p className="text-[10px] text-gray-400 font-medium leading-tight">
                Skill Bartering Platform
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <MapPin size={14} className="text-[#E2725B]" />
              <span className="font-semibold text-gray-700">{heroes.length}</span>
              <span>Heroes</span>
            </div>
            <div className="w-px h-4 bg-gray-200" />
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <Users size={14} className="text-[#4F46E5]" />
              <span className="font-semibold text-gray-700">
                {heroes.reduce((acc, h) => acc + h.completedBarters, 0)}
              </span>
              <span>Barters</span>
            </div>
          </div>

          {/* Hero List Toggle (mobile) */}
          <button
            onClick={() => setShowHeroList(!showHeroList)}
            className="sm:hidden p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            {showHeroList ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Skill Filter Bar */}
        <div className="px-4 pb-3">
          <SkillFilterBar
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden">
        {/* Map */}
        <div className="absolute inset-0 z-0">
          <MapComponent
            heroes={heroes}
            onHeroSelect={handleHeroSelect}
            selectedHeroId={selectedHero?.id || null}
            activeCategory={activeCategory}
          />
        </div>

        {/* Desktop: Hero list sidebar toggle */}
        {!isMobile && (
          <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="absolute top-4 left-4 z-20"
          >
            <button
              onClick={() => setShowHeroList(!showHeroList)}
              className="bg-white rounded-xl shadow-lg px-4 py-2.5 flex items-center gap-2 hover:shadow-xl transition-shadow border border-gray-100"
            >
              <Users size={16} className="text-[#4F46E5]" />
              <span className="text-sm font-semibold text-gray-700">
                {filteredHeroes.length} Heroes
              </span>
              <Badge
                variant="secondary"
                className="text-[10px] bg-[#4F46E5]/10 text-[#4F46E5]"
              >
                {activeCategory === 'all' ? 'All' : activeCategory}
              </Badge>
            </button>
          </motion.div>
        )}

        {/* Hero List Panel (Desktop) */}
        <AnimatePresence>
          {!isMobile && showHeroList && (
            <motion.div
              initial={{ x: -320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -320, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="absolute top-16 left-4 bottom-4 w-[300px] z-20 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100"
            >
              <div className="p-4 border-b border-gray-100">
                <h3 className="text-sm font-bold text-gray-900">
                  Heroes Nearby
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  {filteredHeroes.length} people ready to barter
                </p>
              </div>
              <div className="overflow-y-auto max-h-[calc(100%-64px)]">
                {filteredHeroes.map((hero, index) => {
                  const primaryCat = hero.skillsOffered[0]?.category || 'technical';
                  const catConfig = {
                    technical: { color: '#4F46E5', bgColor: '#EEF2FF' },
                    domestic: { color: '#E2725B', bgColor: '#FFF1EE' },
                    arts: { color: '#9333EA', bgColor: '#FAF5FF' },
                    education: { color: '#0891B2', bgColor: '#ECFEFF' },
                    health: { color: '#16A34A', bgColor: '#F0FDF4' },
                  }[primaryCat];

                  return (
                    <motion.button
                      key={hero.id}
                      onClick={() => handleHeroSelect(hero)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`w-full text-left p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors ${
                        selectedHero?.id === hero.id ? 'bg-[#4F46E5]/5 border-l-4' : ''
                      }`}
                      style={
                        selectedHero?.id === hero.id
                          ? { borderLeftColor: catConfig.color }
                          : undefined
                      }
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0"
                          style={{ backgroundColor: catConfig.color }}
                        >
                          {hero.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate">
                            {hero.name}
                          </p>
                          <p className="text-xs text-gray-400 truncate">
                            {hero.skillsOffered[0]?.name}
                            {hero.skillsOffered.length > 1 &&
                              ` +${hero.skillsOffered.length - 1}`}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <div
                            className="text-xs font-bold"
                            style={{ color: catConfig.color }}
                          >
                            {hero.trustScore}%
                          </div>
                          <div className="text-[10px] text-gray-400">
                            {hero.vouches} vouches
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile: Hero List Overlay */}
        <AnimatePresence>
          {isMobile && showHeroList && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowHeroList(false)}
                className="absolute inset-0 bg-black/30 z-20 backdrop-blur-sm"
              />
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="absolute bottom-0 left-0 right-0 z-30 bg-white rounded-t-2xl shadow-2xl max-h-[60vh] overflow-y-auto"
              >
                <div className="flex justify-center pt-3 pb-1">
                  <div className="w-10 h-1 bg-gray-300 rounded-full" />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-gray-900 mb-3">
                    Heroes Nearby
                  </h3>
                  <div className="space-y-2">
                    {filteredHeroes.map((hero, index) => {
                      const primaryCat = hero.skillsOffered[0]?.category || 'technical';
                      const catConfig = {
                        technical: { color: '#4F46E5', bgColor: '#EEF2FF' },
                        domestic: { color: '#E2725B', bgColor: '#FFF1EE' },
                        arts: { color: '#9333EA', bgColor: '#FAF5FF' },
                        education: { color: '#0891B2', bgColor: '#ECFEFF' },
                        health: { color: '#16A34A', bgColor: '#F0FDF4' },
                      }[primaryCat];

                      return (
                        <motion.button
                          key={hero.id}
                          onClick={() => handleHeroSelect(hero)}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.04 }}
                          className={`w-full text-left p-3 rounded-xl border transition-colors ${
                            selectedHero?.id === hero.id
                              ? 'border-[#4F46E5]/30 bg-[#4F46E5]/5'
                              : 'border-gray-100 hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0"
                              style={{ backgroundColor: catConfig.color }}
                            >
                              {hero.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-900 truncate">
                                {hero.name}
                              </p>
                              <p className="text-xs text-gray-400 truncate">
                                {hero.skillsOffered.map((s) => s.name).join(', ')}
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <div
                                className="text-xs font-bold"
                                style={{ color: catConfig.color }}
                              >
                                {hero.trustScore}%
                              </div>
                              <div className="text-[10px] text-gray-400">
                                {hero.vouches} vouches
                              </div>
                            </div>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Hero Detail Card */}
        <HeroCard
          hero={selectedHero}
          onClose={handleCloseHero}
          onBarterRequest={handleBarterRequest}
          isMobile={isMobile}
        />

        {/* Floating Stats (Desktop) - bottom left */}
        {!isMobile && !selectedHero && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute bottom-6 left-6 z-10 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
          >
            <p className="text-xs text-gray-400 font-medium mb-2">
              Community Pulse
            </p>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-lg font-bold text-[#4F46E5]">{heroes.length}</p>
                <p className="text-[10px] text-gray-400">Heroes</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-[#E2725B]">
                  {heroes.reduce((acc, h) => acc + h.completedBarters, 0)}
                </p>
                <p className="text-[10px] text-gray-400">Barters</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-[#16A34A]">
                  {Math.round(
                    heroes.reduce((acc, h) => acc + h.trustScore, 0) / heroes.length
                  )}
                  %
                </p>
                <p className="text-[10px] text-gray-400">Avg Trust</p>
              </div>
            </div>
          </motion.div>
        )}
      </main>

      {/* Barter Modal */}
      <BarterModal
        hero={barterHero}
        isOpen={isBarterOpen}
        onClose={handleCloseBarter}
      />
    </div>
  );
}
