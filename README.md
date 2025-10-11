# Inky API 🎨

A modern, production-ready NestJS API with comprehensive CI/CD pipeline, automated testing, and deployment capabilities.

[![CI](https://github.com/ben/inky-api/actions/workflows/ci.yml/badge.svg)](https://github.com/ben/inky-api/actions/workflows/ci.yml)
[![Code Quality](https://github.com/ben/inky-api/actions/workflows/code-quality.yml/badge.svg)](https://github.com/ben/inky-api/actions/workflows/code-quality.yml)
[![Dependencies](https://github.com/ben/inky-api/actions/workflows/dependencies.yml/badge.svg)](https://github.com/ben/inky-api/actions/workflows/dependencies.yml)

## ✨ Features

- 🚀 **NestJS Framework** - Modern, scalable Node.js backend
- 🗄️ **PostgreSQL Database** - Robust relational database with TypeORM
- 🏷️ **Brand Management** - Complete CRUD operations for brand entities
- 🧪 **Comprehensive Testing** - Unit, integration, and e2e tests
- 🔧 **Code Quality** - ESLint, Prettier, and TypeScript strict mode
- 🚦 **CI/CD Pipeline** - Automated testing and deployment with GitHub Actions
- 📝 **Commit Standards** - Husky and Commitlint for consistent commits
- 🏗️ **Modular Architecture** - Clean, scalable code structure
- 🐳 **Docker Support** - Containerized development and production environments
- 🌐 **Vercel Deployment** - Serverless deployment with automatic scaling
- 🔒 **Security** - Automated security audits and dependency updates

## 🚀 Quick Start

### Prerequisites

- Node.js 18.x or 20.x
- pnpm (recommended) or npm
- Docker and Docker Compose (for database)

### Installation

#### Option 1: Docker Compose (Recommended)

```bash
# Clone the repository
git clone https://github.com/ben/inky-api.git
cd inky-api

# Copy environment file
cp docker.env .env

# Start PostgreSQL database and API
docker-compose -f docker-compose.dev.yml up -d
```

#### Option 2: Local PostgreSQL

```bash
# Clone the repository
git clone https://github.com/ben/inky-api.git
cd inky-api

# Install dependencies
pnpm install

# Set up PostgreSQL database
createdb inky_api

# Copy and configure environment
cp env.example .env
# Edit .env with your database credentials

# Start development server
pnpm start:dev
```

The API will be available at `http://localhost:3000`

## 📚 API Endpoints

### Welcome Endpoints

- `GET /api/v1/` - Welcome message with API information
- `GET /api/v1/health` - Health check endpoint

### Brand Management Endpoints

- `GET /api/v1/brands` - Get all brands (with pagination)
- `POST /api/v1/brands` - Create a new brand
- `GET /api/v1/brands/:id` - Get a specific brand
- `PATCH /api/v1/brands/:id` - Update a brand
- `DELETE /api/v1/brands/:id` - Delete a brand

### Product Range Management Endpoints

- `GET /api/v1/product-ranges` - Get all product ranges (with pagination)
- `POST /api/v1/product-ranges` - Create a new product range
- `GET /api/v1/product-ranges/brand/:brandId` - Get product ranges by brand (with pagination)
- `GET /api/v1/product-ranges/:id` - Get a specific product range
- `PATCH /api/v1/product-ranges/:id` - Update a product range
- `DELETE /api/v1/product-ranges/:id` - Delete a product range

### API Documentation

- `GET /api/v1/docs` - Swagger/OpenAPI documentation

### Example Responses

**Welcome Message:**
```json
{
  "message": "Welcome to Inky API! 🎨",
  "version": "1.0.0",
  "timestamp": "2025-10-11T14:23:35.725Z"
}
```

**Brand Creation:**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "name": "Nike",
  "link": "https://nike.com",
  "description": "Just Do It",
  "createdAt": "2025-10-11T14:23:35.725Z",
  "updatedAt": "2025-10-11T14:23:35.725Z"
}
```

**Product Range Creation:**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "name": "Air Max 270",
  "description": "Comfortable running shoes with Air Max technology",
  "link": "https://nike.com/air-max-270",
  "price": 150.00,
  "currency": "USD",
  "isActive": true,
  "brandId": "123e4567-e89b-12d3-a456-426614174000",
  "createdAt": "2025-10-11T14:23:35.725Z",
  "updatedAt": "2025-10-11T14:23:35.725Z"
}
```

**Paginated Response Example:**
```json
{
  "data": [...],
  "page": 1,
  "limit": 10,
  "total": 25,
  "totalPages": 3,
  "hasNext": true,
  "hasPrev": false
}
```

**API Documentation:**
Visit `http://localhost:3000/api/v1/docs` for interactive Swagger documentation with:
- Complete API reference
- Request/response examples
- Try-it-out functionality
- Schema definitions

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
├── brands/            # Brand management module
│   ├── entities/       # Database entities
│   ├── dto/           # Data transfer objects
│   ├── brands.controller.ts
│   ├── brands.service.ts
│   ├── brands.module.ts
│   └── *.spec.ts      # Tests
├── app.module.ts      # Root module
└── main.ts           # Application entry point
```

### Database Management

**Using Docker Compose:**
```bash
# Copy environment file
cp docker.env .env

# Start database and API
docker-compose -f docker-compose.dev.yml up -d

# View logs
docker-compose -f docker-compose.dev.yml logs -f

# Stop services
docker-compose -f docker-compose.dev.yml down
```

**Database Schema:**
- **Brands Table**: `id` (UUID), `name`, `link`, `description`, `createdAt`, `updatedAt`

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
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=inky_api

# Application Configuration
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