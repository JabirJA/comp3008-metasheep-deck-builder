import assert from 'node:assert/strict';

const data = new Map();
globalThis.localStorage = {
  getItem: (k) => (data.has(k) ? data.get(k) : null),
  setItem: (k, v) => data.set(k, String(v)),
  removeItem: (k) => data.delete(k),
};

const store = await import('../src/store.js');
const { CARDS } = await import('../src/data/cards.js');
const [a, b] = CARDS;

store.addCopies(a.id, 'main', 4);
assert.equal(store.getState().main[a.id], 4);

store.addCopies(a.id, 'side', 4);
assert.equal(store.getState().side[a.id], undefined);
assert.equal(store.getState().toast.kind, 'error');

store.addCard(b.id, 'main');
store.addCopies(b.id, 'main', 4);
assert.equal(store.getState().main[b.id], 4);

store.fillDemo();
store.beginSave();
assert.equal(store.getState().modal.type, 'prompt');
store.openAuth('signin');
store.submitAuth('signin', 'student@carleton.ca', 'demo1234');
assert.equal(store.getState().modal.type, 'save');
assert.ok(store.getState().user);

store.confirmSave('Test deck');
assert.equal(store.getState().modal.type, 'saved');

store.signOut();
store.openAuth('signin');
store.submitAuth('signin', 'student@carleton.ca', 'demo1234');
assert.equal(store.getState().modal, null);

console.log('store tests passed');
