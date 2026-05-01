'use client';

import { useEffect, useRef, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Hero, CATEGORY_CONFIG, type SkillCategory } from '@/lib/mock-data';
import {
  Wrench,
  UtensilsCrossed,
  Palette,
  BookOpen,
  Heart,
} from 'lucide-react';

const CATEGORY_ICONS: Record<SkillCategory, string> = {
  technical: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  domestic: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E2725B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  arts: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9333EA" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="#9333EA"/><circle cx="17.5" cy="10.5" r=".5" fill="#9333EA"/><circle cx="8.5" cy="7.5" r=".5" fill="#9333EA"/><circle cx="6.5" cy="12.5" r=".5" fill="#9333EA"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
  education: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0891B2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  health: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
};

interface MapComponentProps {
  heroes: Hero[];
  onHeroSelect: (hero: Hero) => void;
  selectedHeroId: string | null;
  activeCategory: SkillCategory | 'all';
}

export default function MapComponent({
  heroes,
  onHeroSelect,
  selectedHeroId,
  activeCategory,
}: MapComponentProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const isInitializedRef = useRef(false);

  // Initialize map
  useEffect(() => {
    if (isInitializedRef.current || !mapContainerRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [5.5560, -0.1969],
      zoom: 14,
      zoomControl: false,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    // Add zoom control to top-right
    L.control.zoom({ position: 'topright' }).addTo(map);

    mapRef.current = map;
    isInitializedRef.current = true;

    // Invalidate size after mount
    setTimeout(() => {
      map.invalidateSize();
    }, 100);

    return () => {
      map.remove();
      isInitializedRef.current = false;
      mapRef.current = null;
    };
  }, []);

  // Create custom marker icon
  const createMarkerIcon = useCallback(
    (category: SkillCategory, isSelected: boolean) => {
      const config = CATEGORY_CONFIG[category];
      const size = isSelected ? 44 : 36;

      const html = `
        <div style="
          width: ${size}px;
          height: ${size}px;
          border-radius: 50%;
          background: ${isSelected ? config.color : '#fff'};
          border: 3px solid ${config.color};
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.2), 0 0 0 ${isSelected ? '4px' : '0px'} ${config.color}40;
          transition: all 0.2s ease;
          cursor: pointer;
        ">
          <div style="display: flex; align-items: center; justify-content: center; ${
            isSelected ? 'filter: brightness(0) invert(1);' : ''
          }">
            ${CATEGORY_ICONS[category]}
          </div>
        </div>
      `;

      return L.divIcon({
        html,
        className: 'custom-marker',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -size / 2],
      });
    },
    []
  );

  // Update markers when heroes or selection changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    // Filter heroes by category
    const filteredHeroes =
      activeCategory === 'all'
        ? heroes
        : heroes.filter((h) =>
            h.skillsOffered.some((s) => s.category === activeCategory)
          );

    // Add markers for filtered heroes
    filteredHeroes.forEach((hero) => {
      // Get primary category (first offered skill's category)
      const primaryCategory = hero.skillsOffered[0]?.category || 'technical';
      const isSelected = hero.id === selectedHeroId;

      const marker = L.marker([hero.lat, hero.lng], {
        icon: createMarkerIcon(primaryCategory, isSelected),
        zIndexOffset: isSelected ? 1000 : 0,
      });

      marker.on('click', () => {
        onHeroSelect(hero);
      });

      // Add a simple tooltip
      marker.bindTooltip(hero.name, {
        direction: 'top',
        offset: [0, -20],
        className: 'hero-tooltip',
      });

      marker.addTo(map);
      markersRef.current.push(marker);
    });
  }, [heroes, activeCategory, selectedHeroId, onHeroSelect, createMarkerIcon]);

  // Animate map to cluster when category changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (activeCategory === 'all') {
      map.flyTo([5.5560, -0.1969], 14, { duration: 1.2 });
      return;
    }

    const filteredHeroes = heroes.filter((h) =>
      h.skillsOffered.some((s) => s.category === activeCategory)
    );

    if (filteredHeroes.length === 0) return;

    if (filteredHeroes.length === 1) {
      map.flyTo(
        [filteredHeroes[0].lat, filteredHeroes[0].lng],
        16,
        { duration: 1.2 }
      );
      return;
    }

    const bounds = L.latLngBounds(
      filteredHeroes.map((h) => [h.lat, h.lng])
    );
    map.flyToBounds(bounds, {
      padding: [80, 80],
      duration: 1.2,
      maxZoom: 16,
    });
  }, [activeCategory, heroes]);

  // Fly to selected hero
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedHeroId) return;

    const hero = heroes.find((h) => h.id === selectedHeroId);
    if (hero) {
      map.flyTo([hero.lat, hero.lng], 16, { duration: 0.8 });
    }
  }, [selectedHeroId, heroes]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
}
