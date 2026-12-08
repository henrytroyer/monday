import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { GUIDE_FACTS } from './volunteerGuide.ts';
import { TRAINING_HEADER_SRC, teamTrainingDetails, trainingDetailLines } from './teamTraining.ts';

describe('team training', () => {
  it('uses the public service-training fact', () => {
    const fact = GUIDE_FACTS.find((item) => item.title === 'Service Training');
    const details = teamTrainingDetails();
    assert.equal(details.summary, fact?.detail);
    assert.match(details.summary, /Lancaster, PA/);
    assert.match(details.summary, /Lodging and meals provided/);
    assert.equal(details.place, 'Lancaster, PA');
    assert.equal(TRAINING_HEADER_SRC, '/brand/training-header.jpg?v=2');
    assert.equal(details.length, '2 days');
    assert.match(details.dates, /3 June/);
    assert.match(details.dates, /4 June 2026/);
    assert.deepEqual(trainingDetailLines(details), [
      'Training details',
      'When: Wednesday, 3 June and Thursday, 4 June 2026',
      'Length: 2 days',
      'Where: Lancaster, PA',
      'Included: Lodging and meals provided',
    ]);
  });
});
