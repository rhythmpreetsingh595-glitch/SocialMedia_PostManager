import { Rss, Briefcase, Camera, Globe } from 'lucide-react';

/**
 * Visual identity per platform. We deliberately use generic Lucide icons
 * (not the platforms' actual trademarked logos) paired with brand-adjacent
 * colors, so each platform reads as distinct at a glance without
 * reproducing anyone's IP.
 */
const META = {
  'Twitter/X': { icon: Rss, color: '#38bdf8', bg: '#101317', label: 'X' },
  LinkedIn: { icon: Briefcase, color: '#eaf3ff', bg: '#0a66c2', label: 'LinkedIn' },
  Instagram: {
    icon: Camera,
    color: '#ffffff',
    bg: 'linear-gradient(135deg,#f58529,#dd2a7b 55%,#8134af)',
    label: 'Instagram',
  },
};

const FALLBACK = { icon: Globe, color: '#ffffff', bg: '#3a3f4c', label: 'Platform' };

export function getPlatformMeta(name) {
  return META[name] || FALLBACK;
}
