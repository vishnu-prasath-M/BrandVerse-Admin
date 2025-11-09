# Admin Dashboard

A modern, professional admin dashboard for managing your marketing website content. This dashboard connects to your public marketing site running on `localhost:3000` and manages Examples, Categories, Subscriptions, and Users.

## Features

- **Authentication**: Integrated with public site's authentication system
- **Dashboard Overview**: Statistics and quick actions
- **Examples Management**: Create, edit, and delete marketing examples
- **Categories Management**: Manage content categories
- **Subscriptions Management**: View and manage email subscriptions
- **User Management**: Control user accounts
- **Settings**: Configure site-wide settings

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Modern styling
- **Recharts** - Data visualization
- **React Icons** - Icon library
- **Axios** - HTTP client
- **bcryptjs** - Password hashing
- **jsonwebtoken** - Authentication tokens

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Initialize the database (creates default admin user):
The database will be automatically initialized when you first run the application.

3. Configure the public site URL (optional):
Create a `.env.local` file:
```
NEXT_PUBLIC_PUBLIC_SITE_URL=http://localhost:3000
```

4. Make sure your public marketing site is running on `http://localhost:3000`

5. Run the admin dashboard development server (on port 3001):
```bash
npm run dev
```

6. Open [http://localhost:3001](http://localhost:3001) in your browser.

### Login Credentials

Use the same credentials as your public marketing site. The admin dashboard uses the same authentication system.

## Project Structure

```
├── app/
│   ├── api/
│   │   └── proxy/        # Proxy API routes to public site
│   │       ├── auth/     # Auth endpoints
│   │       ├── examples/ # Examples endpoints
│   │       ├── categories/ # Categories endpoints
│   │       └── subscriptions/ # Subscriptions endpoints
│   ├── dashboard/        # Dashboard pages
│   │   ├── examples/     # Examples management
│   │   ├── categories/   # Categories management
│   │   ├── subscriptions/ # Subscriptions view
│   │   ├── users/        # User management
│   │   └── settings/     # Settings
│   ├── login/            # Login page
│   └── layout.tsx        # Root layout
├── components/           # React components
│   └── DashboardLayout.tsx # Main dashboard layout
├── lib/                  # Utility functions
│   ├── config.ts        # Configuration (public site URL)
│   └── types.ts         # TypeScript types
└── middleware.ts         # Route protection
```

## API Endpoints

The admin dashboard uses proxy routes that connect to your public site's API:

### Authentication (Proxied)
- `POST /api/proxy/auth/signin` - Login (proxies to public site)
- `POST /api/proxy/auth/signout` - Logout (proxies to public site)
- `GET /api/proxy/auth/session` - Get current session (proxies to public site)

### Examples (Proxied)
- `GET /api/proxy/examples` - Get all examples
- `POST /api/proxy/examples` - Create example
- `GET /api/proxy/examples/[id]` - Get example by ID
- `PUT /api/proxy/examples/[id]` - Update example
- `DELETE /api/proxy/examples/[id]` - Delete example

### Categories (Proxied)
- `GET /api/proxy/categories` - Get all categories
- `POST /api/proxy/categories` - Create category
- `PUT /api/proxy/categories/[id]` - Update category
- `DELETE /api/proxy/categories/[id]` - Delete category

### Subscriptions (Proxied)
- `GET /api/proxy/subscriptions` - Get all subscriptions

## Data Storage

This admin dashboard connects to your public marketing site's database (Prisma/PostgreSQL). All data is stored in the public site's database, not in this admin dashboard.

## Environment Variables

Create a `.env.local` file:

```
# Public Site URL - Update if your public site runs on a different port
NEXT_PUBLIC_PUBLIC_SITE_URL=http://localhost:3000
```

## Running Both Projects

1. **Start Public Site** (port 3000):
```bash
cd C:\Users\Niki Nimal\Desktop\clientins
npm run dev
```

2. **Start Admin Dashboard** (port 3001):
```bash
cd C:\Users\Niki Nimal\Desktop\clientadmin
npm run dev
```

3. Access:
   - Public Site: http://localhost:3000
   - Admin Dashboard: http://localhost:3001

## Building for Production

```bash
npm run build
npm start
```

## How It Works

The admin dashboard connects to your public marketing site through proxy API routes:

1. **Authentication**: Uses the same session cookies as your public site
2. **Data Access**: All CRUD operations are proxied to your public site's API endpoints
3. **Database**: Your public site's Prisma/PostgreSQL database is the single source of truth
4. **CORS**: Since both run on localhost (different ports), no CORS configuration needed

## Next Steps

To fully enable admin functionality, you may need to add these endpoints to your public site:
- `PUT /api/examples/[id]` - Update example
- `DELETE /api/examples/[id]` - Delete example
- `POST /api/categories` - Create category
- `PUT /api/categories/[id]` - Update category
- `DELETE /api/categories/[id]` - Delete category
- `GET /api/subscriptions` - Get all subscriptions

## License

MIT


