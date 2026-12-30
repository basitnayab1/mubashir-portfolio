export type CaseStudy = {
  id: string;
  title: string;
  sector: string;
  challenge: string;
  action: string;
  result: string;
};

/**
 * Populate this array when verified case studies are provided.
 * While empty, the Case Studies section remains hidden on the site.
 */
export const CASE_STUDIES: CaseStudy[] = [];
