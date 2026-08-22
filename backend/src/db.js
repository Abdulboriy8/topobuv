import User from './models/User.js';

export async function findUserByEmail(email) {
  const doc = await User.findOne({ email: email.toLowerCase() });
  return doc ? docToRaw(doc) : null;
}

export async function findUserById(id) {
  try {
    const doc = await User.findById(id);
    return doc ? docToRaw(doc) : null;
  } catch {
    return null; // malformed id
  }
}

export async function createUser({ firstName, lastName, email, phone, passwordHash, role = 'user' }) {
  const doc = await User.create({ firstName, lastName, email, phone, passwordHash, role });
  return docToRaw(doc);
}

export async function setUserRole(id, role) {
  const doc = await User.findByIdAndUpdate(id, { role }, { new: true });
  return doc ? docToRaw(doc) : null;
}

export async function listUsers() {
  const docs = await User.find().sort({ createdAt: -1 });
  return docs.map(docToRaw);
}

export function toPublicUser(user) {
  if (!user) return null;
  const { passwordHash, ...publicUser } = user;
  return { role: 'user', ...publicUser };
}

// Internal helper — Mongoose documents need .toJSON() to apply our id/_id
// transform (see models/User.js) and become a plain, JSON-serialisable object.
function docToRaw(doc) {
  return doc.toJSON();
}
