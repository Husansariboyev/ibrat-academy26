import { getStore } from '@netlify/blobs';
import { handle } from '../lib/core.mjs';

export default async (req) => {
  const store = getStore({ name: 'ibrat', consistency: 'strong' });
  const db = {
    get: (k) => store.get(k, { type: 'json' }),
    set: (k, v) => store.setJSON(k, v),
    del: (k) => store.delete(k),
    list: async (prefix) => (await store.list({ prefix })).blobs.map((b) => b.key),
  };
  return handle(req, db, {
    ADMIN_USER: process.env.ADMIN_USER, ADMIN_PASS: process.env.ADMIN_PASS,
    ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY, AI_MODEL: process.env.AI_MODEL,
    AI_DAILY_LIMIT: process.env.AI_DAILY_LIMIT, AI_TIMEOUT_MS: process.env.AI_TIMEOUT_MS
  });
};

export const config = { path: '/api/*' };
