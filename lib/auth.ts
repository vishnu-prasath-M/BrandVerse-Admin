import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from './db';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'editor' | 'viewer';
  createdAt: string;
}

export const auth = {
  // Verify password
  verifyPassword: async (plainPassword: string, hashedPassword: string): Promise<boolean> => {
    return bcrypt.compare(plainPassword, hashedPassword);
  },

  // Hash password
  hashPassword: async (password: string): Promise<string> => {
    return bcrypt.hash(password, 10);
  },

  // Generate JWT token
  generateToken: (user: Omit<User, 'password'>): string => {
    return jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
  },

  // Verify JWT token
  verifyToken: (token: string): { id: string; email: string; role: string } | null => {
    try {
      return jwt.verify(token, JWT_SECRET) as { id: string; email: string; role: string };
    } catch {
      return null;
    }
  },

  // Login
  login: async (email: string, password: string): Promise<{ user: Omit<User, 'password'>; token: string } | null> => {
    const users = db.read<User[]>('users.json', []);
    const user = users.find(u => u.email === email);

    if (!user) {
      return null;
    }

    const isValid = await auth.verifyPassword(password, user.password);
    if (!isValid) {
      return null;
    }

    const { password: _, ...userWithoutPassword } = user;
    const token = auth.generateToken(userWithoutPassword);

    return { user: userWithoutPassword, token };
  },

  // Get user by ID
  getUserById: (id: string): Omit<User, 'password'> | null => {
    const users = db.read<User[]>('users.json', []);
    const user = users.find(u => u.id === id);
    if (!user) return null;
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },
};

// Initialize default admin user if needed
export const initDefaultAdmin = async () => {
  const users = db.read<User[]>('users.json', []);
  if (users.length === 0) {
    const hashedPassword = await auth.hashPassword('123456');
    const adminUser: User = {
      id: '1',
      email: 'apr@gmail.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'admin',
      createdAt: new Date().toISOString(),
    };
    db.write('users.json', [adminUser]);
  }
};










