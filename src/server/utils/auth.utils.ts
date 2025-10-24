import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { UserRole } from '@prisma/client';

export interface JWTPayload {
  id: string;
  email: string;
  role: UserRole;
}

export class AuthUtils {
  /**
   * Generate JWT token
   */
  static generateToken(payload: JWTPayload): string {
    return jwt.sign(payload, process.env.JWT_SECRET!, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });
  }

  /**
   * Verify JWT token
   */
  static verifyToken(token: string): JWTPayload {
    return jwt.verify(token, process.env.JWT_SECRET!) as JWTPayload;
  }

  /**
   * Hash password
   */
  static async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }

  /**
   * Compare password with hash
   */
  static async comparePassword(
    password: string,
    hash: string
  ): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  /**
   * Generate unique referral code
   */
  static generateReferralCode(firstName: string, lastName: string): string {
    const randomString = Math.random().toString(36).substring(2, 8).toUpperCase();
    const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
    return `${initials}${randomString}`;
  }

  /**
   * Generate random code (for verification, delivery, etc.)
   */
  static generateCode(length: number = 6): string {
    return Math.random()
      .toString()
      .substring(2, 2 + length);
  }
}
