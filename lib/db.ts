import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const getFilePath = (fileName: string) => path.join(dataDir, fileName);

export const db = {
  // Generic read function
  read: <T>(fileName: string, defaultValue: T): T => {
    const filePath = getFilePath(fileName);
    if (!fs.existsSync(filePath)) {
      db.write(fileName, defaultValue);
      return defaultValue;
    }
    try {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data) as T;
    } catch (error) {
      console.error(`Error reading ${fileName}:`, error);
      return defaultValue;
    }
  },

  // Generic write function
  write: <T>(fileName: string, data: T): void => {
    const filePath = getFilePath(fileName);
    try {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (error) {
      console.error(`Error writing ${fileName}:`, error);
      throw error;
    }
  },
};

// Initialize default data files
export const initDefaultData = () => {
  // Initialize users - default admin will be created by initDefaultAdmin in auth.ts
  const users = db.read('users.json', []);

  // Initialize pages
  const pages = db.read('pages.json', [
    {
      id: '1',
      title: 'Home',
      slug: 'home',
      content: '<h1>Welcome to Our Website</h1><p>This is the home page content.</p>',
      status: 'published',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'About Us',
      slug: 'about',
      content: '<h1>About Us</h1><p>Learn more about our company.</p>',
      status: 'published',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]);

  // Initialize posts
  const posts = db.read('posts.json', []);

  // Initialize settings
  const settings = db.read('settings.json', {
    siteName: 'My Marketing Website',
    siteDescription: 'A modern marketing website',
    siteLogo: '',
    contactEmail: 'info@example.com',
    socialMedia: {
      facebook: '',
      twitter: '',
      instagram: '',
      linkedin: '',
    },
  });

  // Initialize analytics
  const analytics = db.read('analytics.json', {
    totalVisitors: 0,
    totalPageViews: 0,
    totalUsers: users.length,
    totalPages: pages.length,
    totalPosts: posts.length,
    monthlyData: [],
  });
};

