# MailAider AI - Getting Started

## Overview

MailAider AI is an intelligent email assistant built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui components. This mono-repo structure allows for easy development and deployment of the application.

## Prerequisites

- Node.js 18+ 
- pnpm 8.0.0+
- Git

## Quick Start

### 1. Install Dependencies

```bash
# Install pnpm if not already installed
npm install -g pnpm

# Install all dependencies
pnpm install
```

### 2. Environment Setup

```bash
# Copy environment example
cp apps/web/env.example apps/web/.env.local

# Edit the environment file with your configuration
```

### 3. Development

```bash
# Start development server
pnpm dev

# The application will be available at http://localhost:3000
```

### 4. Build and Test

```bash
# Run linting
pnpm lint

# Run type checking
pnpm typecheck

# Run tests
pnpm test

# Build for production
pnpm build
```

## Project Structure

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

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Package Manager**: pnpm
- **Linting**: ESLint + Prettier

## Available Scripts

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

## Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow ESLint and Prettier configurations
- Use shadcn/ui components for consistency
- Write meaningful component and function names

### Component Structure
- Place reusable components in `src/components/ui/`
- Use the `cn()` utility for class merging
- Follow the established component patterns

### Styling
- Use Tailwind CSS classes
- Leverage CSS variables for theming
- Create custom animations when needed

## Deployment

The application can be deployed to various platforms:

- **Vercel**: Recommended for Next.js apps
- **Netlify**: Alternative deployment option
- **Docker**: Containerized deployment

## Contributing

1. Create a feature branch
2. Make your changes
3. Run `pnpm lint && pnpm typecheck && pnpm build`
4. Submit a pull request

## Support

For questions or issues, please refer to the project documentation or create an issue in the repository. 