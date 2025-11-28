import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '@/models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export interface JWTPayload {
  userId: string;
  email: string;
  role: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    if (!JWT_SECRET || JWT_SECRET === 'your-secret-key-change-in-production') {
      console.error('JWT_SECRET is not set or using default value!');
    }
    console.log('Verifying token, JWT_SECRET length:', JWT_SECRET?.length || 0);
    console.log('Token length:', token?.length || 0);
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload;
    console.log('Token verified successfully:', decoded);
    return decoded;
  } catch (error: any) {
    console.error('Token verification failed:', error.message);
    console.error('Error name:', error.name);
    if (error.name === 'JsonWebTokenError') {
      console.error('JWT Error - possibly wrong secret or malformed token');
    } else if (error.name === 'TokenExpiredError') {
      console.error('Token has expired');
    }
    return null;
  }
}

export async function getAuthUser(request: NextRequest): Promise<JWTPayload | null> {
  const token = request.cookies.get('token')?.value;

  if (!token) {
    return null;
  }

  const payload = verifyToken(token);
  return payload;
}

export function setAuthCookie(response: NextResponse, token: string): void {
  try {
    // Method 1: Use Next.js cookies API
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });
    
    // Method 2: Also set it manually in headers as fallback
    const cookieString = `token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 7}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;
    response.headers.append('Set-Cookie', cookieString);
    
    console.log('Cookie set successfully in setAuthCookie function');
    console.log('Cookie string:', cookieString.substring(0, 50) + '...');
  } catch (error) {
    console.error('Error setting cookie:', error);
    throw error;
  }
}

export function clearAuthCookie(response: NextResponse): void {
  response.cookies.set('token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  });
}

export async function requireAuth(request: NextRequest): Promise<JWTPayload> {
  const payload = await getAuthUser(request);

  if (!payload) {
    throw new Error('Unauthorized');
  }

  return payload;
}

export async function requireAdmin(request: NextRequest): Promise<JWTPayload> {
  const payload = await requireAuth(request);

  if (payload.role !== 'admin') {
    throw new Error('Forbidden: Admin access required');
  }

  return payload;
}

