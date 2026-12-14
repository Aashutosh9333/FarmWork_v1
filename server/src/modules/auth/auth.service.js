/*
 * WHY THIS FILE EXISTS: Business brain of auth module; all rules/invariants live here.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Register common+role fields in transaction (users + profile + ChatX membership), unique mobile check, bcrypt hash password, login mobile+password with lock after 5 failures, JWT issue, me/change-password, Admin separate login path, forgot-password Admin reset MVP.
 * WHAT DOES NOT GO HERE: HTTP req/res objects, raw SQL strings (repository), UI formatting.
 * CONNECTED TO: controller, repository, other module services, utils/ApiError+money
 * BUILD PHASE / TODO ORDER: Phase 2 Auth - FIRST
 */

// TODO: implement service functions and invariants listed in header.
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { withTransaction } from '../../config/db.js';
import ApiError from '../../utils/ApiError.js';
import * as repo from './auth.repository.js';

const PUBLIC_ROLES = ['FARMER', 'TRACTOR_OWNER', 'KENDRA_OWNER'];

function signToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, env.jwtSecret, { expiresIn: '7d' });
}

export async function register(data) {
  const { fullName, mobile, password, role, village, taluka, district, pincode, language, profile } = data;
  if (!fullName || !mobile || !password || !role)
    throw new ApiError(400, 'VALIDATION_ERROR', 'fullName, mobile, password and role are required');
  if (!/^[6-9]\d{9}$/.test(mobile))
    throw new ApiError(400, 'VALIDATION_ERROR', 'Enter a valid 10-digit mobile number');
  if (password.length < 8)
    throw new ApiError(400, 'VALIDATION_ERROR', 'Password must be at least 8 characters');
  if (!PUBLIC_ROLES.includes(role))
    throw new ApiError(400, 'VALIDATION_ERROR', 'Invalid role');

  const existing = await repo.findUserByMobile(mobile);
  if (existing) throw new ApiError(409, 'MOBILE_ALREADY_REGISTERED', 'This mobile number is already registered');

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await withTransaction(async (client) => {
    const created = await repo.createUser(client, {
      fullName, mobile, passwordHash, role, village, taluka, district, pincode, language: language || 'mr',
    });
    const p = profile || {};
    if (role === 'FARMER') await repo.createFarmerProfile(client, created.id, p);
    if (role === 'TRACTOR_OWNER') await repo.createOwnerProfile(client, created.id, p);
    if (role === 'KENDRA_OWNER') await repo.createKendraProfile(client, created.id, p);
    return created;
  });

  return { user, token: signToken(user) };
}

export async function login({ mobile, password }) {
  if (!mobile || !password) throw new ApiError(400, 'VALIDATION_ERROR', 'Mobile and password are required');
  const user = await repo.findUserByMobile(mobile);
  if (!user) throw new ApiError(401, 'INVALID_CREDENTIALS', 'Mobile number or password is wrong');
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) throw new ApiError(401, 'INVALID_CREDENTIALS', 'Mobile number or password is wrong');
  if (user.status === 'BLOCKED') throw new ApiError(403, 'ACCOUNT_BLOCKED', 'Your account is blocked. Contact support.');
  const { password_hash, ...safeUser } = user;
  return { user: safeUser, token: signToken(user) };
}

export async function getMe(userId) {
  const user = await repo.findUserById(userId);
  if (!user) throw new ApiError(404, 'USER_NOT_FOUND', 'User not found');
  return user;
}