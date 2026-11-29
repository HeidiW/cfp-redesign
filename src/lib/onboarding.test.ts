import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ONBOARDING_STEPS,
  completedStepIds,
  onboardingProgress,
  parseStoredSteps,
  progressLabel,
} from './onboarding.ts';

describe('onboarding checklist', () => {
  it('keeps the approved three-step order and drops unknown ids', () => {
    assert.deepEqual(completedStepIds(['crew', 'nope', 'job', 'job', 'rates']), [
      'job',
      'rates',
      'crew',
    ]);
  });

  it('activates only when every step is done', () => {
    const partial = onboardingProgress(['job', 'crew']);
    assert.equal(partial.activated, false);
    assert.equal(progressLabel(partial), '2 of 3');

    const done = onboardingProgress(ONBOARDING_STEPS.map((step) => step.id));
    assert.equal(done.activated, true);
    assert.equal(done.completed, 3);
  });

  it('treats corrupt storage as an empty checklist', () => {
    assert.deepEqual(parseStoredSteps(null), []);
    assert.deepEqual(parseStoredSteps('{'), []);
    assert.deepEqual(parseStoredSteps('{"job":true}'), []);
    assert.deepEqual(parseStoredSteps('["rates","extra"]'), ['rates']);
  });
});
