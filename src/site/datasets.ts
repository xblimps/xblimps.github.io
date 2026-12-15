// Dataset status per language, by phase (Suchir, 16 Dec 2026): phase 1 = French, Catalan, Tagalog, Persian;
// phase 2 = Korean, Afrikaans, Welsh, Spanish. The central team updates `progress` when a language lead reports
// that template writing is complete (announced in #cls-xblimps). No counts are published until the generated pairs
// have been reviewed by native speakers.

export type Progress = 'complete' | 'writing' | 'starting'

export interface DatasetStatus {
  code: string        // ISO 639-1 (matches languages.ts where the language has a page)
  name: string
  native: string
  phase: 1 | 2
  progress: Progress
}

export const PROGRESS_LABEL: Record<Progress, string> = {
  complete: 'Templates complete',
  writing: 'Writing templates',
  starting: 'Recruiting a language lead',
}

export const DATASETS: DatasetStatus[] = [
  { code: 'fr', name: 'French', native: 'Français', phase: 1, progress: 'writing' },
  { code: 'ca', name: 'Catalan', native: 'Català', phase: 1, progress: 'writing' },
  { code: 'tl', name: 'Tagalog', native: 'Tagalog', phase: 1, progress: 'complete' },
  { code: 'fa', name: 'Persian', native: 'فارسی', phase: 1, progress: 'writing' },
  { code: 'ko', name: 'Korean', native: '한국어', phase: 2, progress: 'starting' },
  { code: 'af', name: 'Afrikaans', native: 'Afrikaans', phase: 2, progress: 'writing' },
  { code: 'cy', name: 'Welsh', native: 'Cymraeg', phase: 2, progress: 'writing' },
  { code: 'es', name: 'Spanish', native: 'Español', phase: 2, progress: 'writing' },
]
