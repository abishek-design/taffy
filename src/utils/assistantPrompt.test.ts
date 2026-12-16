import assert from 'node:assert/strict';
import test from 'node:test';
import { PRODUCTS } from '../data/products.ts';
import {
  buildAssistantSystemInstruction,
  sanitizeAssistantMessages,
} from './assistantPrompt.ts';

test('buildAssistantSystemInstruction grounds assistant with catalog and customer info', () => {
  const instruction = buildAssistantSystemInstruction(PRODUCTS.slice(0, 2), {
    name: 'Aarav',
    email: 'aarav@example.com',
    phone: '9876543210',
  });

  assert.ok(instruction.includes('Taffykids'));
  assert.ok(instruction.includes(PRODUCTS[0].title));
  assert.ok(instruction.includes(PRODUCTS[0].styleCode));
  assert.ok(instruction.includes('Aarav'));
  assert.ok(instruction.includes('+91 9876543210'));
});

test('sanitizeAssistantMessages filters invalid entries and limits text length', () => {
  const cleaned = sanitizeAssistantMessages([
    { role: 'user', text: '  Need a party dress  ' },
    { role: 'assistant', text: 'Check Rose Applique Dress!' },
    { role: 'user', text: '   ' },
    null,
  ]);

  assert.equal(cleaned.length, 2);
  assert.deepEqual(cleaned[0], { role: 'user', text: 'Need a party dress' });
  assert.deepEqual(cleaned[1], {
    role: 'assistant',
    text: 'Check Rose Applique Dress!',
  });
});
