import type { ProfileId } from './data/portfolio';

const subdomains: Record<ProfileId, string> = {
  mubashir: 'mubashir',
};

export function profileFromHostname(hostname: string): ProfileId | null {
  const host = hostname.toLowerCase().replace(/\.$/, '');
  if (host.includes('mubashir')) return 'mubashir';
  return null;
}

export function profileUrl(id: ProfileId): string {
  return `https://${subdomains[id]}.cinetrio.com/`;
}

export function isStudioDomain(hostname: string): boolean {
  return ['cinetrio.com', 'www.cinetrio.com'].includes(hostname.toLowerCase().replace(/\.$/, ''));
}
