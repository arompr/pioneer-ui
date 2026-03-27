# Pioneers ⛰️🌲🌾🧱🐑

A web-based UI for playing a Settlers of Catan-style board game. Players can create new games or join existing ones via a game PIN.

Built with [Next.js](https://nextjs.org) 16, React 19, TypeScript, and Tailwind CSS 4.

## Requirements

- [Node.js](https://nodejs.org) 22+
- npm

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Script          | Description                                          |
| --------------- | ---------------------------------------------------- |
| `npm run dev`   | Start the development server with hot-reload         |
| `npm run build` | Build the application for production                 |
| `npm run start` | Start the production server (requires a build first) |
| `npm run lint`  | Run ESLint across the project                        |

## Containerization

A multi-stage `Containerfile` is provided for building a minimal production image using Node.js 22 Alpine.

Build and run with [Podman](https://podman.io) or Docker:

```bash
# Build
podman build -f Containerfile -t pioneer-ui .

# Run
podman run -p 3000:3000 pioneer-ui
```

The app will be available at [http://localhost:3000](http://localhost:3000).
