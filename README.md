# MailAider AI - Intelligenter E-Mail-Assistent

A modern, AI-powered email assistant built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui components.

## 🚀 Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Type Safety**: Full TypeScript support
- **Component Library**: Built with shadcn/ui for consistency
- **AI Integration**: Ready for AI-powered email assistance
- **Mobile First**: Optimized for mobile devices
- **Dark Mode**: Built-in dark mode support

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Package Manager**: pnpm
- **Linting**: ESLint + Prettier

## 📦 Quick Start

### Prerequisites

- Node.js 18+
- pnpm 8.0.0+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd mailaider-ai-monorepo

# Install dependencies
pnpm install

# Copy environment variables
cp apps/web/env.example apps/web/.env.local

# Start development server
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## 📁 Project Structure

```
├── apps/
│   └── web/                 # Next.js 14 application
│       ├── src/
│       │   ├── app/         # App Router pages
│       │   ├── components/  # React components
│       │   └── lib/         # Utility functions
│       ├── public/          # Static assets
│       └── package.json
├── docs/                    # Documentation
├── .github/                 # GitHub Actions
└── package.json            # Root package.json
```

## 🧪 Available Scripts

### Root Level
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm lint` - Run ESLint
- `pnpm typecheck` - Run TypeScript checks
- `pnpm test` - Run tests

### Web App Level
- `pnpm --filter web dev` - Start web app development
- `pnpm --filter web build` - Build web app
- `pnpm --filter web lint` - Lint web app
- `pnpm --filter web typecheck` - Type check web app

## 🎨 Design

The application features a modern, mobile-first design with:

- **Card-based Layout**: Clean, organized information display
- **AI Processing Animation**: Visual feedback for AI operations
- **Responsive Navigation**: Bottom navigation bar for mobile
- **Status Indicators**: WiFi, dark mode, and processing states
- **German Localization**: Interface in German language

## 🔧 Development

### Code Style
- Use TypeScript for all new code
- Follow ESLint and Prettier configurations
- Use shadcn/ui components for consistency
- Write meaningful component and function names

### Component Structure
- Place reusable components in `src/components/ui/`
- Use the `cn()` utility for class merging
- Follow the established component patterns

## 🚀 Deployment

The application can be deployed to various platforms:

- **Vercel**: Recommended for Next.js apps
- **Netlify**: Alternative deployment option
- **Docker**: Containerized deployment

## 📚 Documentation

For detailed documentation, see the [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md) file.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `pnpm lint && pnpm typecheck && pnpm build`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For questions or issues, please create an issue in the repository. 