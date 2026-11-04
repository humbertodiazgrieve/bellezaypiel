type SocialReach = { followers: number | null; network: string };

// A creator's largest documented account is a reference, never summed audience.
export function reachGroup(socials: SocialReach[]) {
  const known = socials.filter(s => s.followers !== null && s.followers > 0);
  if (!known.length) return 'sin-dato';
  const maximum = Math.max(...known.map(s => s.followers!));
  return maximum >= 1_000_000 ? '1m' : maximum >= 100_000 ? '100k' : maximum >= 10_000 ? '10k' : 'menos-10k';
}

export const reachLabels: Record<string, string> = {
  '1m': '1 millón o más', '100k': '100 mil–menos de 1 millón',
  '10k': '10 mil–menos de 100 mil', 'menos-10k': 'Menos de 10 mil',
  'sin-dato': 'Sin cifra corroborada',
};
