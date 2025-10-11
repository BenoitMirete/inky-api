# Inky API 🎨

A modern, production-ready NestJS API with comprehensive CI/CD pipeline, automated testing, and deployment capabilities.

[![CI](https://github.com/ben/inky-api/actions/workflows/ci.yml/badge.svg)](https://github.com/ben/inky-api/actions/workflows/ci.yml)
[![Code Quality](https://github.com/ben/inky-api/actions/workflows/code-quality.yml/badge.svg)](https://github.com/ben/inky-api/actions/workflows/code-quality.yml)
[![Dependencies](https://github.com/ben/inky-api/actions/workflows/dependencies.yml/badge.svg)](https://github.com/ben/inky-api/actions/workflows/dependencies.yml)

## ✨ Features

- 🚀 **NestJS Framework** - Modern, scalable Node.js backend
- 🧪 **Comprehensive Testing** - Unit, integration, and e2e tests
- 🔧 **Code Quality** - ESLint, Prettier, and TypeScript strict mode
- 🚦 **CI/CD Pipeline** - Automated testing and deployment with GitHub Actions
- 📝 **Commit Standards** - Husky and Commitlint for consistent commits
- 🏗️ **Modular Architecture** - Clean, scalable code structure
- 🌐 **Vercel Deployment** - Serverless deployment with automatic scaling
- 🔒 **Security** - Automated security audits and dependency updates

## 🚀 Quick Start

### Prerequisites

- Node.js 18.x or 20.x
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/ben/inky-api.git
cd inky-api

# Install dependencies
pnpm install

# Start development server
pnpm start:dev
```

The API will be available at `http://localhost:3000`

## 📚 API Endpoints

### Welcome Endpoints

- `GET /` - Welcome message with API information
- `GET /health` - Health check endpoint

### Example Response

```json
{
  "message": "Welcome to Inky API! 🎨",
  "version": "1.0.0",
  "timestamp": "2025-10-11T14:23:35.725Z"
}
```

## 🛠️ Development

### Available Scripts

```bash
# Development
pnpm start:dev          # Start with hot reload
pnpm start:debug        # Start with debugging

# Testing
pnpm test              # Run unit tests
pnpm test:e2e          # Run e2e tests
pnpm test:cov          # Run tests with coverage
pnpm test:watch        # Run tests in watch mode

# Code Quality
pnpm lint              # Run ESLint
pnpm format            # Format code with Prettier

# Build
pnpm build             # Build for production
pnpm build:vercel      # Build for Vercel deployment
```

### Project Structure

```
src/
├── welcome/           # Welcome module
│   ├── welcome.controller.ts
│   ├── welcome.service.ts
│   ├── welcome.module.ts
│   └── *.spec.ts      # Tests
├── app.module.ts      # Root module
└── main.ts           # Application entry point
```

## 🚀 Deployment

### Vercel (Recommended)

This project is configured for automatic deployment to Vercel. Follow the [Vercel Setup Guide](./VERCEL_SETUP.md) for detailed instructions.

**Quick Setup:**
1. Create a Vercel account and project
2. Add GitHub secrets (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`)
3. Push to `main` branch for automatic deployment

### Other Options

**Docker:**
```bash
docker build -t inky-api .
docker run -p 3000:3000 inky-api
```

**Traditional Server:**
```bash
pnpm build
pnpm start:prod
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=3000
```

### Vercel Configuration

The project includes `vercel.json` for serverless deployment configuration.

## 🧪 Testing

The project includes comprehensive testing setup:

- **Unit Tests** - Test individual components and services
- **Integration Tests** - Test module interactions
- **E2E Tests** - Test complete API endpoints
- **Coverage Reports** - Track test coverage

Run tests:
```bash
pnpm test              # Unit tests
pnpm test:e2e          # E2E tests
pnpm test:cov          # With coverage
```

## 🔍 Code Quality

The project enforces high code quality standards:

- **ESLint** - Code linting and style enforcement
- **Prettier** - Code formatting
- **TypeScript** - Type safety and strict mode
- **Husky** - Git hooks for quality gates
- **Commitlint** - Conventional commit messages

## 📦 CI/CD Pipeline

GitHub Actions workflows provide:

- **CI Workflow** - Automated testing on multiple Node.js versions
- **Code Quality** - Linting, formatting, and security checks
- **Dependencies** - Automated security audits and updates
- **Deploy** - Automatic deployment to Vercel

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Commit Convention

This project uses [Conventional Commits](https://conventionalcommits.org/):

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Test changes
- `chore:` - Build process or auxiliary tool changes

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📖 [NestJS Documentation](https://docs.nestjs.com)
- 🐛 [Report Issues](https://github.com/ben/inky-api/issues)
- 💬 [Discussions](https://github.com/ben/inky-api/discussions)

---

Built with ❤️ using [NestJS](https://nestjs.com)