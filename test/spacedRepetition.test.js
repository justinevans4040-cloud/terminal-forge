import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { scheduleCard, countDueReviews, defaultCard } from '../src/utils/spacedRepetition.js';

describe('spacedRepetition', () => {
  it('schedules good answers with increasing interval', () => {
    const now = 1_000_000;
    let card = defaultCard(now);
    card = scheduleCard(card, 'good', now);
    assert.ok(card.interval >= 1);
    card = scheduleCard(card, 'good', now + 86_400_000);
    assert.ok(card.interval >= 3);
  });

  it('counts due reviews', () => {
    const now = Date.now();
    const cards = {
      a: { due: now - 1 },
      b: { due: now + 99_000 },
    };
    assert.equal(countDueReviews(cards, now), 1);
  });
});