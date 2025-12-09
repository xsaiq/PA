# Welcome to React Router!

A modern, production-ready template for building full-stack React applications using React Router.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/remix-run/react-router-templates/tree/main/default)

## Features

- 🚀 Server-side rendering
- ⚡️ Hot Module Replacement (HMR)
- 📦 Asset bundling and optimization
- 🔄 Data loading and mutations
- 🔒 TypeScript by default
- 🎉 TailwindCSS for styling
- 📖 [React Router docs](https://reactrouter.com/)

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

### Environment Variables

The application uses environment variables for configuration. These are loaded at **build time** using Vite's environment variable system.

#### Development

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Edit `.env` with your local configuration:
   ```env
   VITE_API_BASE_URL=http://localhost:5266/api/v1
   ```

#### Production

For production builds, you can:

1. **Create a `.env.production` file:**

   ```env
   VITE_API_BASE_URL=https://api.production.com/api/v1
   ```

2. **Use environment variables during build:**

   ```bash
   VITE_API_BASE_URL=https://api.production.com/api/v1 npm run build
   ```

3. **Use Docker build arguments (recommended for Docker deployments):**
   ```bash
   docker build \
     --build-arg VITE_API_BASE_URL=https://api.production.com/api/v1 \
     -t my-app .
   ```

**Note:** Environment variables are embedded into the build at build time. They are **not** runtime configurable. All variables prefixed with `VITE_` are exposed to the client-side code.

## Deployment

### Docker Deployment

This application is configured as a Single Page Application (SPA) and uses nginx to serve static files.

**Build the Docker image:**

```bash
# For local development
docker build -t my-app .

# For production with custom API URL
docker build \
  --build-arg VITE_API_BASE_URL=https://api.production.com/api/v1 \
  -t my-app .
```

**Run the container:**

```bash
docker run -p 8080:80 my-app
```

Your application will be available at `http://localhost:8080`.

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS / EKS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway
- Any Kubernetes cluster

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.
