import type { TechnicalRank } from '../types';

export interface RankTier {
  rank: TechnicalRank;
  minXp: number;
  maxXp: number | null;
  badgeColor: string;
  description: string;
}

export const RANK_TIERS: RankTier[] = [
  {
    rank: 'Estagiário',
    minXp: 0,
    maxXp: 499,
    badgeColor: '#94A3B8',
    description: 'Primeiros passos na bancada e lógica E-P-S.',
  },
  {
    rank: 'Técnico I',
    minXp: 500,
    maxXp: 1199,
    badgeColor: '#06B6D4',
    description: 'Domina decisões clínicas, laços seguros e higienização de tags.',
  },
  {
    rank: 'Técnico II',
    minXp: 1200,
    maxXp: 2199,
    badgeColor: '#10B981',
    description: 'Opera estruturas de frota, dicionários CMMS e código defensivo.',
  },
  {
    rank: 'Especialista CMMS',
    minXp: 2200,
    maxXp: 3499,
    badgeColor: '#F59E0B',
    description: 'Modela ativos com POO e audita confiabilidade hospitalar.',
  },
  {
    rank: 'Engenheiro de Software Clínico',
    minXp: 3500,
    maxXp: null,
    badgeColor: '#38BDF8',
    description: 'Domínio completo de Python aplicado a Engenharia Clínica e KPIs.',
  },
];

export function getRankInfo(xp: number): {
  current: RankTier;
  next: RankTier | null;
  progressPercent: number;
  xpToNext: number;
} {
  let current = RANK_TIERS[0];
  let next: RankTier | null = RANK_TIERS[1];

  for (let i = 0; i < RANK_TIERS.length; i++) {
    const tier = RANK_TIERS[i];
    if (xp >= tier.minXp && (tier.maxXp === null || xp <= tier.maxXp)) {
      current = tier;
      next = RANK_TIERS[i + 1] ?? null;
      break;
    }
  }

  if (!next) {
    return { current, next: null, progressPercent: 100, xpToNext: 0 };
  }

  const span = next.minXp - current.minXp;
  const gained = xp - current.minXp;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
  const xpToNext = Math.max(0, next.minXp - xp);

  return { current, next, progressPercent, xpToNext };
}
