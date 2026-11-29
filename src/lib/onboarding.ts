/**
 * First-run setup for a JobsOxo shop.
 *
 * A shop counts as activated once these three steps are done. The list is
 * fixed: extra or unknown ids from storage are ignored, and order follows
 * the checklist, not the order they were checked.
 */

export const ONBOARDING_STORAGE_KEY = 'jobsoxo-onboarding-v1';

export const ONBOARDING_STEPS = [
  {
    id: 'job',
    title: 'Open the first job',
    detail:
      'Name the site, the contact, and where the inquiry came from. That record is what estimates, hours, and invoices hang on.',
  },
  {
    id: 'rates',
    title: 'Set labour and material rates',
    detail:
      'Prices stay consistent whoever writes the estimate, because the rates live on the shop rather than in a spreadsheet.',
  },
  {
    id: 'crew',
    title: 'Add the crew',
    detail:
      'The people who log hours and photos from the job. Until they are in, the phone side of the shop is empty.',
  },
] as const;

export type OnboardingStepId = (typeof ONBOARDING_STEPS)[number]['id'];

const STEP_IDS = new Set<string>(ONBOARDING_STEPS.map((step) => step.id));

export function isOnboardingStepId(value: string): value is OnboardingStepId {
  return STEP_IDS.has(value);
}

/** Known step ids, in checklist order, with duplicates dropped. */
export function completedStepIds(raw: readonly string[]): OnboardingStepId[] {
  const seen = new Set<OnboardingStepId>();
  for (const value of raw) {
    if (isOnboardingStepId(value)) seen.add(value);
  }
  return ONBOARDING_STEPS.map((step) => step.id).filter((id) => seen.has(id));
}

export interface OnboardingProgress {
  completed: number;
  total: number;
  activated: boolean;
}

export function onboardingProgress(done: readonly string[]): OnboardingProgress {
  const completed = completedStepIds(done).length;
  const total = ONBOARDING_STEPS.length;
  return {
    completed,
    total,
    activated: completed === total,
  };
}

export function progressLabel(progress: OnboardingProgress): string {
  return `${progress.completed} of ${progress.total}`;
}

/** Reads a JSON string array. Anything else — including bad JSON — is an empty list. */
export function parseStoredSteps(raw: string | null): OnboardingStepId[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return completedStepIds(parsed.filter((item): item is string => typeof item === 'string'));
  } catch {
    return [];
  }
}
