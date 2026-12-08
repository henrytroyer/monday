import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { AUTO_SAVE_NOTE } from './AutoSaveNote.tsx';

describe('auto-save note', () => {
  it('tells volunteers their progress auto saves', () => {
    assert.equal(AUTO_SAVE_NOTE, 'Your progress auto saves');
  });
});
