import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { findUserByEmail, createUser, toPublicUser, setUserRole, listUsers } from '../db.js';
import { signToken } from '../utils/token.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isDesignatedAdmin(email) {
  const adminEmail = process.env.ADMIN_EMAIL;
  return !!adminEmail && email.toLowerCase() === adminEmail.toLowerCase();
}

router.post('/signup', async (req, res) => {
  const { firstName, lastName, email, phone, password } = req.body || {};

  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ error: 'Ism, familiya, email va parol majburiy.' });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: "Email manzili noto'g'ri formatda." });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Parol kamida 6 belgidan iborat bo'lishi kerak." });
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    return res.status(409).json({ error: "Bu email bilan hisob allaqachon ro'yxatdan o'tgan." });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const role = isDesignatedAdmin(email) ? 'admin' : 'user';
  const user = await createUser({ firstName, lastName, email, phone, passwordHash, role });

  const token = signToken(user);
  res.status(201).json({ token, user: toPublicUser(user) });
});

router.post('/signin', async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ error: 'Email va parolni kiriting.' });
  }

  let user = await findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ error: "Email yoki parol noto'g'ri." });
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: "Email yoki parol noto'g'ri." });
  }

  // Self-heals the designated admin's role — covers the case where
  // ADMIN_EMAIL was set (or changed) after this account already existed.
  if (isDesignatedAdmin(user.email) && user.role !== 'admin') {
    user = (await setUserRole(user.id, 'admin')) || user;
  }

  const token = signToken(user);
  res.json({ token, user: toPublicUser(user) });
});

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

// Admin-only — used by the admin dashboard's "Foydalanuvchilar" stat card.
router.get('/users', requireAuth, requireAdmin, async (req, res) => {
  const users = await listUsers();
  res.json({ users: users.map(toPublicUser) });
});

// JWTs are stateless, so there is nothing to invalidate server-side here —
// the frontend simply discards its token. This endpoint exists so the
// client has a consistent API to call and so a future version of this
// backend can add a token blacklist / refresh-token table without the
// frontend needing to change.
router.post('/logout', requireAuth, (req, res) => {
  res.json({ ok: true });
});

export default router;
