import jwt from 'jsonwebtoken';
import { randomUUID } from 'node:crypto';
import { fail } from './storage.js';

// Para publikimit vendos ADMIN_PASSWORD te variablat e serverit.
const PASSWORD = process.env.ADMIN_PASSWORD || 'udha2026';
const SECRET = process.env.JWT_SECRET || randomUUID();

export function login(req, res) {
  if (req.body?.password !== PASSWORD) throw fail(401, 'Fjalëkalimi nuk është i saktë.');
  res.json({ token: jwt.sign({ role: 'admin' }, SECRET, { expiresIn: '8h' }) });
}

// Lejon vetëm kërkesat me token të vlefshëm.
export function requireAdmin(req, res, next) {
  try {
    jwt.verify((req.headers.authorization || '').replace('Bearer ', ''), SECRET);
  } catch {
    throw fail(401, 'Duhet të hysh si administrator.');
  }
  next();
}