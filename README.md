# Wheel Elite - Multi-Language Website

A modern, responsive multi-language website (Chinese, English, Arabic) with admin panel for managing content.

## Features

- **Multi-Language Support**: Chinese (中文), English, Arabic (العربية) with RTL support
- **Responsive Design**: Mobile-first approach, optimized for all devices
- **Admin Panel**: Manage products, content, users, and settings
- **Database**: SQLite with Prisma ORM
- **Modern Stack**: Next.js 16, React 19, TypeScript, Tailwind CSS

## Tech Stack

- **Framework**: Next.js 16 + React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI + Custom Components
- **Database**: SQLite + Prisma ORM
- **Authentication**: NextAuth.js
- **Internationalization**: next-intl

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/huisaro/export-site.git
cd export-site
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Set up the database:
```bash
npx prisma migrate dev
npx prisma generate
```

5. Run the development server:
```bash
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── [locale]/          # Multi-language frontend pages
│   │   │   ├── page.tsx       # Home page
│   │   │   ├── products/      # Products page
│   │   │   ├── about/         # About page
│   │   │   └── contact/       # Contact page
│   │   └── admin/             # Admin panel
│   │       ├── page.tsx       # Dashboard
│   │       ├── products/      # Product management
│   │       ├── content/       # Content management
│   │       ├── users/         # User management
│   │       └── settings/      # Settings
│   ├── components/
│   │   ├── ui/                # Base UI components
│   │   ├── website/           # Website components
│   │   └── admin/             # Admin components
│   ├── i18n/                  # Internationalization
│   │   ├── messages/          # Translation files
│   │   ├── config.ts
│   │   └── routing.ts
│   └── lib/                   # Utilities
├── prisma/
│   └── schema.prisma          # Database schema
└── public/                    # Static assets
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Admin Panel

Access the admin panel at `/admin`

Features:
- Dashboard with statistics
- Product management (CRUD operations)
- Content management (multi-language)
- User management
- Settings configuration

## Mobile Responsive

The website is fully responsive and optimized for:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Large screens (1280px+)

## License

MIT License
